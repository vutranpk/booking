import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json" },
  });

function keySet(envName: string): string | undefined {
  try {
    const keys = JSON.parse(Deno.env.get(envName) || "{}");
    return keys.default || (Object.values(keys)[0] as string | undefined);
  } catch {
    return undefined;
  }
}

type PushSubscriptionRow = {
  id: string;
  user_email: string;
  tech_id: string | null;
  role: string | null;
  endpoint: string;
  p256dh: string;
  auth: string;
};

type PushPayload = {
  title: string;
  body: string;
  tag: string;
  booking_id?: string | null;
  url?: string;
};

function ensureVapidConfigured() {
  const pub = Deno.env.get("VAPID_PUBLIC_KEY") || "";
  const priv = Deno.env.get("VAPID_PRIVATE_KEY") || "";
  const subject = Deno.env.get("VAPID_SUBJECT") || "mailto:kcoffee.design@gmail.com";
  if (!pub || !priv) {
    throw new Error("Thiếu cấu hình VAPID_PUBLIC_KEY / VAPID_PRIVATE_KEY trên Supabase Secrets.");
  }
  webpush.setVapidDetails(subject, pub, priv);
}

async function sendToSubscriptions(
  admin: ReturnType<typeof createClient>,
  subs: PushSubscriptionRow[],
  payload: PushPayload
) {
  let sent = 0;
  let failed = 0;
  const expiredIds: string[] = [];
  const errors: string[] = [];

  const bodyStr = JSON.stringify({
    title: payload.title,
    body: payload.body,
    tag: payload.tag,
    booking_id: payload.booking_id || null,
    url: payload.url || "./index.html",
    icon: "/images/icon-192.png",
    badge: "/images/favicon.png",
  });

  await Promise.allSettled(
    subs.map(async (row) => {
      try {
        await webpush.sendNotification(
          {
            endpoint: row.endpoint,
            keys: { p256dh: row.p256dh, auth: row.auth },
          },
          bodyStr,
          { TTL: 86400, urgency: "high" }
        );
        sent += 1;
      } catch (err: unknown) {
        failed += 1;
        const e = err as { statusCode?: number; body?: string; message?: string };
        const statusCode = Number(e?.statusCode || 0);
        if (statusCode === 404 || statusCode === 410) {
          expiredIds.push(row.id);
        } else {
          errors.push(`HTTP ${statusCode || "?"}: ${e?.body || e?.message || "send failed"}`.slice(0, 140));
        }
      }
    })
  );

  if (expiredIds.length > 0) {
    await admin.from("push_subscriptions").delete().in("id", expiredIds);
  }

  return { sent, failed, cleaned: expiredIds.length, errors: errors.slice(0, 3) };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ ok: false, error: "Method not allowed" }, 405);

  const url = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY") || keySet("SUPABASE_PUBLISHABLE_KEYS");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || keySet("SUPABASE_SECRET_KEYS");
  if (!url || !anonKey || !serviceKey) {
    return json({ ok: false, error: "Thiếu cấu hình khóa Supabase trên Edge Function." }, 500);
  }

  const authHeader = req.headers.get("Authorization") || "";
  const token = authHeader.replace(/^Bearer\s+/i, "").trim();
  if (!token) {
    return json({ ok: false, error: "Cần đăng nhập để gửi thông báo đẩy." }, 401);
  }

  const caller = createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: authHeader } },
  });
  const { data: { user }, error: authError } = await caller.auth.getUser(token);
  if (authError || !user?.email) {
    return json({ ok: false, error: "Phiên đăng nhập không hợp lệ." }, 401);
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "Dữ liệu không hợp lệ." }, 400);
  }

  try {
    ensureVapidConfigured();
  } catch (err) {
    return json({ ok: false, error: err instanceof Error ? err.message : "Chưa cấu hình VAPID." }, 500);
  }

  const admin = createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const actorEmail = user.email.toLowerCase();
  const action = String(body.action || "test");

  // 1. Test push strictly to caller's own registered devices
  if (action === "test") {
    const { data: subs, error } = await admin
      .from("push_subscriptions")
      .select("id,user_email,tech_id,role,endpoint,p256dh,auth")
      .ilike("user_email", actorEmail);

    if (error) return json({ ok: false, error: error.message }, 500);
    if (!subs || subs.length === 0) {
      return json({
        ok: false,
        error: "Thiết bị này chưa đăng ký nhận thông báo đẩy. Hãy bấm 'Bật thông báo' trước.",
      }, 404);
    }

    const result = await sendToSubscriptions(admin, subs as PushSubscriptionRow[], {
      title: "K-Workspace • Kiểm tra thông báo đẩy",
      body: "Thông báo nền đã hoạt động! Điện thoại sẽ nhận tin cả khi không mở app.",
      tag: `test-push-${Date.now()}`,
      url: "./index.html",
    });

    return json({ ok: result.sent > 0, totalDevices: subs.length, ...result });
  }

  // 2. Booking event push to relevant recipients (excluding actor)
  if (action === "event") {
    const eventType = String(body.event_type || "");
    const bookingId = String(body.booking_id || "");
    if (!bookingId) return json({ ok: false, error: "Thiếu booking_id." }, 400);

    const { data: booking } = await admin
      .from("bookings")
      .select("booking_id,tech_id,requester_email,title,booking_date,start_time,status,reject_reason")
      .eq("booking_id", bookingId)
      .maybeSingle();

    if (!booking) return json({ ok: true, sent: 0, reason: "booking_not_found" });

    const { data: tech } = booking.tech_id
      ? await admin
          .from("technicians")
          .select("email,name")
          .eq("tech_id", booking.tech_id)
          .maybeSingle()
      : { data: null };

    const targetEmails = new Set<string>();

    // Resolve authoritative admins & approvers from public.users (plus fallback from push_subscriptions.role)
    const addApproversAndAdmins = async () => {
      const { data: users } = await admin
        .from("users")
        .select("email,role,permissions");

      (users || []).forEach((u: { email?: string; role?: string; permissions?: unknown }) => {
        if (!u?.email) return;
        const r = String(u.role || "").toLowerCase();
        let perms: string[] = [];
        if (Array.isArray(u.permissions)) {
          perms = u.permissions.map(String);
        } else if (typeof u.permissions === "string") {
          try {
            const parsed = JSON.parse(u.permissions);
            if (Array.isArray(parsed)) perms = parsed.map(String);
          } catch {
            perms = u.permissions.split(",").map((s) => s.trim());
          }
        }
        if (
          r === "admin" ||
          r === "superadmin" ||
          r === "approver" ||
          perms.includes("approve_booking")
        ) {
          targetEmails.add(u.email.toLowerCase());
        }
      });

      const { data: fallbackSubs } = await admin
        .from("push_subscriptions")
        .select("user_email")
        .in("role", ["admin", "superadmin", "approver"]);
      (fallbackSubs || []).forEach((s: { user_email?: string }) => {
        if (s.user_email) targetEmails.add(s.user_email.toLowerCase());
      });
    };

    let payload: PushPayload | null = null;
    const dateLabel = booking.booking_date || "";
    const titleLabel = booking.title || "Nhiệm vụ kỹ thuật";
    const actorDisplay = tech?.name && tech?.email?.toLowerCase() === actorEmail
      ? tech.name
      : (booking.requester_email || actorEmail);

    if (eventType === "booking_created") {
      if (booking.status === "PENDING") {
        await addApproversAndAdmins();
        payload = {
          title: "Yêu cầu lịch mới cần duyệt",
          body: `${actorDisplay} vừa đặt "${titleLabel}" ngày ${dateLabel}.`,
          tag: `pending-${booking.booking_id}`,
          booking_id: booking.booking_id,
        };
      } else if (booking.status === "IN_PROGRESS") {
        await addApproversAndAdmins();
        payload = {
          title: "Kỹ sư tự check-in việc gấp",
          body: `${actorDisplay} đã bắt đầu "${titleLabel}" (${dateLabel}).`,
          tag: `checkin-${booking.booking_id}`,
          booking_id: booking.booking_id,
        };
      } else if (booking.status === "APPROVED" && tech?.email) {
        targetEmails.add(String(tech.email).toLowerCase());
        payload = {
          title: "Bạn có task mới đã được duyệt!",
          body: `"${titleLabel}" ngày ${dateLabel}.`,
          tag: `assigned-${booking.booking_id}`,
          booking_id: booking.booking_id,
        };
      }
    } else if (eventType === "booking_approved") {
      if (booking.requester_email) targetEmails.add(String(booking.requester_email).toLowerCase());
      if (tech?.email) targetEmails.add(String(tech.email).toLowerCase());
      payload = {
        title: "Task đã được phê duyệt!",
        body: `"${titleLabel}" ngày ${dateLabel} đã chính thức được duyệt.`,
        tag: `approved-${booking.booking_id}`,
        booking_id: booking.booking_id,
      };
    } else if (eventType === "booking_rejected") {
      if (booking.requester_email) targetEmails.add(String(booking.requester_email).toLowerCase());
      payload = {
        title: "Yêu cầu task bị từ chối",
        body: `"${titleLabel}": ${booking.reject_reason || "Vui lòng kiểm tra chi tiết."}`,
        tag: `rejected-${booking.booking_id}`,
        booking_id: booking.booking_id,
      };
    } else if (eventType === "booking_rescheduled" || eventType === "booking_updated") {
      if (tech?.email) targetEmails.add(String(tech.email).toLowerCase());
      if (booking.requester_email) targetEmails.add(String(booking.requester_email).toLowerCase());
      payload = {
        title: "Lịch task đã được cập nhật",
        body: `"${titleLabel}" chuyển sang ngày ${dateLabel}.`,
        tag: `updated-${booking.booking_id}`,
        booking_id: booking.booking_id,
      };
    }

    targetEmails.delete(actorEmail);
    if (!payload || targetEmails.size === 0) {
      return json({ ok: true, sent: 0, reason: "no_recipients" });
    }

    const { data: allSubs } = await admin
      .from("push_subscriptions")
      .select("id,user_email,tech_id,role,endpoint,p256dh,auth");

    const matchedSubs = ((allSubs || []) as PushSubscriptionRow[]).filter((s) =>
      targetEmails.has(String(s.user_email || "").toLowerCase())
    );

    if (matchedSubs.length === 0) {
      return json({ ok: true, sent: 0, recipientsCount: targetEmails.size, reason: "no_subscriptions" });
    }

    const result = await sendToSubscriptions(admin, matchedSubs, payload);
    return json({ ok: true, recipientsCount: targetEmails.size, totalDevices: matchedSubs.length, ...result });
  }

  return json({ ok: false, error: "Action không hợp lệ." }, 400);
});
