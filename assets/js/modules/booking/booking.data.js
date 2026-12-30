// Booking Module Data Store (Aligned with Google Sheets Tab Schemas)
const BookingData = {
  // Granular System Permissions
  ALL_PERMISSIONS: [
    { key: 'view_schedule', label: 'Xem lịch kỹ sư', group: 'Lịch & Timeline', desc: 'Xem lịch làm việc kỹ sư' },
    { key: 'drag_reschedule', label: 'Kéo thả dời lịch', group: 'Lịch & Timeline', desc: 'Kéo thả đổi ngày trực tiếp trên lịch' },
    { key: 'create_booking', label: 'Tạo task mới', group: 'Đặt Lịch', desc: 'Gửi yêu cầu task làm việc mới' },
    { key: 'self_checkin', label: 'Tự check-in việc gấp', group: 'Đặt Lịch', desc: 'Cho phép kỹ sư tự tạo và bắt đầu task khẩn cấp ngay' },
    { key: 'cancel_own_booking', label: 'Hủy yêu cầu của mình', group: 'Đặt Lịch', desc: 'Chủ động hủy yêu cầu do mình tạo' },
    { key: 'edit_booking', label: 'Chỉnh sửa task', group: 'Đặt Lịch', desc: 'Sửa ngày hoặc nội dung task làm việc' },
    { key: 'view_approval_queue', label: 'Xem danh sách duyệt', group: 'Phê Duyệt', desc: 'Xem danh sách yêu cầu chờ duyệt' },
    { key: 'approve_booking', label: 'Phê duyệt yêu cầu', group: 'Phê Duyệt', desc: 'Chấp thuận yêu cầu task' },
    { key: 'reject_booking', label: 'Từ chối yêu cầu', group: 'Phê Duyệt', desc: 'Từ chối yêu cầu kèm lý do' },
    { key: 'view_technicians', label: 'Xem danh sách kỹ sư', group: 'Quản Lý Kỹ Sư', desc: 'Xem hồ sơ kỹ sư' },
    { key: 'manage_technicians', label: 'Thêm & Sửa kỹ sư', group: 'Quản Lý Kỹ Sư', desc: 'Thêm mới, sửa thông tin, bật/tắt kỹ sư' },
    { key: 'view_users', label: 'Xem danh sách người dùng', group: 'Quản Trị Người Dùng', desc: 'Xem danh sách tài khoản thành viên' },
    { key: 'manage_users', label: 'Thêm & Sửa người dùng', group: 'Quản Trị Người Dùng', desc: 'Thêm mới hoặc sửa thông tin user' },
    { key: 'manage_permissions', label: 'Phân quyền chi tiết', group: 'Quản Trị Người Dùng', desc: 'Tùy biến checkbox ma trận quyền' },
    { key: 'debug_role_switcher', label: 'Debug phân quyền vai trò', group: 'Quản Trị Người Dùng', desc: 'Bật bong bóng chuyển đổi nhanh các vai trò để kiểm thử phân quyền giao diện' },
    { key: 'access_events', label: 'Truy cập Sự kiện & Gọi mời', group: 'Sự kiện & Khách mời', desc: 'Xem danh sách sự kiện, gọi điện mời khách và xem thống kê' },
    { key: 'access_signature_qr', label: 'Sử dụng Chữ ký Email & Tạo QR Code', group: 'Tiện ích & Cài đặt', desc: 'Tạo chữ ký email chuẩn thương hiệu và xuất mã QR vector SVG / PNG' },
    { key: 'access_onboarding', label: 'Thiết kế Ảnh Onboarding (A4)', group: 'Tiện ích & Cài đặt', desc: 'Tạo poster A4 chào đón nhân sự mới chuẩn nhận diện và xuất JPG / PDF' },
    { key: 'access_warehouse_labels', label: 'Quản lý In Tem Kho', group: 'Tiện ích & Cài đặt', desc: 'Tạo mẫu tem 100×150mm, khóa/mở và gửi link in cho Kho' },
    { key: 'manage_companies', label: 'Quản lý Danh sách & Nhận diện Công ty', group: 'Tiện ích & Cài đặt', desc: 'Thêm, sửa, xóa pháp nhân, logo thương hiệu và mẫu cấu hình QR Code' }
  ],

  // 3-Tier Default Role Permissions Presets + Technician
  ROLE_PERMISSIONS: {
    technician: ['view_schedule', 'create_booking', 'self_checkin', 'cancel_own_booking', 'edit_booking'],
    requester: ['view_schedule', 'create_booking', 'cancel_own_booking', 'access_signature_qr'],
    approver: [
      'view_schedule', 'drag_reschedule', 'create_booking', 'self_checkin', 'cancel_own_booking',
      'edit_booking', 'view_approval_queue', 'approve_booking', 'reject_booking',
      'view_technicians', 'manage_technicians', 'access_signature_qr'
    ],
    admin: [
      'view_schedule', 'drag_reschedule', 'create_booking', 'self_checkin', 'cancel_own_booking',
      'edit_booking', 'view_approval_queue', 'approve_booking', 'reject_booking',
      'view_technicians', 'manage_technicians', 'view_users', 'manage_users', 'manage_permissions',
      'debug_role_switcher', 'access_events', 'access_signature_qr', 'access_onboarding',
      'access_warehouse_labels', 'manage_companies'
    ]
  },

  // Status Mappings & Styling Tokens
  STATUS_LABELS: {
    PENDING: 'Chờ duyệt',
    APPROVED: 'Đã duyệt',
    IN_PROGRESS: 'Đang thực hiện',
    COMPLETED: 'Hoàn thành',
    REJECTED: 'Từ chối',
    CANCELLED: 'Đã hủy'
  },
  STATUS_CLASSES: {
    PENDING: 'bg-amber-50 text-amber-800 border border-amber-200',
    APPROVED: 'bg-accent-50 text-accent-700 border border-accent-200',
    IN_PROGRESS: 'bg-emerald-50 text-emerald-800 border border-emerald-300',
    COMPLETED: 'bg-blue-50 text-blue-700 border border-blue-200',
    REJECTED: 'bg-rose-50 text-rose-700 border border-rose-200',
    CANCELLED: 'bg-slate-100 text-slate-600 border border-slate-200'
  },

  // Default System Password
  DEFAULT_PASSWORD: '',

  syncGoogleCalendarBooking(bookingId) {
    const client = window.SupabaseConfig?.getClient();
    if (!client) return;
    client.functions.invoke('google-calendar', { body: { action: 'sync_booking', booking_id: bookingId } })
      .then(({ error, data }) => { if (error || data?.error) console.warn('Google Calendar sync warning:', error || data.error); })
      .catch((error) => console.warn('Google Calendar sync warning:', error));
  },

  triggerPushEvent(eventType, bookingId) {
    if (!eventType || !bookingId) return;
    const client = window.SupabaseConfig?.getClient();
    if (!client) return;
    client.functions.invoke('send-push', {
      body: { action: 'event', event_type: eventType, booking_id: bookingId }
    }).catch((err) => console.warn('Web Push warning:', err));
  },

  // Original authenticated admin email while using the local role preview.
  originalAdminEmail: null,

  // Admin identity is loaded from the authenticated Supabase profile.
  isSuperAdmin() {
    if (!this.currentUser) return false;
    if (this.currentUser.test_mode) {
      return this.currentUser.role === 'admin' || this.currentUser.role === 'superadmin';
    }
    return this.currentUser.auth_role === 'admin' || this.currentUser.role === 'admin' ||
      this.currentUser.auth_role === 'superadmin' || this.currentUser.role === 'superadmin';
  },

  // Only users who have been granted debug_role_switcher capability can open the role switcher preview.
  canAccessDebugRoleSwitcher() {
    if (!this.currentUser) return false;
    // When in role test mode, check original session capability so tester can switch back
    if (this.currentUser.test_mode && this.originalUserSession) {
      if (Array.isArray(this.originalUserSession.permissions)) {
        return this.originalUserSession.permissions.includes('debug_role_switcher');
      }
      return this.originalUserSession.role === 'admin';
    }
    // Strictly respect granular permission setting (whether admin or any user)
    return this.hasPermission('debug_role_switcher');
  },

  // Check if current user has a specific granular capability
  hasPermission(permKey, targetUser = this.currentUser) {
    if (!targetUser) return false;
    // 1. If explicit permissions are configured for this user, enforce them 100% strictly
    // This ensures any checkbox toggled in "Người Dùng & Phân Quyền" matches reality immediately!
    if (Array.isArray(targetUser.permissions)) {
      return targetUser.permissions.includes(permKey);
    }
    // 2. Otherwise fall back to the preset permissions for their current role
    const perms = this.ROLE_PERMISSIONS[targetUser.role] || [];
    return perms.includes(permKey);
  },

  // Current Active User (null when not logged in; strictly restored from session or Google login)
  currentUser: null,
  passwordRecoverySession: false,

  // Clean user display name (strip any residual '(Super Admin)' tag)
  cleanUserName(name) {
    if (!name) return 'User';
    return name.replace(/\s*\((?:super\s*)?admin\)/gi, '').trim();
  },

  // User profiles are loaded from Supabase; never seed identities in the browser.
  users: [],

  // Technicians (Synchronized live from Supabase PostgreSQL table 'technicians')
  technicians: [],

  // Initial Bookings (Synchronized live from Supabase PostgreSQL table 'bookings')
  bookings: [],

  // System Notifications with Dynamic Real-World Scoping
  notifications: [],

  getTodayISO() {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  },

  isPendingCompletion(b) {
    if (!b) return false;
    // Completed, rejected, cancelled tasks are already resolved
    if (b.status === 'COMPLETED' || b.status === 'REJECTED' || b.status === 'CANCELLED') return false;
    
    // Only active tasks (IN_PROGRESS or APPROVED) need to be completed
    if (b.status !== 'IN_PROGRESS' && b.status !== 'APPROVED') return false;

    const todayStr = this.getTodayISO();
    const endDate = String(b.end_date || b.booking_date || '').slice(0, 10);
    if (!endDate) return false;

    // Past date (qua ngày sau): task was scheduled before today but not completed!
    if (endDate < todayStr) return true;

    // Today, but after work/scheduled hours
    if (endDate === todayStr) {
      const now = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      const curTime = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
      const endTime = (b.end_time || '18:00').slice(0, 5);
      if (curTime > endTime) return true;
    }

    return false;
  },

  getOverdueTasks(techId = null) {
    const list = (this.bookings || []).filter(b => this.isPendingCompletion(b));
    if (techId && techId !== 'all') {
      return list.filter(b => String(b.tech_id) === String(techId));
    }
    return list;
  },

  syncOverdueNotifications() {
    const overdueTasks = this.getOverdueTasks();
    if (!overdueTasks.length) return;

    if (!Array.isArray(this.notifications)) this.notifications = [];
    let hasNew = false;
    overdueTasks.forEach(b => {
      const notifId = `notif-overdue-${b.booking_id}`;
      const exists = this.notifications.some(n => n.id === notifId);
      if (!exists) {
        const tech = (this.technicians || []).find(t => String(t.tech_id) === String(b.tech_id));
        const techName = tech ? tech.name : (b.tech_id || 'Kỹ sư');
        this.notifications.unshift({
          id: notifId,
          type: 'task_overdue',
          title: `Cần hoàn thành #${b.booking_id}`,
          message: `Task "${b.title}" của kỹ sư ${techName} (${b.booking_date}) đã quá hạn, cần xác nhận hoàn thành.`,
          time: 'Cần xử lý',
          read: false,
          tab: 'my-bookings',
          booking_id: b.booking_id,
          tech_id: b.tech_id,
          target_user: b.requester_email,
          target_roles: ['admin', 'approver', 'requester', 'technician']
        });
        hasNew = true;
      }
    });

    if (hasNew) {
      this.saveNotificationsData();
    }
  },

  // Load notifications from local storage if available, or dynamically generate from actual bookings
  initNotificationsData() {
    try {
      const stored = localStorage.getItem('kcoffee_notifications_v4');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          this.notifications = parsed;
          this.syncOverdueNotifications();
          return;
        }
      }
    } catch (e) {
      console.warn('Failed to load notifications from storage:', e);
    }

    // Generate authentic notifications dynamically from existing real bookings
    this.notifications = this.generateLiveNotificationsFromBookings();
    this.syncOverdueNotifications();
    this.saveNotificationsData();
  },

  generateLiveNotificationsFromBookings() {
    const list = [];
    const bookings = this.bookings || [];

    bookings.forEach((b, idx) => {
      const tech = this.technicians.find(t => t.tech_id === b.tech_id);
      const techName = tech ? tech.name : b.tech_id;

      // 1. Task overdue / pending completion alert
      if (this.isPendingCompletion(b)) {
        list.push({
          id: `notif-overdue-${b.booking_id}`,
          type: 'task_overdue',
          title: `Cần hoàn thành #${b.booking_id}`,
          message: `Task "${b.title}" của kỹ sư ${techName} (${b.booking_date}) đã quá hạn, cần xác nhận hoàn thành.`,
          time: 'Cần xử lý',
          read: false,
          tab: 'my-bookings',
          booking_id: b.booking_id,
          tech_id: b.tech_id,
          target_user: b.requester_email,
          target_roles: ['admin', 'approver', 'requester', 'technician']
        });
      }

      if (b.status === 'PENDING') {
        list.push({
          id: `notif-pending-${b.booking_id}`,
          type: 'new_request',
          title: 'Yêu cầu task mới cần duyệt',
          message: `${b.requester_name || 'Quản lý dự án'} yêu cầu phân công Kỹ sư ${techName} cho task "${b.title}" (${b.booking_date}).`,
          time: 'Gần đây',
          read: false,
          tab: 'approval',
          booking_id: b.booking_id,
          tech_id: b.tech_id,
          required_perm: 'approve_booking',
          target_roles: ['admin', 'approver']
        });
      } else if (b.status === 'APPROVED' && !this.isPendingCompletion(b)) {
        list.push({
          id: `notif-approved-${b.booking_id}`,
          type: 'approval_success',
          title: 'Task đã được phê duyệt',
          message: `Task "${b.title}" của Kỹ sư ${techName} (${b.booking_date}) đã được duyệt thành công.`,
          time: 'Hôm nay',
          read: idx > 0,
          tab: 'my-bookings',
          booking_id: b.booking_id,
          tech_id: b.tech_id,
          target_user: b.requester_email,
          target_roles: ['admin', 'approver', 'requester', 'technician']
        });
      }
    });

    return list;
  },

  saveNotificationsData() {
    try {
      localStorage.setItem('kcoffee_notifications_v4', JSON.stringify(this.notifications));
    } catch (e) {
      console.warn('Failed to save notifications to storage:', e);
    }
  },

  getUserReadNotificationIds(userEmail) {
    if (!userEmail) return [];
    try {
      const stored = localStorage.getItem(`k_notif_read_${userEmail.toLowerCase()}`);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  },

  getNotifications(filter = 'all', user = this.currentUser) {
    if (!user) return [];

    const userEmail = (user.email || '').toLowerCase();
    const userRole = user.role || 'requester';
    const isTechnician = userRole === 'technician' || Boolean(user.is_technician);
    const isSuper = this.isSuperAdmin ? this.isSuperAdmin() : (userRole === 'admin');

    // Contextual Permission Filtering for Notifications
    const userNotifs = this.notifications.filter(n => {
      // 0. Exclusive scoping for Technician: ONLY see notifications for their own assigned shifts (tech_id)
      if (isTechnician) {
        if (!user.tech_id) return false;
        if (n.tech_id && n.tech_id === user.tech_id) return true;
        if (n.booking_id) {
          const b = this.bookings.find(item => item.booking_id === n.booking_id);
          return Boolean(b && b.tech_id === user.tech_id);
        }
        return false;
      }

      // 1. Direct recipient check
      if (n.target_user) {
        if (n.target_user.toLowerCase() === userEmail) return true;
        // If targeted to a specific user and not shared with roles/perms, hide from others
        if (!n.target_roles && !n.required_perm) return false;
      }

      // 2. Explicit permission requirement check
      if (n.required_perm) {
        if (isSuper) return true;
        return this.hasPermission(n.required_perm, user);
      }

      // 3. Role-based scoping check
      if (Array.isArray(n.target_roles)) {
        if (n.target_roles.includes('all')) return true;
        if (n.target_roles.includes(userRole)) return true;
        if (isSuper && n.target_roles.includes('admin')) return true;
        return false;
      }

      // 4. Booking creator relationship check
      if (n.booking_id) {
        const b = this.bookings.find(item => item.booking_id === n.booking_id);
        if (b) {
          const bReqEmail = ((b.requester_email || b.created_by || '').toLowerCase().trim());
          if (bReqEmail === userEmail) return true;
        }
        if (n.type === 'new_request') {
          return isSuper || this.hasPermission('approve_booking', user) || this.hasPermission('view_approval_queue', user);
        }
        if (n.type === 'conflict_alert') {
          return isSuper || this.hasPermission('manage_technicians', user);
        }
      }

      // 5. Default fallback: Admins and Approvers receive operational items, Requesters only receive their own/all
      return isSuper || userRole === 'approver';
    });

    // Check user-specific read status
    const readIds = this.getUserReadNotificationIds(userEmail);
    const formatted = userNotifs.map(n => {
      const isRead = Boolean(n.read) || readIds.includes(n.id);
      return {
        ...n,
        read: isRead
      };
    });

    if (filter === 'unread') {
      return formatted.filter(n => !n.read);
    }
    return formatted;
  },

  getUnreadNotificationsCount(user = this.currentUser) {
    return this.getNotifications('unread', user).length;
  },

  markAllNotificationsRead() {
    if (!this.currentUser) return;
    const userEmail = (this.currentUser.email || '').toLowerCase();
    const visibleNotifs = this.getNotifications('all', this.currentUser);
    const readIds = this.getUserReadNotificationIds(userEmail);

    visibleNotifs.forEach(n => {
      if (!readIds.includes(n.id)) readIds.push(n.id);
      if (n.target_user && n.target_user.toLowerCase() === userEmail) {
        const original = this.notifications.find(item => item.id === n.id);
        if (original) original.read = true;
      }
    });

    try {
      localStorage.setItem(`k_notif_read_${userEmail}`, JSON.stringify(readIds));
    } catch (e) {
      console.warn('Failed to save read notifs:', e);
    }
    this.saveNotificationsData();
  },

  markNotificationRead(id) {
    if (!this.currentUser) return;
    const userEmail = (this.currentUser.email || '').toLowerCase();
    const readIds = this.getUserReadNotificationIds(userEmail);

    if (!readIds.includes(id)) {
      readIds.push(id);
      try {
        localStorage.setItem(`k_notif_read_${userEmail}`, JSON.stringify(readIds));
      } catch (e) {
        console.warn('Failed to save read notif:', e);
      }
    }

    const notif = this.notifications.find(n => n.id === id);
    if (notif && notif.target_user && notif.target_user.toLowerCase() === userEmail) {
      notif.read = true;
    }
    this.saveNotificationsData();
  },

  deleteNotification(id) {
    if (!id) return;
    const idx = this.notifications.findIndex(n => n.id === id);
    if (idx !== -1) {
      this.notifications.splice(idx, 1);
      this.saveNotificationsData();
    }
  },

  clearAllNotifications() {
    if (!this.currentUser) return;
    const userEmail = (this.currentUser.email || '').toLowerCase();
    const visibleIds = new Set(this.getNotifications('all', this.currentUser).map(n => n.id));
    this.notifications = this.notifications.filter(n => !visibleIds.has(n.id));
    this.saveNotificationsData();
  },

  addNotification(notif) {
    const newNotif = {
      id: 'notif-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
      time: 'Vừa xong',
      read: false,
      ...notif
    };
    this.notifications.unshift(newNotif);
    this.saveNotificationsData();
    return newNotif;
  },

  // Helper to format Date to YYYY-MM-DD
  formatDateStr(d) {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  },

  // Helper to get Date offset from today
  getDateOffset(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return this.formatDateStr(d);
  },

  init() {
    // Never trust cached profiles or roles as authentication.
    localStorage.removeItem('kcoffee_users_data_v3');
    this.users = [];

    // Initialize Session (Strict: Only authorized users can be logged in)
    this.initSession();

    // Discard legacy local snapshots; cloud tables are authoritative.
    localStorage.removeItem('kcoffee_technicians_data_v3');
    localStorage.removeItem('kcoffee_bookings_data_28days_v7');
    this.technicians = [];
    this.bookings = [];

    // Initialize Email & Google Calendar Notification Settings
    this.initEmailSettings();

    // Synchronize live with Supabase Cloud Database (Zero mock data)
    this.syncWithSupabase();
  },

  supabaseRealtimeChannel: null,

  updateCloudStatus(isLive, message = '') {
    const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
    const isActuallyLive = Boolean(isLive) && !offline;
    const statusLabel = offline
      ? 'Ngoại tuyến (chỉ xem)'
      : (isActuallyLive ? 'Đồng bộ trực tiếp' : 'Chế độ cục bộ');
    const dotClassDesktop = isActuallyLive
      ? 'w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse'
      : 'w-1.5 h-1.5 rounded-full bg-amber-500';
    const dotClassMobile = isActuallyLive
      ? 'w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse flex-shrink-0'
      : 'w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0';
    const titleTip = offline
      ? 'Thiết bị đang ngoại tuyến. Dữ liệu đã lưu vẫn xem được.'
      : (isActuallyLive ? 'Đã kết nối và đồng bộ trực tiếp với Supabase Cloud' : (message || 'Đang dùng dữ liệu cục bộ'));

    const desktopDot = document.getElementById('desktop-sync-dot');
    const desktopLabel = document.getElementById('desktop-sync-label');
    if (desktopDot) desktopDot.className = dotClassDesktop;
    if (desktopLabel) {
      desktopLabel.textContent = statusLabel;
      desktopLabel.className = isActuallyLive ? 'text-slate-500' : 'text-amber-600 font-medium';
      if (desktopLabel.parentElement) desktopLabel.parentElement.title = titleTip;
    }

    const mobileDot = document.getElementById('mobile-sync-dot');
    const mobileLabel = document.getElementById('mobile-sync-label');
    if (mobileDot) mobileDot.className = dotClassMobile;
    if (mobileLabel) {
      mobileLabel.textContent = statusLabel;
      mobileLabel.className = isActuallyLive ? '' : 'text-amber-600';
    }

    const el = document.getElementById('cloud-sync-status');
    const dot = document.getElementById('cloud-sync-dot');
    const text = document.getElementById('cloud-sync-text');
    if (!el || !dot || !text) return;

    if (isActuallyLive) {
      el.className = 'hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/90 text-[10px] font-bold shadow-2xs transition-all cursor-default select-none';
      dot.className = 'w-2 h-2 rounded-full bg-emerald-500 animate-pulse';
      text.textContent = 'Supabase Cloud Live';
      el.title = titleTip;
    } else {
      el.className = 'hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200/90 text-[10px] font-bold shadow-2xs transition-all cursor-default select-none';
      dot.className = 'w-2 h-2 rounded-full bg-amber-500';
      text.textContent = statusLabel;
      el.title = titleTip;
    }
  },

  _initialSyncCompleted: false,

  async syncWithSupabase(options = {}) {
    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (!client) {
      this.updateCloudStatus(false, 'Chưa tải được Supabase SDK');
      return;
    }

    const shouldShowLoader = (!this._initialSyncCompleted && !options.silent && !window.location.pathname.endsWith('login.html')) || options.showLoader;
    if (shouldShowLoader && window.SystemLoader) {
      window.SystemLoader.show();
    }

    try {
      // 1. Fetch Technicians from Supabase Cloud (deduplicated by tech_id)
      const { data: remoteTechs, error: techError } = await client.from('technicians').select('tech_id,name,email,skills,phone,avatar,is_active,created_at').order('tech_id', { ascending: true });
      if (!techError && Array.isArray(remoteTechs)) {
        const uniqueTechMap = new Map();
        remoteTechs.forEach(t => {
          if (t && t.tech_id) uniqueTechMap.set(t.tech_id, t);
        });
        this.technicians = Array.from(uniqueTechMap.values());
        this.saveTechnicians();

        // Refresh currentUser context if logged-in user is a Technician
        if (this.currentUser && (this.currentUser.role === 'technician' || this.currentUser.is_technician)) {
          const matchedTech = this.technicians.find(t =>
            (this.currentUser.tech_id && t.tech_id === this.currentUser.tech_id) ||
            (t.email && t.email.toLowerCase() === (this.currentUser.email || '').toLowerCase())
          );
          if (matchedTech) {
            this.currentUser.tech_id = matchedTech.tech_id;
            this.currentUser.full_name = this.cleanUserName(matchedTech.name || this.currentUser.full_name);
            this.currentUser.avatar = matchedTech.avatar || this.currentUser.avatar || '';
            this.currentUser.phone = matchedTech.phone || this.currentUser.phone || '';
            this.currentUser.skills = matchedTech.skills || [];
            if (!this.currentUser.permissions || !this.currentUser.permissions.includes('create_booking')) {
              this.currentUser.permissions = Array.from(new Set([...(this.currentUser.permissions || []), ...this.ROLE_PERMISSIONS.technician]));
            }
            this.persistSession(this.currentUser);
            if (window.App && typeof App.updateUserBadge === 'function') {
              App.updateUserBadge();
            }
            if (window.BookingUI && typeof BookingUI.applyRolePermissions === 'function') {
              BookingUI.applyRolePermissions();
            }
          }
        }
      }

      // 2. Fetch Users from Supabase Cloud
      const { data: remoteUsers, error: userError } = await client.from('users').select('*');
      if (!userError && Array.isArray(remoteUsers) && remoteUsers.length > 0) {
        remoteUsers.forEach(ru => {
          const idx = this.users.findIndex(u => u.email.toLowerCase() === ru.email.toLowerCase());
          if (idx !== -1) {
            const localUser = this.users[idx];
            const localAvatar = localUser.avatar;
            const localAvatarTimestamp = localUser.avatar_updated_at || 0;
            const remoteTimestamp = ru.updated_at ? new Date(ru.updated_at).getTime() : 0;

            // Preserve local avatar if it has been updated locally and is newer than remote, or if remote is empty
            let finalAvatar = ru.avatar;
            if (localAvatar && (localAvatarTimestamp >= remoteTimestamp || !ru.avatar)) {
              finalAvatar = localAvatar;
            } else if (!finalAvatar) {
              finalAvatar = localAvatar || '';
            }

            // CRITICAL: Preserve local referrer_email if remote doesn't have it or is null/empty
            const finalReferrer = (ru.referrer_email !== undefined && ru.referrer_email !== null && ru.referrer_email !== '')
              ? ru.referrer_email
              : (localUser.referrer_email || '');

            let finalPerms = ru.permissions;
            if (typeof finalPerms === 'string') {
              try { finalPerms = JSON.parse(finalPerms); } catch (e) { finalPerms = finalPerms.split(',').map(s => s.trim()); }
            }
            if (!Array.isArray(finalPerms)) {
              finalPerms = localUser.permissions || this.ROLE_PERMISSIONS[ru.role || localUser.role] || [];
            }

            this.users[idx] = {
              ...this.users[idx],
              ...ru,
              full_name: this.cleanUserName(ru.full_name || localUser.full_name),
              referrer_email: finalReferrer,
              permissions: finalPerms,
              avatar: finalAvatar,
              avatar_updated_at: localAvatarTimestamp
            };
          } else {
            let addPerms = ru.permissions;
            if (typeof addPerms === 'string') {
              try { addPerms = JSON.parse(addPerms); } catch (e) { addPerms = addPerms.split(',').map(s => s.trim()); }
            }
            if (!Array.isArray(addPerms)) {
              addPerms = this.ROLE_PERMISSIONS[ru.role] || [];
            }
            this.users.push({
              ...ru,
              full_name: this.cleanUserName(ru.full_name),
              referrer_email: ru.referrer_email || '',
              permissions: addPerms
            });
          }
        });
        this.saveUsers();

        // Refresh currentUser context if matched
        if (this.currentUser) {
          const matched = this.users.find(u => u.email.toLowerCase() === this.currentUser.email.toLowerCase());
          if (matched && !this.currentUser.test_mode) {
            if (matched.full_name) this.currentUser.full_name = this.cleanUserName(matched.full_name);
            if (matched.avatar) this.currentUser.avatar = matched.avatar;
            if (matched.phone) this.currentUser.phone = matched.phone;
            if (matched.department) this.currentUser.department = matched.department;
            if (matched.referrer_email !== undefined) this.currentUser.referrer_email = matched.referrer_email;
            if (matched.role) {
              this.currentUser.role = matched.role;
              this.currentUser.auth_role = matched.role;
              this.currentUser.role_label = this.getRoleLabel(matched.role);
            }
            if (Array.isArray(matched.permissions)) {
              this.currentUser.permissions = [...matched.permissions];
            } else if (matched.role && this.ROLE_PERMISSIONS[matched.role]) {
              this.currentUser.permissions = [...this.ROLE_PERMISSIONS[matched.role]];
            }
            this.persistSession(this.currentUser);
            if (window.App && typeof App.updateUserBadge === 'function') {
              App.updateUserBadge();
            }
            if (window.BookingUI && typeof BookingUI.applyRolePermissions === 'function') {
              BookingUI.applyRolePermissions();
            }
          }
        }
      }

      // 3. Fetch Bookings from Supabase Cloud
      const { data: remoteBookings, error: bkError } = await client.from('bookings').select('*').order('created_at', { ascending: false });
      if (!bkError && Array.isArray(remoteBookings)) {
        this.bookings = remoteBookings.map(b => this._mapBookingRecord(b));
        this.refreshAllUI();
      }

      // 4. Setup Realtime Listener for All Core Tables (Bookings, Technicians, Users)
      this.setupRealtimeListener();

      this._initialSyncCompleted = true;
      this.updateCloudStatus(true);
      if (window.BookingUI && typeof BookingUI.resolvePendingDeepLink === 'function') {
        BookingUI.resolvePendingDeepLink();
      }
      console.log('✅ Supabase Cloud connected & synced successfully (' + (remoteBookings?.length || 0) + ' bookings).');
    } catch (err) {
      console.warn('Supabase sync warning:', err);
      this.updateCloudStatus(false, err?.message);
    } finally {
      if (shouldShowLoader && window.SystemLoader) {
        window.SystemLoader.hide();
      }
    }
  },

  _mapBookingRecord(b) {
    if (!b) return null;
    const reqEmail = (b.requester_email || b.created_by || '').trim().toLowerCase();
    const userObj = (this.users || []).find(u => (u.email || '').toLowerCase() === reqEmail);
    const reqName = userObj ? this.cleanUserName(userObj.full_name) : this.cleanUserName(b.requester_name || reqEmail || 'Người dùng');
    
    let sDate = b.booking_date || b.date;
    let eDate = b.end_date || sDate;
    let sTime = b.start_time;
    let eTime = b.end_time;

    // Tự động hoán vị nếu cùng 1 ngày mà start_time > end_time do người dùng nhập lộn (VD: 17:00 - 08:00)
    if (sDate === eDate && sTime && eTime) {
      const sVal = sTime.slice(0, 5);
      const eVal = eTime.slice(0, 5);
      if (sVal > eVal) {
        const tmp = sTime;
        sTime = eTime;
        eTime = tmp;
      }
    }

    return {
      ...b,
      booking_date: sDate,
      end_date: eDate,
      start_time: sTime,
      end_time: eTime,
      tech_id: b.tech_id || b.technician_id,
      booking_id: b.booking_id || b.id,
      requester_email: reqEmail,
      requester_name: reqName
    };
  },

  refreshAllUI() {
    this.save();
    if (window.BookingUI) {
      if (typeof BookingUI.render === 'function') BookingUI.render();
      if (typeof BookingUI.renderUsers === 'function' && BookingUI.activeTab === 'users') {
        BookingUI.renderUsers();
      }
      if (typeof BookingUI.renderTechnicians === 'function' && BookingUI.activeTab === 'technicians') {
        BookingUI.renderTechnicians();
      }
      if (typeof BookingUI.renderApprovalBoard === 'function' && BookingUI.activeTab === 'approval') {
        BookingUI.renderApprovalBoard();
      }
      if (typeof BookingUI.renderMyBookings === 'function' && BookingUI.activeTab === 'my-bookings') {
        BookingUI.renderMyBookings();
      }

      // Live update detail modal if currently open
      const detailModal = document.getElementById('detail-modal');
      if (detailModal && !detailModal.classList.contains('hidden') && BookingUI._currentDetailBookingId) {
        BookingUI.openDetailModal(BookingUI._currentDetailBookingId);
      }

      // Sync and render live overdue notifications
      this.syncOverdueNotifications();
      if (typeof BookingUI.renderNotifications === 'function') {
        BookingUI.renderNotifications();
      }
    }
    if (window.App && typeof App.updateStats === 'function') {
      App.updateStats();
    }
  },

  _realtimeDebounceTimer: null,

  handleRealtimeEvent(table, payload) {
    console.log(`⚡ Supabase Realtime [${table}]:`, payload?.eventType, payload?.new || payload?.old);

    try {
      if (table === 'bookings') {
        const { eventType, new: newRec, old: oldRec } = payload;
        if (eventType === 'INSERT' && newRec) {
          const mapped = this._mapBookingRecord(newRec);
          const exists = this.bookings.some(b => String(b.booking_id) === String(mapped.booking_id));
          if (!exists) {
            this.bookings.unshift(mapped);
          }
        } else if (eventType === 'UPDATE' && newRec) {
          const mapped = this._mapBookingRecord(newRec);
          const idx = this.bookings.findIndex(b => String(b.booking_id) === String(mapped.booking_id));
          if (idx !== -1) {
            this.bookings[idx] = { ...this.bookings[idx], ...mapped };
          } else {
            this.bookings.unshift(mapped);
          }
        } else if (eventType === 'DELETE' && oldRec) {
          const delId = oldRec.booking_id || oldRec.id;
          this.bookings = this.bookings.filter(b => String(b.booking_id) !== String(delId));
        }
      } else if (table === 'technicians') {
        const { eventType, new: newRec, old: oldRec } = payload;
        if (eventType === 'INSERT' && newRec) {
          if (!this.technicians.some(t => String(t.tech_id) === String(newRec.tech_id))) {
            this.technicians.push(newRec);
          }
        } else if (eventType === 'UPDATE' && newRec) {
          const idx = this.technicians.findIndex(t => String(t.tech_id) === String(newRec.tech_id));
          if (idx !== -1) {
            this.technicians[idx] = { ...this.technicians[idx], ...newRec };
          }
        } else if (eventType === 'DELETE' && oldRec) {
          const delId = oldRec.tech_id || oldRec.id;
          this.technicians = this.technicians.filter(t => String(t.tech_id) !== String(delId));
        }
      } else if (table === 'users') {
        const { eventType, new: newRec, old: oldRec } = payload;
        if (eventType === 'INSERT' && newRec) {
          const email = (newRec.email || '').toLowerCase();
          if (!this.users.some(u => (u.email || '').toLowerCase() === email)) {
            this.users.push(newRec);
          }
        } else if (eventType === 'UPDATE' && newRec) {
          const email = (newRec.email || '').toLowerCase();
          const idx = this.users.findIndex(u => (u.email || '').toLowerCase() === email);
          if (idx !== -1) {
            this.users[idx] = { ...this.users[idx], ...newRec };
          }
        } else if (eventType === 'DELETE' && oldRec) {
          const email = (oldRec.email || '').toLowerCase();
          this.users = this.users.filter(u => (u.email || '').toLowerCase() !== email);
        }
      }
    } catch (e) {
      console.warn('Realtime quick-patch error:', e);
    }

    // 0ms UI update across all active components
    this.refreshAllUI();

    // Trigger PWA & System Notifications on phone/desktop
    if (window.PWANotificationManager && typeof PWANotificationManager.handleBookingRealtimeNotification === 'function') {
      try {
        PWANotificationManager.handleBookingRealtimeNotification(table, payload);
      } catch (err) {
        console.warn('Notification trigger error:', err);
      }
    }

    // Broadcast across windows/tabs
    try {
      localStorage.setItem('kcoffee_realtime_ping', String(Date.now()));
    } catch (_) {}
    window.dispatchEvent(new CustomEvent('kcoffee:realtime-change', { detail: { table, payload } }));

    // Debounced reconcile with Supabase Cloud
    clearTimeout(this._realtimeDebounceTimer);
    this._realtimeDebounceTimer = setTimeout(() => {
      this.syncWithSupabase({ silent: true });
    }, 300);
  },

  _realtimeReconnectTimer: null,
  _pollingIntervalTimer: null,
  _visibilityListenerAttached: false,

  async setupRealtimeListener() {
    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (!client) {
      console.warn('⚠️ Supabase client not ready for Realtime subscription.');
      return;
    }

    // Luôn kích hoạt cơ chế đồng bộ ngầm khi mở tab & nhịp tim 10 giây/lần
    this.startBackgroundSyncPolling();

    if (this.supabaseRealtimeChannel) {
      return; // Already actively listening
    }

    // Đảm bảo token auth của phiên đăng nhập được nạp trước khi join channel
    if (client.auth && client.realtime) {
      try {
        const { data: { session } = {} } = await client.auth.getSession();
        if (session?.access_token) {
          await client.realtime.setAuth(session.access_token);
        }
      } catch (_) {}
    }

    const channelName = `k-workspace-realtime-${Date.now()}`;
    this.supabaseRealtimeChannel = client
      .channel(channelName)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'bookings' }, (payload) => {
        this.handleRealtimeEvent('bookings', payload);
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'technicians' }, (payload) => {
        this.handleRealtimeEvent('technicians', payload);
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'users' }, (payload) => {
        this.handleRealtimeEvent('users', payload);
      })
      .subscribe((status, err) => {
        console.log(`📡 Realtime subscription status: ${status}`, err || '');
        if (status === 'SUBSCRIBED') {
          console.log('⚡ Realtime WebSocket đã kết nối thành công.');
        } else if (status === 'CLOSED' || status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          console.warn(`⚠️ Realtime socket đóng/lỗi (${status}), tự kết nối lại sau 3s...`);
          if (this.supabaseRealtimeChannel) {
            try { client.removeChannel(this.supabaseRealtimeChannel); } catch (_) {}
            this.supabaseRealtimeChannel = null;
          }
          clearTimeout(this._realtimeReconnectTimer);
          this._realtimeReconnectTimer = setTimeout(() => {
            this.setupRealtimeListener();
          }, 3000);
        }
      });
  },

  startBackgroundSyncPolling() {
    // Chỉ đồng bộ khi vừa mở trang, có thao tác thực sự, có sự kiện Realtime WebSocket, hoặc vừa có mạng lại
    if (typeof document !== 'undefined' && !this._visibilityListenerAttached) {
      this._visibilityListenerAttached = true;
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && !this.supabaseRealtimeChannel) {
          this.setupRealtimeListener();
        }
      });
      window.addEventListener('online', () => {
        this.syncWithSupabase({ silent: true });
        this.setupRealtimeListener();
      });
      window.addEventListener('storage', (e) => {
        if (e.key === 'kcoffee_realtime_ping') {
          this.syncWithSupabase({ silent: true });
        }
      });
    }
    if (this._pollingIntervalTimer) {
      clearInterval(this._pollingIntervalTimer);
      this._pollingIntervalTimer = null;
    }
  },

  save() {
    localStorage.removeItem('kcoffee_bookings_data_28days_v7');
  },

  isSaturdayDate(dateStr) {
    if (!dateStr) return false;
    const d = new Date(String(dateStr).slice(0, 10) + 'T00:00:00');
    return !isNaN(d.getTime()) && d.getDay() === 6;
  },

  isSundayDate(dateStr) {
    if (!dateStr) return false;
    const d = new Date(String(dateStr).slice(0, 10) + 'T00:00:00');
    return !isNaN(d.getTime()) && d.getDay() === 0;
  },

  formatDayCount(val) {
    const rounded = Math.round((Number(val) || 0) * 10) / 10;
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
  },

  /**
   * Tính số giờ làm việc thực tế trong ngày (trừ giờ nghỉ trưa 12:00 - 13:00 nếu ca làm vắt qua).
   * Ví dụ: 08:00 - 17:00 (9h đồng hồ) trừ 1h nghỉ trưa = 8.0h công chuẩn (0h OT).
   */
  calcWorkHours(startTime = '08:00', endTime = '17:00') {
    const parseMin = (t, fallback) => {
      const clean = String(t || fallback).slice(0, 5);
      const [h, m] = clean.split(':').map(Number);
      return (isNaN(h) ? 8 : h) * 60 + (isNaN(m) ? 0 : m);
    };
    const sMin = parseMin(startTime, '08:00');
    const eMin = parseMin(endTime, '17:00');
    if (eMin <= sMin) return 0;
    const lunchOverlap = Math.max(0, Math.min(eMin, 13 * 60) - Math.max(sMin, 12 * 60));
    return Math.max(0, (eMin - sMin - lunchOverlap) / 60);
  },

  /**
   * Tính số ngày làm việc / nghỉ phép thực tế theo quy chuẩn công ty:
   * - Thứ 2 – Thứ 6: 1.0 ngày (<= 4.5h tính nửa ngày 0.5)
   * - Thứ 7: làm nửa ngày (08:00 - 12:00 = 0.5 ngày); xin OFF thứ 7 luôn tính 0.5 ngày
   * - Chủ Nhật: ngày nghỉ tuần (OFF Chủ Nhật = 0 ngày)
   */
  calcDurationDays(startDate, endDate = null, startTime = '08:00', endTime = '17:00', isOff = false) {
    const sDate = String(startDate || '').slice(0, 10);
    const eDate = String((endDate && endDate >= sDate) ? endDate : sDate).slice(0, 10);
    if (!sDate) return 1;

    const parseHours = (t, fallback) => {
      const clean = (t || fallback).slice(0, 5);
      const [h, m] = clean.split(':').map(Number);
      return (isNaN(h) ? 8 : h) + (isNaN(m) ? 0 : m) / 60;
    };

    if (sDate === eDate) {
      const dObj = new Date(sDate + 'T00:00:00');
      const dow = isNaN(dObj.getTime()) ? 1 : dObj.getDay();
      const hrs = Math.max(0, parseHours(endTime, '17:00') - parseHours(startTime, '08:00'));

      if (dow === 0) return isOff ? 0 : 1;
      if (dow === 6) {
        if (isOff || hrs <= 4.5) return 0.5;
        return 1;
      }
      return (hrs > 0 && hrs <= 4.5) ? 0.5 : 1;
    }

    if (isOff) {
      const cur = new Date(sDate + 'T00:00:00');
      const end = new Date(eDate + 'T00:00:00');
      if (isNaN(cur.getTime()) || isNaN(end.getTime())) return 1;
      let total = 0;
      let guard = 0;
      while (cur <= end && guard++ < 366) {
        const dow = cur.getDay();
        if (dow === 6) total += 0.5;
        else if (dow !== 0) total += 1;
        cur.setDate(cur.getDate() + 1);
      }
      return Math.round(total * 10) / 10;
    }

    const d1 = new Date(sDate + 'T00:00:00');
    const d2 = new Date(eDate + 'T00:00:00');
    return Math.max(1, Math.round((d2 - d1) / (1000 * 60 * 60 * 24)) + 1);
  },

  checkConflict(tech_id, start_date, end_date = null, exclude_booking_id = null, start_time = '08:00', end_time = '17:00') {
    const sDate = start_date;
    const eDate = end_date || start_date;
    let sTime = (start_time || '08:00').slice(0, 5);
    let eTime = (end_time || '17:00').slice(0, 5);

    if (eDate < sDate) {
      return {
        hasConflict: true,
        message: 'Ngày kết thúc không thể trước ngày bắt đầu!'
      };
    }

    // Tự động hoán vị nếu cùng 1 ngày bị nhập ngược giờ bắt đầu và kết thúc
    if (sDate === eDate && sTime > eTime) {
      const tmp = sTime;
      sTime = eTime;
      eTime = tmp;
    }

    if (sDate === eDate && eTime === sTime) {
      return {
        hasConflict: true,
        message: 'Giờ kết thúc phải khác giờ bắt đầu ít nhất 30 phút!'
      };
    }

    const newStartIso = `${sDate}T${sTime}:00`;
    const newEndIso = `${eDate}T${eTime}:00`;

    const techBookings = this.bookings.filter(b =>
      String(b.tech_id) === String(tech_id) &&
      (b.status === 'APPROVED' || b.status === 'PENDING') &&
      b.booking_id !== exclude_booking_id
    );

    for (const b of techBookings) {
      const bStart = b.booking_date;
      const bEnd = b.end_date || b.booking_date;
      let bStartTime = (b.start_time || '08:00').slice(0, 5);
      let bEndTime = (b.end_time || '17:00').slice(0, 5);
      if (bStart === bEnd && bStartTime > bEndTime) {
        const tmp = bStartTime;
        bStartTime = bEndTime;
        bEndTime = tmp;
      }
      const timeText = `${bStartTime} - ${bEndTime}`;

      const existStartIso = `${bStart}T${bStartTime}:00`;
      const existEndIso = `${bEnd}T${bEndTime}:00`;

      // Overlap: newStart < existEnd && newEnd > existStart
      if (newStartIso < existEndIso && newEndIso > existStartIso) {
        const tech = this.technicians.find(t => t.tech_id === tech_id);
        const statusLabel = b.status === 'APPROVED' ? 'Đã duyệt' : 'Đang chờ duyệt';
        const dateRangeText = bStart === bEnd ? bStart : `${bStart} đến ${bEnd}`;
        const isExistOff = /off|nghỉ|leave/i.test(b.title || '');
        return {
          hasConflict: true,
          conflictingBooking: b,
          message: isExistOff
            ? `Kỹ sư ${tech ? tech.name : tech_id} đang có LỊCH NGHỈ PHÉP (OFF) [${dateRangeText} lúc ${timeText}]. Vui lòng chọn kỹ sư khác!`
            : `Kỹ sư ${tech ? tech.name : tech_id} đã có lịch [${dateRangeText} lúc ${timeText}] (${statusLabel}) cho nhiệm vụ "${b.title}". Vui lòng chọn khung giờ khác hoặc kỹ sư khác!`
        };
      }
    }

    return { hasConflict: false };
  },

  createBooking(data) {
    if (!this.isAuthenticated()) return { success: false, error: 'Vui lòng đăng nhập để đặt lịch.' };
    if (!this.hasPermission('create_booking')) return { success: false, error: 'Tài khoản của bạn không có quyền đặt lịch.' };
    const startDate = data.booking_date;
    const endDate = data.end_date || data.booking_date;
    let startTime = (data.start_time || '08:00').slice(0, 5);
    let endTime = (data.end_time || '17:00').slice(0, 5);
    if (startDate === endDate && startTime > endTime) {
      const tmp = startTime;
      startTime = endTime;
      endTime = tmp;
    }
    const assignedTechId = data.tech_id || (this.currentUser?.role === 'technician' ? (this.currentUser.tech_id || 'TECH-003') : data.tech_id);

    const todayStr = this.formatDateStr(new Date());

    const conflict = this.checkConflict(assignedTechId, startDate, endDate, null, startTime, endTime);
    if (conflict.hasConflict) {
      return { success: false, error: conflict.message };
    }

    // Auto-approve ONLY for highest Admin (Super Admin / role 'admin')
    const isAutoApprove = this.isSuperAdmin() || this.currentUser?.role === 'admin' || this.currentUser?.role === 'superadmin';
    const initialStatus = data.status || (isAutoApprove ? 'APPROVED' : 'PENDING');
    const approverEmail = (isAutoApprove && initialStatus === 'APPROVED') ? (this.currentUser?.email || 'admin') : '';

    const newBooking = {
      booking_id: `BK-${Date.now().toString().slice(-6)}`,
      tech_id: assignedTechId,
      requester_email: this.currentUser.email,
      requester_name: this.cleanUserName(this.currentUser.full_name),
      title: data.title,
      location: data.location,
      booking_date: startDate,
      end_date: endDate,
      start_time: `${startTime}:00`,
      end_time: `${endTime}:00`,
      status: initialStatus,
      approver_email: approverEmail,
      reject_reason: '',
      notes: data.notes || '',
      created_at: new Date().toISOString()
    };

    this.bookings.unshift(newBooking);
    this.save();

    if (isAutoApprove && initialStatus === 'APPROVED') {
      // Direct notification: approved immediately without queue
      this.addNotification({
        type: 'shift_reminder',
        title: 'Task đã được phê duyệt tự động',
        message: `Admin ${newBooking.requester_name} đã tạo và duyệt trực tiếp task "${newBooking.title}" cho Kỹ sư (${newBooking.booking_date} lúc ${startTime}-${endTime}).`,
        tab: 'schedule',
        booking_id: newBooking.booking_id,
        tech_id: newBooking.tech_id
      });
    } else {
      // Live Notification for approvers & admins
      this.addNotification({
        type: 'new_request',
        title: 'Yêu cầu task mới cần duyệt',
        message: `${newBooking.requester_name} đã gửi yêu cầu: "${newBooking.title}" (${newBooking.booking_date} lúc ${startTime}-${endTime}).`,
        tab: 'approval',
        booking_id: newBooking.booking_id,
        tech_id: newBooking.tech_id,
        required_perm: 'approve_booking',
        target_roles: ['admin', 'approver']
      });
    }

    // Push to Supabase with SystemLoader action lock
    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client) {
      const insertPromise = client.from('bookings').insert([newBooking]).then(({ error }) => {
        if (error) {
          console.error('Supabase insert booking error:', error);
          if (window.Toast) {
            Toast.show(`Lỗi đồng bộ máy chủ: ${error.message || 'Không thể ghi yêu cầu vào cơ sở dữ liệu'}`, 'error', 'Lỗi Cloud');
          }
        } else {
          this.triggerPushEvent('booking_created', newBooking.booking_id);
        }
      });
      if (window.SystemLoader) {
        window.SystemLoader.track(insertPromise, 'Đang lưu yêu cầu task…', 'Đang ghi dữ liệu task lên máy chủ Supabase');
      }
    }

    return { success: true, booking: newBooking };
  },

  updateBooking(booking_id, updatedData) {
    if (!this.isAuthenticated()) return { success: false, error: 'Vui lòng đăng nhập.' };
    const booking = this.bookings.find(b => b.booking_id === booking_id);
    if (!booking) return { success: false, error: 'Không tìm thấy task.' };
    if (booking.status === 'COMPLETED' || booking.status === 'REJECTED' || booking.status === 'CANCELLED') {
      return { success: false, error: 'Task đã hoàn thành hoặc đã đóng, không thể chỉnh sửa.' };
    }

    const isAdmin = this.isSuperAdmin();
    const canEdit = this.hasPermission('edit_booking');
    if (!isAdmin && !canEdit) {
      return { success: false, error: 'Bạn không có quyền chỉnh sửa nội dung task.' };
    }

    const techId = updatedData.tech_id || booking.tech_id;
    const startDate = updatedData.booking_date || booking.booking_date;
    const endDate = updatedData.end_date || booking.end_date || startDate;
    let startTime = (updatedData.start_time || booking.start_time || '08:00').slice(0, 5);
    let endTime = (updatedData.end_time || booking.end_time || '17:00').slice(0, 5);
    if (startDate === endDate && startTime > endTime) {
      const tmp = startTime;
      startTime = endTime;
      endTime = tmp;
    }

    // Conflict check excluding this booking
    const conflict = this.checkConflict(techId, startDate, endDate, booking_id, startTime, endTime);
    if (conflict.hasConflict) {
      return { success: false, error: conflict.message };
    }

    if (updatedData.title !== undefined) booking.title = updatedData.title.trim();
    if (updatedData.location !== undefined) booking.location = updatedData.location.trim();
    if (updatedData.notes !== undefined) booking.notes = updatedData.notes.trim();
    booking.tech_id = techId;
    booking.booking_date = startDate;
    booking.end_date = endDate;
    booking.start_time = `${startTime}:00`;
    booking.end_time = `${endTime}:00`;
    booking.updated_at = new Date().toISOString();

    this.save();

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client) {
      const dbPayload = {
        title: booking.title,
        location: booking.location,
        notes: booking.notes,
        tech_id: booking.tech_id,
        booking_date: booking.booking_date,
        end_date: booking.end_date,
        start_time: booking.start_time,
        end_time: booking.end_time,
        updated_at: booking.updated_at
      };
      const updatePromise = client.from('bookings').update(dbPayload).eq('booking_id', booking_id).then(({ error }) => {
        if (error) console.warn('Supabase update booking error:', error);
        else {
          if (booking.status === 'APPROVED') this.syncGoogleCalendarBooking(booking_id);
          this.triggerPushEvent('booking_updated', booking_id);
        }
      });
      if (window.SystemLoader) {
        window.SystemLoader.track(updatePromise, 'Đang cập nhật nội dung task…', 'Đang đồng bộ dữ liệu lên máy chủ');
      }
    }

    return { success: true, booking };
  },

  startShift(booking_id) {
    if (!this.isAuthenticated()) return { success: false, error: 'Vui lòng đăng nhập.' };
    const booking = this.bookings.find(b => String(b.booking_id) === String(booking_id));
    if (!booking) return { success: false, error: 'Không tìm thấy task.' };

    const user = this.currentUser;
    const isTech = user?.role === 'technician' || Boolean(user?.is_technician);
    const isAssignedTech = isTech && String(user?.tech_id) === String(booking.tech_id);
    const isAdmin = this.isSuperAdmin();
    const canApprove = this.hasPermission('approve_booking');
    const canCheckin = this.hasPermission('self_checkin');

    if (!isAssignedTech && !isAdmin && !canApprove && !canCheckin) {
      return { success: false, error: 'Chỉ kỹ sư phụ trách task hoặc Quản trị viên mới có thể bắt đầu task này.' };
    }

    const now = new Date();
    const pad = n => String(n).padStart(2, '0');
    const nowTime = `${pad(now.getHours())}:${pad(now.getMinutes())}`;

    booking.status = 'IN_PROGRESS';
    booking.started_at = now.toISOString();
    if (!booking.start_time) {
      booking.start_time = nowTime;
    }
    booking.updated_at = now.toISOString();
    this.save();

    const tech = this.technicians.find(t => String(t.tech_id) === String(booking.tech_id));
    const techName = tech ? tech.name : (user?.full_name || booking.tech_id);

    this.addNotification({
      type: 'shift_started',
      title: '🟢 Kỹ sư đã bắt đầu thực hiện task',
      message: `Kỹ sư ${techName} vừa bắt đầu thực hiện: "${booking.title}" lúc ${nowTime}.`,
      tab: 'timeline',
      booking_id: booking.booking_id,
      tech_id: booking.tech_id,
      target_roles: ['admin', 'approver', 'requester']
    });

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client) {
      const p = client.from('bookings').update({
        status: 'IN_PROGRESS',
        start_time: booking.start_time,
        updated_at: booking.updated_at
      }).eq('booking_id', booking.booking_id).then(({ error }) => {
        if (error) console.warn('Supabase start shift warning:', error);
      });
      if (window.SystemLoader) {
        window.SystemLoader.track(p, 'Đang bắt đầu task…', 'Đang cập nhật trạng thái Đang thực hiện');
      }
    }

    return { success: true, booking };
  },

  completeBooking(booking_id, actualEndTime, actualNotes) {
    if (!this.isAuthenticated()) return { success: false, error: 'Vui lòng đăng nhập.' };
    const booking = this.bookings.find(b => String(b.booking_id) === String(booking_id));
    if (!booking) return { success: false, error: 'Không tìm thấy task.' };

    const user = this.currentUser;
    const isTech = user?.role === 'technician' || Boolean(user?.is_technician);
    const isAssignedTech = isTech && String(user?.tech_id) === String(booking.tech_id);
    const isAdmin = this.isSuperAdmin();
    const canApprove = this.hasPermission('approve_booking');
    const canCheckin = this.hasPermission('self_checkin');

    if (!isAssignedTech && !isAdmin && !canApprove && !canCheckin) {
      return { success: false, error: 'Chỉ kỹ sư phụ trách task hoặc Quản trị viên mới có thể đánh dấu hoàn thành công việc.' };
    }

    const now = new Date();
    const pad = n => String(n).padStart(2, '0');
    const nowTime = actualEndTime || `${pad(now.getHours())}:${pad(now.getMinutes())}`;

    booking.status = 'COMPLETED';
    booking.end_time = nowTime;
    booking.completed_at = now.toISOString();
    booking.updated_at = now.toISOString();

    if (actualNotes && actualNotes.trim()) {
      booking.notes = booking.notes ? `${booking.notes}\n• [Nghiệm thu hoàn tất]: ${actualNotes.trim()}` : `• [Nghiệm thu hoàn tất]: ${actualNotes.trim()}`;
    }

    // Tự động kiểm tra thời lượng thực tế (đã trừ nghỉ trưa 12:00-13:00)
    const sTime = (booking.start_time || '08:00').slice(0, 5);
    const actualHrs = this.calcWorkHours(sTime, nowTime);
    if (actualHrs <= 8 && booking.notes) {
      booking.notes = booking.notes.replace(/\n?•?\s*\[TĂNG CA \/ OT THỰC TẾ:[^\]]*\]/g, '').trim();
    }

    this.save();

    const tech = this.technicians.find(t => String(t.tech_id) === String(booking.tech_id));
    const techName = tech ? tech.name : (user?.full_name || 'Kỹ sư');

    // Notify requester
    if (booking.requester_email) {
      this.addNotification({
        type: 'shift_reminder',
        title: 'Công việc đã được hoàn thành',
        message: `Kỹ sư ${techName} đã hoàn thành nhiệm vụ "${booking.title}" (${actualHrs.toFixed(1)}h).`,
        tab: 'my-bookings',
        booking_id: booking.booking_id,
        tech_id: booking.tech_id,
        target_user: booking.requester_email,
        target_roles: ['admin', 'approver', 'requester']
      });
    }

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client) {
      const completePromise = client.from('bookings').update({
        status: 'COMPLETED',
        end_time: booking.end_time,
        notes: booking.notes,
        updated_at: booking.updated_at
      }).eq('booking_id', booking.booking_id).then(({ error }) => {
        if (error) console.warn('Supabase complete booking warning:', error);
      });
      if (window.SystemLoader) {
        window.SystemLoader.track(completePromise, 'Đang cập nhật hoàn thành…', 'Đang lưu trạng thái hoàn thành task và chốt giờ thực tế');
      }
    }

    return { success: true, booking, actualHrs };
  },

  createEmergencyBooking(data) {
    if (!this.isAuthenticated()) return { success: false, error: 'Vui lòng đăng nhập.' };

    const now = new Date();
    const pad = n => String(n).padStart(2, '0');
    const todayStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    const nowTime = `${pad(now.getHours())}:${pad(now.getMinutes())}`;

    const user = this.currentUser;
    const isTech = user?.role === 'technician' || Boolean(user?.is_technician);

    let techId = data.tech_id;
    if (isTech && user?.tech_id) {
      techId = user.tech_id;
    }
    if (!techId) {
      const activeTech = this.technicians.find(t => t.is_active !== false) || this.technicians[0];
      techId = activeTech ? activeTech.tech_id : 'TECH-001';
    }

    const tech = this.technicians.find(t => String(t.tech_id) === String(techId));
    const techName = tech ? tech.name : techId;

    const bookingId = 'EMG-' + Date.now().toString().slice(-6);
    const title = (data.title || '').trim() || 'Xử lý công việc phát sinh khẩn cấp';
    const commander = (data.commander || '').trim() || 'Lệnh trực tiếp từ cấp trên';
    const location = (data.location || '').trim();

    let notes = `[TASK ĐỘT XUẤT - TỰ CHECK-IN]\n• Người chỉ đạo: ${commander}`;
    if (location) notes += `\n• Địa điểm: ${location}`;
    if (data.notes && data.notes.trim()) notes += `\n• Ghi chú: ${data.notes.trim()}`;

    // Ước tính giờ kết thúc mặc định: +4 tiếng hoặc 17:30
    let defaultEndTime = data.end_time;
    if (!defaultEndTime) {
      const endHour = Math.min(23, now.getHours() + 4);
      defaultEndTime = `${pad(endHour)}:${pad(now.getMinutes())}`;
    }

    const booking = {
      booking_id: bookingId,
      tech_id: techId,
      title: title,
      booking_date: data.booking_date || todayStr,
      end_date: data.end_date || data.booking_date || todayStr,
      start_time: data.start_time || nowTime,
      end_time: defaultEndTime,
      status: 'IN_PROGRESS', // Kích hoạt ca ngay tức thì!
      requester_email: user?.email || 'tech@kcoffee.vn',
      requester_name: user?.full_name || techName,
      approver_email: commander,
      notes: notes,
      created_at: now.toISOString(),
      updated_at: now.toISOString(),
      started_at: now.toISOString()
    };

    this.bookings.unshift(booking);
    this.save();

    // Thông báo cho Admin & Approver để Hậu kiểm
    this.addNotification({
      type: 'emergency_checkin',
      title: '🚨 Kỹ sư tự check-in việc gấp',
      message: `Kỹ sư ${techName} vừa tự tạo task và bắt đầu làm: "${title}" (Chỉ đạo: ${commander}). Vui lòng hậu kiểm.`,
      tab: 'timeline',
      booking_id: booking.booking_id,
      tech_id: booking.tech_id,
      target_roles: ['admin', 'approver']
    });

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client) {
      const p = client.from('bookings').insert([{
        booking_id: booking.booking_id,
        tech_id: booking.tech_id,
        title: booking.title,
        booking_date: booking.booking_date,
        end_date: booking.end_date,
        start_time: booking.start_time,
        end_time: booking.end_time,
        status: 'IN_PROGRESS',
        requester_email: booking.requester_email,
        notes: booking.notes,
        created_at: booking.created_at,
        updated_at: booking.updated_at
      }]).then(({ error }) => {
        if (error) console.warn('Supabase emergency booking insert warning:', error);
      });
      if (window.SystemLoader) {
        window.SystemLoader.track(p, 'Đang check-in nhận việc gấp…', 'Đang kích hoạt task trực tiếp');
      }
    }

    return { success: true, booking };
  },

  approveBooking(booking_id, approver_email) {
    approver_email = approver_email || this.currentUser?.email || '';
    const booking = this.bookings.find(b => b.booking_id === booking_id);
    if (!booking) return { success: false, error: 'Không tìm thấy booking!' };

    booking.status = 'APPROVED';
    booking.approver_email = approver_email;
    booking.reject_reason = '';
    this.save();

    const tech = this.technicians.find(t => t.tech_id === booking.tech_id);
    const techName = tech ? tech.name : booking.tech_id;

    // Live Notification for requester & assigned technician
    this.addNotification({
      type: 'approval_success',
      title: 'Task đã được phê duyệt',
      message: `Task "${booking.title}" của Kỹ sư ${techName} (${booking.booking_date}) đã được duyệt thành công.`,
      tab: 'my-bookings',
      booking_id: booking.booking_id,
      tech_id: booking.tech_id,
      target_user: booking.requester_email,
      target_roles: ['admin', 'approver', 'requester', 'technician']
    });

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client) {
      const approvePromise = client.from('bookings').update({ status: 'APPROVED', approver_email, reject_reason: '' }).eq('booking_id', booking_id).then(({ error }) => {
        if (error) console.warn('Supabase approve warning:', error);
        else {
          this.syncGoogleCalendarBooking(booking_id);
          this.triggerPushEvent('booking_approved', booking_id);
        }
      });
      if (window.SystemLoader) {
        window.SystemLoader.track(approvePromise, 'Đang phê duyệt task…', 'Đang khóa khung giờ và đồng bộ lịch máy chủ');
      }
    }

    return { success: true, booking };
  },

  rejectBooking(booking_id, reason, approver_email) {
    approver_email = approver_email || this.currentUser?.email || '';
    const booking = this.bookings.find(b => b.booking_id === booking_id);
    if (!booking) return { success: false, error: 'Không tìm thấy booking!' };
    if (!reason || !reason.trim()) return { success: false, error: 'Vui lòng nhập lý do từ chối!' };

    booking.status = 'REJECTED';
    booking.approver_email = approver_email;
    booking.reject_reason = reason.trim();
    this.save();

    // Live Notification for requester
    this.addNotification({
      type: 'approval_result',
      title: 'Yêu cầu booking bị từ chối',
      message: `Đơn "${booking.title}" đã bị từ chối. Lý do: ${reason.trim()}`,
      tab: 'my-bookings',
      booking_id: booking.booking_id,
      tech_id: booking.tech_id,
      target_user: booking.requester_email,
      target_roles: ['admin', 'approver', 'requester']
    });

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client) {
      const rejectPromise = client.from('bookings').update({ status: 'REJECTED', approver_email, reject_reason: reason.trim() }).eq('booking_id', booking_id).then(({ error }) => {
        if (error) console.warn('Supabase reject warning:', error);
        else {
          this.syncGoogleCalendarBooking(booking_id);
          this.triggerPushEvent('booking_rejected', booking_id);
        }
      });
      if (window.SystemLoader) {
        window.SystemLoader.track(rejectPromise, 'Đang cập nhật từ chối…', 'Đang ghi trạng thái và giải phóng khung giờ trên máy chủ');
      }
    }

    return { success: true, booking };
  },

  cancelBooking(booking_id) {
    const booking = this.bookings.find(b => b.booking_id === booking_id);
    if (!booking) return { success: false, error: 'Không tìm thấy booking!' };

    booking.status = 'CANCELLED';
    this.save();

    // Live Notification for approvers & admins
    this.addNotification({
      type: 'shift_reminder',
      title: 'Yêu cầu booking đã được hủy',
      message: `Task "${booking.title}" (${booking.booking_date}) đã được hủy bởi người yêu cầu.`,
      tab: 'timeline',
      booking_id: booking.booking_id,
      tech_id: booking.tech_id,
      target_roles: ['admin', 'approver']
    });

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client) {
      const cancelPromise = client.rpc('cancel_my_booking', { p_booking_id: booking_id }).then(({ data, error }) => {
        if (error || !data) console.warn('Supabase cancel rejected:', error || 'Booking is not owned by the authenticated user or is no longer cancellable.'); else this.syncGoogleCalendarBooking(booking_id);
      });
      if (window.SystemLoader) {
        window.SystemLoader.track(cancelPromise, 'Đang hủy yêu cầu đặt lịch…', 'Đang cập nhật trạng thái hủy trên máy chủ');
      }
    }

    return { success: true, booking };
  },

  rescheduleBooking(booking_id, new_start_date) {
    if (!this.hasPermission('drag_reschedule')) {
      return { success: false, error: 'Bạn không có quyền kéo thả điều chỉnh ngày trực!' };
    }

    const booking = this.bookings.find(b => b.booking_id === booking_id);
    if (!booking) return { success: false, error: 'Không tìm thấy booking!' };

    if (booking.status === 'CANCELLED' || booking.status === 'REJECTED') {
      return { success: false, error: 'Không thể kéo thả task đã hủy hoặc đã từ chối!' };
    }

    const todayStr = this.formatDateStr(new Date());

    // Calculate duration in days safely without UTC offset issues
    const [oy, om, od] = booking.booking_date.split('-').map(Number);
    const oldStart = new Date(oy, om - 1, od);
    const endDateStr = booking.end_date || booking.booking_date;
    const [ey, em, ed] = endDateStr.split('-').map(Number);
    const oldEnd = new Date(ey, em - 1, ed);
    const durationDays = Math.max(0, Math.round((oldEnd - oldStart) / (1000 * 60 * 60 * 24)));

    const [ny, nm, nd] = new_start_date.split('-').map(Number);
    const newStart = new Date(ny, nm - 1, nd);
    const newEnd = new Date(ny, nm - 1, nd + durationDays);

    const newStartDateStr = this.formatDateStr(newStart);
    const newEndDateStr = this.formatDateStr(newEnd);

    // If dates didn't change, no-op
    if (newStartDateStr === booking.booking_date && newEndDateStr === (booking.end_date || booking.booking_date)) {
      return { success: false, isSameDate: true };
    }

    // Check conflict excluding this booking
    const conflict = this.checkConflict(booking.tech_id, newStartDateStr, newEndDateStr, booking_id);
    if (conflict.hasConflict) {
      return { success: false, error: conflict.message };
    }

    // Update booking
    booking.booking_date = newStartDateStr;
    booking.end_date = newEndDateStr;
    this.save();

    const tech = this.technicians.find(t => t.tech_id === booking.tech_id);
    const techName = tech ? tech.name : booking.tech_id;
    const dateRangeLabel = durationDays > 0 ? `${newStartDateStr} → ${newEndDateStr}` : newStartDateStr;

    // Live Notification for requester & assigned technician
    if (booking.requester_email || booking.tech_id) {
      this.addNotification({
        type: 'shift_reminder',
        title: 'Lịch task đã được dời ngày',
        message: `Task "${booking.title}" của Kỹ sư ${techName} đã được dời sang ngày ${dateRangeLabel}.`,
        tab: 'my-bookings',
        booking_id: booking.booking_id,
        tech_id: booking.tech_id,
        target_user: booking.requester_email
      });
    }

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client) {
      const reschedulePromise = client.from('bookings').update({ booking_date: newStartDateStr, end_date: newEndDateStr }).eq('booking_id', booking_id).then(({ error }) => {
        if (error) console.warn('Supabase reschedule warning:', error);
        else {
          this.syncGoogleCalendarBooking(booking_id);
          this.triggerPushEvent('booking_rescheduled', booking_id);
        }
      });
      if (window.SystemLoader) {
        window.SystemLoader.track(reschedulePromise, 'Đang cập nhật lịch trực…', 'Đang lưu thay đổi ngày trực lên máy chủ');
      }
    }

    return {
      success: true,
      booking,
      newStartDateStr,
      newEndDateStr,
      durationDays
    };
  },

  switchRole(role) {
    if (!this.canAccessDebugRoleSwitcher()) return;

    if (!this.originalUserSession) {
      this.originalUserSession = {
        role: this.currentUser.role,
        auth_role: this.currentUser.auth_role,
        permissions: Array.isArray(this.currentUser.permissions) ? [...this.currentUser.permissions] : (this.ROLE_PERMISSIONS[this.currentUser.role] || []),
        full_name: this.currentUser.full_name,
        email: this.currentUser.email,
        avatar: this.currentUser.avatar,
        avatar_text: this.currentUser.avatar_text
      };
    }

    const isRoot = this.currentUser.auth_role === 'admin' || !!this.originalAdminEmail;
    const effectiveRole = ['admin', 'approver', 'requester', 'technician'].includes(role) ? role : 'admin';
    const isTestMode = effectiveRole !== (this.originalUserSession?.role || 'admin');

    if (isRoot && !this.originalAdminEmail) {
      this.originalAdminEmail = this.currentUser.email;
    }

    const isTech = effectiveRole === 'technician';
    const baseEmail = isTech ? 'hoangtan5816@gmail.com' : (this.originalUserSession?.email || this.currentUser.email);
    const tech = isTech ? this.technicians.find(t => t.tech_id === 'TECH-003' || (t.email && t.email.toLowerCase() === baseEmail.toLowerCase())) : null;
    const baseUser = this.users.find(u => (u.email || '').toLowerCase() === baseEmail.toLowerCase());
    const baseName = isTech ? (tech?.name || 'Hoàng Trần Trọng Tân') : this.cleanUserName(baseUser?.full_name || this.currentUser.full_name);
    const baseAvatar = isTech ? (tech?.avatar || 'https://kcoffee.vn/images/logos/Frame%20278.jpg') : (baseUser?.avatar || this.currentUser.avatar || '');
    const baseInitials = isTech ? 'TT' : (baseUser?.avatar_text || this.currentUser.avatar_text || baseName.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase());

    // Default permissions for target role
    let nextPerms = this.ROLE_PERMISSIONS[effectiveRole] ? [...this.ROLE_PERMISSIONS[effectiveRole]] : [...this.ROLE_PERMISSIONS.admin];
    // If switching back to original role and had custom permissions, restore them
    if (this.originalUserSession && effectiveRole === this.originalUserSession.role && Array.isArray(this.originalUserSession.permissions)) {
      nextPerms = [...this.originalUserSession.permissions];
    }

    this.currentTestRole = effectiveRole;
    this.currentUser = {
      ...this.currentUser,
      email: baseEmail,
      full_name: baseName,
      avatar: baseAvatar,
      avatar_text: baseInitials,
      role: effectiveRole,
      tech_id: isTech ? 'TECH-003' : (this.currentUser.tech_id || ''),
      is_technician: isTech,
      test_mode: isTestMode,
      role_label: this.getRoleLabel(effectiveRole),
      permissions: nextPerms
    };

    // Note: Do NOT mutate this.users so the permanent user directory record
    // remains authentic and never flips between roles when testing.
    this.persistSession(this.currentUser);
  },

  getRoleLabel(role) {
    switch (role) {
      case 'admin': return 'Admin cấp cao';
      case 'approver': return 'Người vận hành';
      case 'requester': return 'User PM';
      case 'technician': return 'Kỹ Sư Hiện Trường';
      default: return 'Người dùng';
    }
  },

  ROLE_LABELS: {
    admin: 'Admin cấp cao',
    approver: 'Người vận hành',
    requester: 'User PM',
    technician: 'Kỹ Sư Hiện Trường'
  },

  ROLE_BADGES: {
    admin: 'bg-amber-50 text-amber-800 border border-amber-300',
    approver: 'bg-slate-100 text-slate-800 border border-slate-200/80',
    requester: 'bg-slate-100 text-slate-700 border border-slate-200',
    technician: 'bg-accent-50 text-accent-800 border border-accent-300'
  },

  // ==========================================
  // REFERRER & PROFILE MANAGEMENT HELPERS
  // ==========================================
  getReferrer(userOrEmail) {
    if (!userOrEmail) return null;
    const refEmail = typeof userOrEmail === 'string' ? userOrEmail : userOrEmail.referrer_email;
    if (!refEmail) return null;
    return this.users.find(u => u.email.toLowerCase() === refEmail.toLowerCase()) || null;
  },

  getReferrersSummary() {
    const list = [];
    this.users.forEach(u => {
      const children = this.users.filter(x => x.referrer_email && x.referrer_email.toLowerCase() === u.email.toLowerCase());
      if (children.length > 0 || u.role === 'admin') {
        list.push({
          referrer: u,
          count: children.length,
          children
        });
      }
    });
    return list;
  },

  async updateUserProfile(email, profileData) {
    const cleanEmail = (email || '').trim().toLowerCase();
    let user = this.users.find(u => u.email.toLowerCase() === cleanEmail);
    const isCurrentTech = !user && this.currentUser && (this.currentUser.email || '').toLowerCase() === cleanEmail && (this.currentUser.role === 'technician' || this.currentUser.is_technician);

    if (!user && !isCurrentTech) return { success: false, error: 'Không tìm thấy người dùng' };
    if (!user && isCurrentTech) {
      user = this.currentUser;
    }

    // Email changes must be performed through Supabase Auth and a server-side profile operation.
    if (profileData.new_email && profileData.new_email.trim().toLowerCase() !== cleanEmail) {
      return { success: false, error: 'Đổi email qua Supabase Auth để đồng bộ danh tính.' };
    }

    // 1. Personal info
    if (profileData.full_name) user.full_name = profileData.full_name.trim();
    if (profileData.phone !== undefined) user.phone = profileData.phone.trim();
    if (profileData.department && !isCurrentTech) user.department = profileData.department.trim();
    if (profileData.avatar !== undefined) {
      user.avatar = profileData.avatar.trim();
      user.avatar_updated_at = Date.now(); // Record update timestamp so sync won't revert
    }

    if (isCurrentTech) {
      const techIdx = this.technicians.findIndex(t => t.tech_id === user.tech_id || (t.email && t.email.toLowerCase() === cleanEmail));
      if (techIdx !== -1) {
        if (profileData.full_name) this.technicians[techIdx].name = profileData.full_name.trim();
        if (profileData.phone !== undefined) this.technicians[techIdx].phone = profileData.phone.trim();
        if (profileData.avatar !== undefined) this.technicians[techIdx].avatar = profileData.avatar.trim();
      }
    }

    // 2. ONLY Admin Cấp Cao can modify user's email or referrer_email!
    const isCallerAdmin = this.isSuperAdmin();
    if (isCallerAdmin && !isCurrentTech) {
      if (profileData.new_email && profileData.new_email.toLowerCase() !== cleanEmail) {
        const newEmailClean = profileData.new_email.trim().toLowerCase();
        if (this.users.some(u => u.email.toLowerCase() === newEmailClean && u.email.toLowerCase() !== cleanEmail)) {
          return { success: false, error: 'Địa chỉ email mới đã tồn tại trên hệ thống!' };
        }
        user.email = newEmailClean;
      }
      if (profileData.referrer_email !== undefined) {
        user.referrer_email = profileData.referrer_email.trim().toLowerCase();
      }
    }

    // Password changes are re-authenticated and handled by Supabase Auth only.
    if (profileData.new_password) {
      if (!this.isAuthenticated() || this.currentUser.email.toLowerCase() !== cleanEmail) {
        return { success: false, error: 'Chỉ có thể đổi mật khẩu cho tài khoản đang đăng nhập.' };
      }
      const authClient = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
      if (!authClient?.auth) return { success: false, error: 'Dịch vụ xác thực hiện không khả dụng.' };
      if (!this.passwordRecoverySession) {
        const { error: reauthError } = await authClient.auth.signInWithPassword({
          email: cleanEmail,
          password: (profileData.old_password || '').trim()
        });
        if (reauthError) return { success: false, error: 'Mật khẩu hiện tại không chính xác.' };
      }
      const { error: passwordError } = await authClient.auth.updateUser({ password: profileData.new_password.trim() });
      if (passwordError) return { success: false, error: passwordError.message || 'Không thể đổi mật khẩu.' };
      this.passwordRecoverySession = false;
    }

    this.saveUsers();

    // If updating currently logged in user, refresh context
    if (this.currentUser && (this.currentUser.email.toLowerCase() === cleanEmail || this.currentUser.email.toLowerCase() === user.email.toLowerCase())) {
      const initials = (user.full_name || 'U').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
      this.currentUser = {
        ...this.currentUser,
        email: user.email,
        full_name: user.full_name,
        department: user.department,
        phone: user.phone,
        avatar: user.avatar,
        avatar_text: initials,
        avatar_updated_at: user.avatar_updated_at,
        referrer_email: user.referrer_email
      };
      this.persistSession(this.currentUser);
    }

    // Remote cloud update to Supabase public.users / public.technicians
    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client) {
      try {
        const { error } = await client.rpc('update_my_profile', {
          p_full_name: user.full_name,
          p_phone: user.phone,
          p_department: user.department,
          p_avatar: user.avatar
        });

        if (error) {
          console.warn('Supabase profile update warning:', error);
        } else {
          console.log('☁️ Synced updated user profile to Supabase');
        }
      } catch (err) {
        console.warn('Supabase profile update error:', err);
      }
    }

    return { success: true, user };
  },

  // ==========================================
  // TECHNICIAN MANAGEMENT (CRUD)
  // ==========================================
  saveTechnicians() {
    localStorage.removeItem('kcoffee_technicians_data_v3');
  },

  getResetRedirectUrl() {
    if (
      typeof window === 'undefined' ||
      window.location.protocol === 'file:' ||
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1'
    ) {
      return 'https://vutranpk.github.io/booking/reset-password.html';
    }
    return new URL('reset-password.html', window.location.href).href;
  },

  async addTechnician(tech) {
    let nextNum = this.technicians.length + 1;
    let techId = `TECH-${String(nextNum).padStart(3, '0')}`;
    while (this.technicians.some(t => t.tech_id === techId)) {
      nextNum++;
      techId = `TECH-${String(nextNum).padStart(3, '0')}`;
    }
    const email = (tech.email || '').trim().toLowerCase();
    if (!email) return { success: false, error: 'Email kỹ sư là bắt buộc để gửi lời mời đăng nhập.' };
    if (this.technicians.some(t => (t.email || '').toLowerCase() === email)) {
      return { success: false, error: 'Email này đã tồn tại trong danh sách kỹ sư!' };
    }
    if (this.users.some(u => (u.email || '').toLowerCase() === email)) {
      return { success: false, error: 'Email này đã được sử dụng cho tài khoản người dùng!' };
    }
    const skills = Array.isArray(tech.skills) ? tech.skills : String(tech.skills || '').split(',').map(s => s.trim()).filter(Boolean);
    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (!client?.functions) return { success: false, error: 'Không kết nối được Supabase Functions.' };
    try {
      const { data, error } = await client.functions.invoke('admin-create-user', {
        body: {
          action: 'create',
          account_type: 'technician', tech_id: techId, name: (tech.name || '').trim(), email,
          phone: (tech.phone || '').trim(), skills, avatar: (tech.avatar || '').trim(),
          password: (tech.password || '').trim(),
          is_active: tech.is_active !== undefined ? Boolean(tech.is_active) : true,
          redirect_to: this.getResetRedirectUrl()
        }
      });
      if (error) {
        let message = data?.error || error.message || 'Không thể tạo tài khoản kỹ sư.';
        try {
          const response = error.context instanceof Response ? error.context : null;
          const details = response ? await response.json() : null;
          message = details?.error || message;
        } catch (readError) {}
        return { success: false, error: message };
      }
      if (!data?.success || !data.profile) return { success: false, error: data?.error || 'Supabase không tạo được tài khoản kỹ sư.' };
      // Prevent duplicate entry if Realtime sync already inserted this tech_id while awaiting Edge Function
      const existingIdx = this.technicians.findIndex(t => t.tech_id === data.profile.tech_id || (t.email && t.email.toLowerCase() === email));
      if (existingIdx !== -1) {
        this.technicians[existingIdx] = { ...this.technicians[existingIdx], ...data.profile };
      } else {
        this.technicians.push(data.profile);
      }
      this.saveTechnicians();
      return {
        success: true,
        technician: data.profile,
        invitationSent: Boolean(data.invitationSent),
        passwordSet: Boolean(data.passwordSet),
      };
    } catch (error) {
      return { success: false, error: error?.message || 'Không thể gửi lời mời Supabase Auth.' };
    }
  },

  async updateTechnician(tech_id, updatedData) {
    const idx = this.technicians.findIndex(t => t.tech_id === tech_id);
    if (idx === -1) return { success: false, error: 'Không tìm thấy hồ sơ kỹ sư.' };

    const oldTech = this.technicians[idx];
    const oldEmail = (oldTech.email || '').trim().toLowerCase();
    const oldPhone = (oldTech.phone || '').trim();

    const normalized = { ...updatedData };
    const newPassword = (normalized.password || '').trim();
    delete normalized.password;

    // Security check: Only Super Admin accounts can change phone or email of existing technician
    if (!this.isSuperAdmin()) {
      if (normalized.phone !== undefined && normalized.phone.trim() !== oldPhone) {
        return { success: false, error: 'Chỉ tài khoản Admin cao cấp mới có quyền thay đổi Số điện thoại của kỹ sư.' };
      }
      if (normalized.email !== undefined && normalized.email.trim().toLowerCase() !== oldEmail) {
        return { success: false, error: 'Chỉ tài khoản Admin cao cấp mới có quyền thay đổi Email của kỹ sư.' };
      }
    }

    if (normalized.skills !== undefined && typeof normalized.skills === 'string') {
      normalized.skills = normalized.skills.split(',').map(s => s.trim()).filter(Boolean);
    }
    if (normalized.email !== undefined) {
      normalized.email = normalized.email.trim().toLowerCase();
      if (normalized.email) {
        const dupTech = this.technicians.find((t, i) => i !== idx && (t.email || '').toLowerCase() === normalized.email);
        if (dupTech) return { success: false, error: `Email này đã thuộc về kỹ sư ${dupTech.name} (${dupTech.tech_id}).` };
        const dupUser = this.users.find(u => (u.email || '').toLowerCase() === normalized.email);
        if (dupUser) return { success: false, error: 'Email này đã được sử dụng cho tài khoản người dùng.' };
      }
    }

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (!client) {
      return { success: false, error: 'Không có kết nối Supabase.' };
    }

    const allowed = ['name', 'email', 'phone', 'skills', 'avatar', 'is_active'];
    const dbPayload = {};
    allowed.forEach(k => {
      if (normalized[k] !== undefined) dbPayload[k] = normalized[k];
    });

    try {
      const { error } = await client.from('technicians').update(dbPayload).eq('tech_id', tech_id);
      if (error) {
        console.error('❌ Supabase update technician error:', error);
        return { success: false, error: error.message || 'Database từ chối cập nhật kỹ sư.' };
      }

      // If email was changed by Super Admin, synchronize Auth email if possible
      const targetEmail = normalized.email || oldEmail;
      if (oldEmail && normalized.email && oldEmail !== normalized.email) {
        try {
          await client.functions.invoke('admin-create-user', {
            body: {
              action: 'update_email',
              account_type: 'technician',
              old_email: oldEmail,
              new_email: normalized.email
            }
          });
        } catch (syncErr) {
          console.warn('⚠️ Could not sync new email to Auth:', syncErr);
        }
      }

      if (newPassword) {
        if (newPassword.length < 6) {
          return { success: false, error: 'Mật khẩu mới phải có tối thiểu 6 ký tự.' };
        }
        const { data: pwData, error: pwErr } = await client.functions.invoke('admin-create-user', {
          body: {
            action: 'set_password',
            account_type: 'technician',
            email: targetEmail,
            password: newPassword,
            name: normalized.name || this.technicians[idx].name
          }
        });
        if (pwErr || !pwData?.success) {
          return { success: false, error: pwData?.error || pwErr?.message || 'Không thể cập nhật mật khẩu kỹ sư.' };
        }
      }
    } catch (err) {
      return { success: false, error: err?.message || 'Không thể đồng bộ dữ liệu kỹ sư lên Supabase.' };
    }

    this.technicians[idx] = { ...this.technicians[idx], ...normalized };
    this.saveTechnicians();
    return { success: true, technician: this.technicians[idx], passwordUpdated: Boolean(newPassword) };
  },

  async toggleTechnicianStatus(tech_id) {
    const tech = this.technicians.find(t => t.tech_id === tech_id);
    if (!tech) return { success: false, error: 'Không tìm thấy hồ sơ kỹ sư.' };
    return await this.updateTechnician(tech_id, { is_active: !tech.is_active });
  },

  async deleteTechnician(tech_id) {
    const idx = this.technicians.findIndex(t => t.tech_id === tech_id);
    if (idx === -1) return { success: false, error: 'Không tìm thấy kỹ sư cần xóa.' };
    const tech = this.technicians[idx];

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (!client?.functions) {
      return { success: false, error: 'Không kết nối được Supabase Functions để xóa tài khoản.' };
    }

    try {
      const { data, error } = await client.functions.invoke('admin-create-user', {
        body: {
          action: 'delete',
          account_type: 'technician',
          tech_id,
          email: (tech.email || '').trim().toLowerCase()
        }
      });
      if (error) {
        let message = data?.error || error.message || 'Không thể xóa kỹ sư.';
        try {
          const response = error.context instanceof Response ? error.context : null;
          const details = response ? await response.json() : null;
          message = details?.error || message;
        } catch (readError) {}
        return { success: false, error: message };
      }
      if (!data?.success) {
        return { success: false, error: data?.error || 'Supabase không thể xóa kỹ sư.' };
      }
    } catch (err) {
      return { success: false, error: err?.message || 'Lỗi kết nối khi xóa tài khoản kỹ sư.' };
    }

    const removedIdx = this.technicians.findIndex(t => t.tech_id === tech_id);
    if (removedIdx !== -1) this.technicians.splice(removedIdx, 1);
    this.saveTechnicians();
    return { success: true };
  },

  // ==========================================
  // USER & GRANULAR RBAC MANAGEMENT (CRUD)
  // ==========================================
  saveUsers() {
    this.users = this.users.map(({ password, ...profile }) => profile);
    localStorage.removeItem('kcoffee_users_data_v3');
  },

  async addUser(userData) {
    const email = (userData.email || '').trim().toLowerCase();
    if (!email) return { success: false, error: 'Email là bắt buộc' };
    if (this.users.some(u => (u.email || '').toLowerCase() === email)) {
      return { success: false, error: 'Email này đã tồn tại trong danh sách người dùng!' };
    }
    if (this.technicians.some(t => (t.email || '').toLowerCase() === email)) {
      return { success: false, error: 'Email này đã được gán cho tài khoản kỹ sư!' };
    }

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (!client?.functions) return { success: false, error: 'Không kết nối được Supabase Functions.' };

    try {
      const { data, error } = await client.functions.invoke('admin-create-user', {
        body: {
          action: 'create',
          account_type: 'user',
          email,
          full_name: (userData.full_name || '').trim(),
          role: userData.role || 'requester',
          department: (userData.department || '').trim(),
          phone: (userData.phone || '').trim(),
          referrer_email: (userData.referrer_email || '').trim().toLowerCase(),
          avatar: (userData.avatar || '').trim(),
          password: (userData.password || '').trim(),
          redirect_to: this.getResetRedirectUrl(),
          permissions: Array.isArray(userData.permissions) ? userData.permissions : []
        }
      });
      if (error) {
        let message = data?.error || error.message || 'Không thể tạo tài khoản.';
        try {
          const response = error.context instanceof Response ? error.context : null;
          const details = response ? await response.json() : null;
          message = details?.error || message;
        } catch (readError) {}
        return { success: false, error: message };
      }
      if (!data?.success || !data.profile) return { success: false, error: data?.error || 'Supabase không tạo được tài khoản.' };

      const existingIdx = this.users.findIndex(u => (u.email || '').toLowerCase() === email);
      if (existingIdx !== -1) {
        this.users[existingIdx] = { ...this.users[existingIdx], ...data.profile };
      } else {
        this.users.push(data.profile);
      }
      this.saveUsers();
      return {
        success: true,
        user: data.profile,
        invitationSent: Boolean(data.invitationSent),
        passwordSet: Boolean(data.passwordSet),
      };
    } catch (error) {
      return { success: false, error: error?.message || 'Không thể gửi lời mời Supabase Auth.' };
    }
  },

  async updateUser(email, updatedData) {
    const cleanEmail = (email || '').trim().toLowerCase();
    const user = this.users.find(u => u.email.toLowerCase() === cleanEmail);
    if (!user) return { success: false, error: 'Không tìm thấy người dùng' };

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (!client) return { success: false, error: 'Không có kết nối Supabase.' };

    const nextData = { ...updatedData };
    const newPassword = (nextData.password || '').trim();
    const newEmail = (nextData.new_email || nextData.email || cleanEmail).trim().toLowerCase();
    delete nextData.password;
    delete nextData.new_email;

    const emailChanged = newEmail && newEmail !== cleanEmail;
    if (emailChanged) {
      if (!this.isSuperAdmin()) {
        return { success: false, error: 'Chỉ Admin mới có quyền đổi địa chỉ email của người dùng.' };
      }
      const dupUser = this.users.find(u => u.email.toLowerCase() === newEmail && u.email.toLowerCase() !== cleanEmail);
      if (dupUser) return { success: false, error: `Email ${newEmail} đã được sử dụng bởi người dùng khác.` };
      const dupTech = this.technicians.find(t => (t.email || '').toLowerCase() === newEmail);
      if (dupTech) return { success: false, error: `Email ${newEmail} đã thuộc về kỹ sư ${dupTech.name}.` };
    }

    const nextRole = nextData.role || user.role || 'requester';
    const nextPerms = Array.isArray(nextData.permissions)
      ? [...new Set(nextData.permissions)]
      : (Array.isArray(user.permissions) ? user.permissions : (this.ROLE_PERMISSIONS[nextRole] || []));

    const payload = {
      email: emailChanged ? newEmail : cleanEmail,
      full_name: (nextData.full_name !== undefined ? nextData.full_name : user.full_name || '').trim(),
      role: nextRole,
      department: (nextData.department !== undefined ? nextData.department : user.department || '').trim(),
      phone: (nextData.phone !== undefined ? nextData.phone : user.phone || '').trim(),
      avatar: (nextData.avatar !== undefined ? nextData.avatar : user.avatar || '').trim(),
      referrer_email: (nextData.referrer_email !== undefined ? nextData.referrer_email : user.referrer_email || '').trim().toLowerCase(),
      permissions: nextPerms,
      updated_at: new Date().toISOString()
    };

    try {
      let { error } = await client.from('users').update(payload).eq('email', cleanEmail);
      if (error && error.message && error.message.includes('referrer_email')) {
        const fallbackPayload = { ...payload };
        delete fallbackPayload.referrer_email;
        const retry = await client.from('users').update(fallbackPayload).eq('email', cleanEmail);
        error = retry.error;
      }
      if (error) {
        return { success: false, error: error.message || 'Không thể lưu thay đổi lên Supabase.' };
      }

      // If email changed, invoke admin-create-user to update Supabase Auth
      if (emailChanged) {
        try {
          await client.functions.invoke('admin-create-user', {
            body: {
              action: 'update_email',
              account_type: 'user',
              old_email: cleanEmail,
              new_email: newEmail
            }
          });
        } catch (syncErr) {
          console.warn('Could not sync updated email to Auth:', syncErr);
        }
      }

      const targetEmail = emailChanged ? newEmail : cleanEmail;
      if (newPassword) {
        if (newPassword.length < 6) {
          return { success: false, error: 'Mật khẩu mới phải có tối thiểu 6 ký tự.' };
        }
        const { data: pwData, error: pwErr } = await client.functions.invoke('admin-create-user', {
          body: {
            action: 'set_password',
            account_type: 'user',
            email: targetEmail,
            password: newPassword,
            full_name: payload.full_name
          }
        });
        if (pwErr || !pwData?.success) {
          return { success: false, error: pwData?.error || pwErr?.message || 'Không thể cập nhật mật khẩu trên Supabase Auth.' };
        }
      }
    } catch (err) {
      return { success: false, error: err?.message || 'Lỗi kết nối khi lưu thông tin người dùng.' };
    }

    Object.assign(user, {
      email: payload.email,
      full_name: payload.full_name,
      role: payload.role,
      department: payload.department,
      phone: payload.phone,
      avatar: payload.avatar,
      referrer_email: payload.referrer_email,
      permissions: payload.permissions,
      updated_at: payload.updated_at
    });
    this.saveUsers();

    // If active user is updated, refresh active user context
    if (this.currentUser && (this.currentUser.email.toLowerCase() === cleanEmail || this.currentUser.email.toLowerCase() === newEmail)) {
      this.currentUser = {
        ...this.currentUser,
        email: user.email,
        full_name: this.cleanUserName(user.full_name),
        role: user.role,
        role_label: this.getRoleLabel(user.role),
        department: user.department,
        phone: user.phone,
        avatar: user.avatar,
        referrer_email: user.referrer_email,
        permissions: user.permissions || this.ROLE_PERMISSIONS[user.role]
      };
      this.persistSession(this.currentUser);
    }

    return { success: true, user };
  },

  async deleteUser(email) {
    const cleanEmail = (email || '').trim().toLowerCase();
    if (this.currentUser?.email?.toLowerCase() === cleanEmail) {
      return { success: false, error: 'Không thể xóa tài khoản đang đăng nhập.' };
    }

    const idx = this.users.findIndex(u => u.email.toLowerCase() === cleanEmail);
    if (idx === -1) return { success: false, error: 'Không tìm thấy người dùng' };

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (!client?.functions) {
      return { success: false, error: 'Không kết nối được Supabase Functions để xóa tài khoản.' };
    }

    try {
      const { data, error } = await client.functions.invoke('admin-create-user', {
        body: {
          action: 'delete',
          account_type: 'user',
          email: cleanEmail
        }
      });
      if (error) {
        let message = data?.error || error.message || 'Không thể xóa tài khoản người dùng.';
        try {
          const response = error.context instanceof Response ? error.context : null;
          const details = response ? await response.json() : null;
          message = details?.error || message;
        } catch (readError) {}
        return { success: false, error: message };
      }
      if (!data?.success) {
        return { success: false, error: data?.error || 'Supabase không thể xóa người dùng.' };
      }
    } catch (err) {
      return { success: false, error: err?.message || 'Lỗi kết nối khi xóa tài khoản người dùng.' };
    }

    const removedIdx = this.users.findIndex(u => u.email.toLowerCase() === cleanEmail);
    if (removedIdx !== -1) this.users.splice(removedIdx, 1);
    this.saveUsers();

    return { success: true };
  },

  initSession() {
    const isLoggedOut = localStorage.getItem('k_workspace_logged_out') === 'true';
    if (isLoggedOut) {
      this.currentUser = null;
      this.originalAdminEmail = null;
      return;
    }

    try {
      const raw = localStorage.getItem('k_workspace_session');
      if (raw) {
        const s = JSON.parse(raw);
        if (s && s.email) {
          this.currentUser = {
            tech_id: s.tech_id || null,
            is_technician: !!s.is_technician,
            email: s.email,
            full_name: s.full_name || s.email,
            role: s.role || 'requester',
            auth_role: s.auth_role || s.role || 'requester',
            role_label: s.role_label || this.getRoleLabel(s.role || 'requester'),
            avatar: s.avatar || '',
            avatar_text: s.avatar_text || '',
            phone: s.phone || '',
            department: s.department || '',
            referrer_email: s.referrer_email || '',
            permissions: (Array.isArray(s.permissions) && (s.role !== 'technician' || s.permissions.includes('create_booking')))
              ? s.permissions
              : (this.ROLE_PERMISSIONS[s.role] || []),
            auth_verified: true,
            test_mode: !!s.test_mode
          };
          this.originalAdminEmail = s.originalAdminEmail || (this.currentUser.auth_role === 'admin' ? s.email : null);
          return;
        }
      }
    } catch (e) {
      console.warn('BookingData.initSession restore error:', e);
    }

    this.currentUser = null;
    this.originalAdminEmail = null;
  },

  persistSession(user) {
    if (!user) return;
    try {
      const sessionData = {
        tech_id: user.tech_id || null,
        is_technician: !!user.is_technician,
        email: user.email,
        full_name: user.full_name,
        role: user.role,
        role_label: user.role_label || this.getRoleLabel(user.role),
        avatar: user.avatar || '',
        avatar_text: user.avatar_text || '',
        phone: user.phone || '',
        department: user.department || '',
        referrer_email: user.referrer_email || '',
        permissions: Array.isArray(user.permissions) ? user.permissions : (this.ROLE_PERMISSIONS[user.role] || []),
        originalAdminEmail: this.originalAdminEmail || (user.auth_role === 'admin' ? user.email : null),
        test_mode: !!user.test_mode,
        timestamp: Date.now()
      };
      localStorage.setItem('k_workspace_session', JSON.stringify(sessionData));
      localStorage.setItem('kcoffee_current_role', user.role);
      localStorage.setItem('kcoffee_current_email', user.email);
      localStorage.removeItem('k_workspace_logged_out');
      if (window.PWANotificationManager && typeof Notification !== 'undefined' && Notification.permission === 'granted') {
        setTimeout(() => PWANotificationManager.syncPushSubscription(), 600);
      }
    } catch (e) {
      console.warn('persistSession error:', e);
    }
  },

  async logout() {
    if (window.PWANotificationManager && typeof PWANotificationManager.unsubscribePush === 'function') {
      try {
        await PWANotificationManager.unsubscribePush();
      } catch (_) {}
    }
    this.currentUser = null;
    this.originalAdminEmail = null;
    try {
      localStorage.setItem('k_workspace_logged_out', 'true');
      localStorage.removeItem('k_workspace_session');
      localStorage.removeItem('kcoffee_current_email');
      localStorage.removeItem('kcoffee_current_role');
      // Clear Supabase client tokens from localStorage
      Object.keys(localStorage).forEach(key => {
        if (key.startsWith('sb-') && key.endsWith('-auth-token')) {
          localStorage.removeItem(key);
        }
      });
    } catch (e) {}

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client && client.auth) {
      try {
        await client.auth.signOut();
      } catch (_) {}
    }
  },

  isAuthenticated() {
    return !!this.currentUser?.auth_verified && !!this.currentUser.email;
  },

  DEFAULT_PASSWORD: '',

  async establishAuthenticatedUser(authUser) {
    const email = (authUser?.email || '').trim().toLowerCase();
    if (!email) return { success: false, message: 'Tài khoản Supabase không có email hợp lệ.' };
    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (!client?.auth) return { success: false, message: 'Không kết nối được Supabase Auth.' };
    const { data: { session } = {} } = await client.auth.getSession();
    if (session?.access_token && client.realtime) {
      try { client.realtime.setAuth(session.access_token); } catch (_) {}
    }
    if (!session?.user?.id || session.user.id !== authUser.id || session.user.email?.toLowerCase() !== email) {
      return { success: false, message: 'Phiên đăng nhập Supabase không hợp lệ.' };
    }
    const { data: profile, error } = await client.from('users').select('email,full_name,role,department,phone,avatar,referrer_email,permissions,created_at,updated_at').ilike('email', email).maybeSingle();
    if (error) return { success: false, message: 'Không đọc được hồ sơ tài khoản.' };
    const googleAvatar = authUser?.user_metadata?.avatar_url || authUser?.user_metadata?.picture || '';
    if (!profile) {
      const { data: technician, error: technicianError } = await client.from('technicians')
        .select('tech_id,name,email,skills,phone,avatar,is_active,created_at')
        .ilike('email', email).maybeSingle();
      if (technicianError || !technician || technician.is_active === false) {
        return { success: false, message: `Tài khoản Google "${email}" chưa được cấp quyền truy cập hệ thống.` };
      }
      this.currentUser = {
        tech_id: technician.tech_id,
        email,
        full_name: this.cleanUserName(technician.name || email),
        role: 'technician', auth_role: 'technician', role_label: this.getRoleLabel('technician'),
        avatar: technician.avatar || googleAvatar, phone: technician.phone || '', skills: technician.skills || [],
        department: 'Đội Ngũ Kỹ Thuật Hiện Trường', is_technician: true,
        permissions: [...(this.ROLE_PERMISSIONS.technician || ['view_schedule', 'create_booking', 'self_checkin', 'cancel_own_booking', 'edit_booking'])],
        auth_verified: true
      };
      this.originalAdminEmail = null;
      this.persistSession(this.currentUser);
      return { success: true, user: this.currentUser };
    }
    const safeProfile = { ...profile };
    delete safeProfile.password;
    this.users = [...this.users.filter(u => (u.email || '').toLowerCase() !== email), safeProfile];
    const role = profile.role || 'requester';
    let userPerms = profile.permissions;
    if (typeof userPerms === 'string') {
      try { userPerms = JSON.parse(userPerms); } catch (e) { userPerms = userPerms.split(',').map(s => s.trim()); }
    }
    const finalUserPerms = Array.isArray(userPerms) ? userPerms : (this.ROLE_PERMISSIONS[role] || []);

    this.currentUser = {
      email, full_name: this.cleanUserName(profile.full_name || email), role, auth_role: role,
      role_label: this.getRoleLabel(role), avatar: profile.avatar || googleAvatar, phone: profile.phone || '',
      department: profile.department || '', referrer_email: profile.referrer_email || '',
      permissions: finalUserPerms,
      auth_verified: true
    };
    this.originalAdminEmail = role === 'admin' ? email : null;
    this.persistSession(this.currentUser);
    return { success: true, user: this.currentUser };
  },

  async loginWithEmailPassword(email, password) {
    const cleanEmail = (email || '').trim().toLowerCase();
    const cleanPass = (password || '').trim();
    if (!cleanEmail || !cleanPass) return { success: false, message: 'Vui lòng nhập email và mật khẩu.' };
    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (!client?.auth) return { success: false, message: 'Dịch vụ đăng nhập hiện không khả dụng.' };
    const { data, error } = await client.auth.signInWithPassword({ email: cleanEmail, password: cleanPass });
    if (error || !data?.user) return { success: false, error: 'wrong_password', message: 'Đăng nhập thất bại. Kiểm tra email và mật khẩu.' };
    if (data.session?.access_token && client.realtime) {
      try { await client.realtime.setAuth(data.session.access_token); } catch (_) {}
    }
    const result = await this.establishAuthenticatedUser(data.user);
    if (!result.success) await client.auth.signOut();
    return result;
  },

  async signInWithGoogleOAuth(redirectUrl, opts = {}) {
    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (!client?.auth) return { error: { message: 'Dịch vụ xác thực hiện không khả dụng.' } };
    localStorage.removeItem('k_workspace_logged_out');
    const targetUrl = redirectUrl || new URL('login.html', window.location.href).href;
    const queryParams = { prompt: opts?.prompt || 'select_account' };
    if (opts?.loginHint) {
      queryParams.login_hint = String(opts.loginHint).trim();
    }
    return client.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: targetUrl,
        queryParams
      }
    });
  },

  async loginWithGoogle(email) {
    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    const { data: { session } = {} } = client?.auth ? await client.auth.getSession() : {};
    if (!session?.user || session.user.email?.toLowerCase() !== (email || '').toLowerCase()) {
      return { success: false, message: 'Không tìm thấy phiên đăng nhập đã xác thực.' };
    }
    return this.establishAuthenticatedUser(session.user);
  },

  // ==========================================
  // EMAIL NOTIFICATION & GOOGLE CALENDAR DISPATCH SYSTEM
  // ==========================================
  emailSettings: {
    senderEmail: 'dispatch.kcoffee@gmail.com',
    senderName: 'Quản Lý Task K-Coffee Workspace',
    autoInviteOnApprove: true,
    autoNotifyRequester: true,
    includeGoogleMapsLink: true,
    calendarReminderMinutes: 60,
    templates: {
      tech_invite: {
        title: 'Lời mời Google Calendar gửi Kỹ Sư',
        subject: '[Task Kỹ Thuật] #{booking_id} - {title}',
        body: 'Xin chào {tech_name},\n\nBạn vừa được phân công task kỹ thuật mới từ hệ thống K-Coffee Workspace:\n\n• Mã task: {booking_id}\n• Nhiệm vụ: {title}\n• Thời gian: {date_range}\n• Địa điểm: {location}\n• Người tạo yêu cầu: {requester_name} ({requester_email})\n• Ghi chú: {notes}\n\n👉 Vui lòng nhấn [CÓ / YES] trên email lời mời Google Calendar này để task được tự động đưa vào ứng dụng Lịch trên điện thoại và nhận chuông báo thức trước 1 giờ.'
      },
      requester_approved: {
        title: 'Email duyệt task gửi Người Yêu Cầu (PM)',
        subject: '[Duyệt Task] #{booking_id} - Yêu cầu của bạn đã được phê duyệt',
        body: 'Xin chào {requester_name},\n\nYêu cầu công việc kỹ thuật "#{booking_id} - {title}" của bạn đã được Lead vận hành phê duyệt thành công.\n\n• Kỹ sư phụ trách: {tech_name} (SĐT: {tech_phone})\n• Thời gian: {date_range}\n• Địa điểm: {location}\n• Người duyệt: {approver_name}\n\nKỹ sư sẽ chủ động liên hệ và có mặt đúng giờ theo lịch hẹn.'
      },
      requester_rejected: {
        title: 'Email từ chối task gửi Người Yêu Cầu (PM)',
        subject: '[Thông Báo] #{booking_id} - Yêu cầu chưa thể phê duyệt',
        body: 'Xin chào {requester_name},\n\nRất tiếc, yêu cầu "#{booking_id} - {title}" (Dự kiến ngày {date_range}) hiện chưa thể phê duyệt do lý do sau:\n\n👉 Lý do: {reject_reason}\n\nBạn vui lòng điều chỉnh ngày giờ hoặc liên hệ trực tiếp với Lead kỹ thuật để được hỗ trợ sắp xếp task phù hợp.'
      }
    }
  },

  initEmailSettings() {
    try {
      const stored = localStorage.getItem('kcoffee_email_settings_v2');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && typeof parsed === 'object') {
          this.emailSettings = {
            ...this.emailSettings,
            ...parsed,
            templates: {
              ...this.emailSettings.templates,
              ...(parsed.templates || {})
            }
          };
        }
      }
    } catch (e) {
      console.warn('Could not load email settings from storage:', e);
    }
  },

  saveEmailSettings(newSettings) {
    this.emailSettings = {
      ...this.emailSettings,
      ...newSettings
    };
    try {
      localStorage.setItem('kcoffee_email_settings_v2', JSON.stringify(this.emailSettings));
    } catch (e) {
      console.warn('Could not save email settings:', e);
    }
    return { success: true };
  },

  // Generate standard RFC 5545 .ics Calendar File content
  generateIcsContent(booking) {
    if (!booking) return '';
    const bId = booking.booking_id || 'BK-UNKNOWN';
    const tech = this.technicians.find(t => t.tech_id === (booking.tech_id || booking.technician_id));
    const techName = tech ? tech.name : 'Kỹ sư K-Coffee';
    const techEmail = tech?.email || `${(booking.tech_id || 'tech').toLowerCase()}@kcoffee.vn`;
    const sender = this.emailSettings.senderEmail || 'dispatch.kcoffee@gmail.com';

    // Format Start & End Dates to YYYYMMDD
    const startStr = (booking.booking_date || booking.date || '').replace(/-/g, '');
    const endRaw = booking.end_date || booking.booking_date || booking.date;
    const endDateObj = new Date(endRaw);
    endDateObj.setDate(endDateObj.getDate() + 1); // ICS inclusive end date rule
    const y = endDateObj.getFullYear();
    const m = String(endDateObj.getMonth() + 1).padStart(2, '0');
    const d = String(endDateObj.getDate()).padStart(2, '0');
    const endStr = `${y}${m}${d}`;

    const nowUtc = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    const cleanNotes = (booking.notes || 'Task kỹ thuật K-Coffee').replace(/\n/g, '\\n');
    const cleanLocation = (booking.location || 'Tại công trình').replace(/\n/g, ', ');

    return [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//K-Coffee Workspace//Task System//VI',
      'CALSCALE:GREGORIAN',
      'METHOD:REQUEST',
      'BEGIN:VEVENT',
      `UID:${bId}@kcoffee.vn`,
      `DTSTAMP:${nowUtc}`,
      `DTSTART;VALUE=DATE:${startStr}`,
      `DTEND;VALUE=DATE:${endStr}`,
      `SUMMARY:[Task Kỹ Thuật] ${booking.title || 'Task làm việc'} (${bId})`,
      `DESCRIPTION:${cleanNotes}\\nKỹ sư: ${techName} (${tech?.phone || 'Chưa có SĐT'})\\nNgười yêu cầu: ${booking.requester_name || 'PM'}`,
      `LOCATION:${cleanLocation}`,
      'STATUS:CONFIRMED',
      `ORGANIZER;CN=K-Coffee Workspace:mailto:${sender}`,
      `ATTENDEE;ROLE=REQ-PARTICIPANT;PARTSTAT=ACCEPTED;CN=${techName}:mailto:${techEmail}`,
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      'DESCRIPTION:Nhắc lịch task kỹ thuật K-Coffee (Trước 1 giờ)',
      'TRIGGER:-PT60M',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
  },

  // 1-Click Web Intent URL for Google Calendar
  getGoogleCalendarUrl(booking) {
    if (!booking) return '#';
    const tech = this.technicians.find(t => t.tech_id === (booking.tech_id || booking.technician_id));
    const techName = tech ? tech.name : 'Kỹ sư K-Coffee';
    const techEmail = tech?.email || `${(booking.tech_id || 'tech').toLowerCase()}@kcoffee.vn`;

    const startStr = (booking.booking_date || booking.date || '').replace(/-/g, '');
    const endRaw = booking.end_date || booking.booking_date || booking.date;
    const endDateObj = new Date(endRaw);
    endDateObj.setDate(endDateObj.getDate() + 1);
    const y = endDateObj.getFullYear();
    const m = String(endDateObj.getMonth() + 1).padStart(2, '0');
    const d = String(endDateObj.getDate()).padStart(2, '0');
    const endStr = `${y}${m}${d}`;

    const title = `[Task] ${booking.title || 'Task làm việc'} (${booking.booking_id || ''})`;
    const details = `Mã task: ${booking.booking_id || ''}\nKỹ sư: ${techName} (${tech?.phone || ''})\nNgười đặt: ${booking.requester_name || ''}\nGhi chú: ${booking.notes || ''}`;
    const location = booking.location || '';

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: title,
      dates: `${startStr}/${endStr}`,
      details: details,
      location: location,
      add: techEmail
    });

    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }
};

window.BookingData = BookingData;
BookingData.init();
