// ==============================================================================
// EVENTS & GUEST TELE-RSVP MODULE — DATA LAYER
// Hybrid Cloud (Supabase) + Instant LocalStorage Fallback
// Flexible Guest Groups & Custom Columns (No Hardcoded Business Tiers)
// ==============================================================================
const EventsData = {
  STORAGE_KEY: 'kcoffee_events_store_v1',
  cloudAvailable: null, // null = untested, true = cloud tables ready, false = local fallback
  _syncPromise: null,

  guests: [],
  events: [],
  eventGuests: [],
  callLogs: [],

  EVENT_STATUSES: {
    PLANNING: { label: 'Lên kế hoạch', badge: 'bg-slate-100 text-slate-700' },
    INVITING: { label: 'Đang mời khách', badge: 'bg-amber-50 text-amber-800' },
    UPCOMING: { label: 'Sắp diễn ra', badge: 'bg-emerald-50 text-emerald-700' },
    COMPLETED: { label: 'Đã kết thúc', badge: 'bg-sky-50 text-sky-700' },
    CANCELLED: { label: 'Đã hủy', badge: 'bg-rose-50 text-rose-700' }
  },

  RSVP_STATUSES: {
    CHUA_GOI: { label: 'Chưa gọi', badge: 'bg-slate-100 text-slate-600', dot: 'bg-slate-400', queuePriority: 1 },
    HEN_GOI_LAI: { label: 'Hẹn gọi lại', badge: 'bg-amber-50 text-amber-800', dot: 'bg-amber-500', queuePriority: 2 },
    KHONG_NGHE_MAY: { label: 'Không nghe máy', badge: 'bg-orange-50 text-orange-700', dot: 'bg-orange-500', queuePriority: 3 },
    CAN_NHAC: { label: 'Cân nhắc', badge: 'bg-sky-50 text-sky-700', dot: 'bg-sky-500', queuePriority: 4 },
    THAM_GIA: { label: 'Tham gia', badge: 'bg-emerald-50 text-emerald-700', dot: 'bg-emerald-500', queuePriority: 5 },
    TU_CHOI: { label: 'Từ chối', badge: 'bg-rose-50 text-rose-700', dot: 'bg-rose-500', queuePriority: 6 }
  },

  SENTIMENTS: {
    positive: { label: 'Tích cực / Hào hứng', badge: 'bg-emerald-50 text-emerald-700' },
    neutral: { label: 'Bình thường', badge: 'bg-slate-100 text-slate-700' },
    negative: { label: 'Chưa hài lòng', badge: 'bg-rose-50 text-rose-700' }
  },

  init() {
    this.loadLocal();
    this.syncWithSupabase();
  },

  normalizeCustomFields(raw) {
    if (Array.isArray(raw)) {
      return raw
        .map(item => ({
          key: String(item?.key || '').trim(),
          value: String(item?.value ?? '').trim()
        }))
        .filter(item => item.key !== '');
    }
    if (raw && typeof raw === 'object') {
      return Object.entries(raw)
        .map(([k, v]) => ({ key: String(k || '').trim(), value: String(v ?? '').trim() }))
        .filter(item => item.key !== '');
    }
    return [];
  },

  _normalizeGuestRow(g) {
    return {
      ...g,
      tier: String(g?.tier || '').trim(),
      custom_fields: this.normalizeCustomFields(g?.custom_fields)
    };
  },

  DEMO_DISMISSED_KEY: 'kcoffee_events_demo_dismissed_v1',

  loadLocal() {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.guests)) this.guests = parsed.guests.map(g => this._normalizeGuestRow(g));
        if (Array.isArray(parsed.events)) this.events = parsed.events;
        if (Array.isArray(parsed.eventGuests)) this.eventGuests = parsed.eventGuests;
        if (Array.isArray(parsed.callLogs)) this.callLogs = parsed.callLogs;
      }
      if (!this.events.length && !this.guests.length && !localStorage.getItem(this.DEMO_DISMISSED_KEY)) {
        this.seedDemoData(true);
      }
      this._backfillDemoSalutations();
    } catch (err) {
      console.warn('EventsData.loadLocal warning:', err);
    }
  },

  _backfillDemoSalutations() {
    const map = {
      'GST-DEMO-01': 'Ông', 'GST-DEMO-02': 'Bà', 'GST-DEMO-03': 'Ông', 'GST-DEMO-04': 'Bà',
      'GST-DEMO-05': 'Ông', 'GST-DEMO-06': 'Bà', 'GST-DEMO-07': 'Ông', 'GST-DEMO-08': 'Ông',
      'GST-DEMO-09': 'Bà', 'GST-DEMO-10': 'Ông', 'GST-DEMO-11': 'Ông', 'GST-DEMO-12': 'Bà',
      'GST-DEMO-13': 'Ông', 'GST-DEMO-14': 'Bà'
    };
    let changed = false;
    this.guests.forEach(g => {
      const defSal = map[g.guest_id];
      if (!defSal) return;
      if (!this.getGuestSalutation(g)) {
        g.custom_fields = [{ key: 'Danh xưng', value: defSal }, ...this.normalizeCustomFields(g.custom_fields)];
        changed = true;
      }
    });
    if (changed) this.saveLocal();
  },

  hasDemoData() {
    return this.events.some(e => String(e.event_id).startsWith('EVT-DEMO-')) ||
      this.guests.some(g => String(g.guest_id).startsWith('GST-DEMO-'));
  },

  async clearDemoData() {
    this.events = this.events.filter(e => !String(e.event_id).startsWith('EVT-DEMO-'));
    this.guests = this.guests.filter(g => !String(g.guest_id).startsWith('GST-DEMO-'));
    this.eventGuests = this.eventGuests.filter(eg => !String(eg.id).startsWith('EGT-DEMO-'));
    this.callLogs = this.callLogs.filter(cl => !String(cl.log_id).startsWith('CLG-DEMO-'));
    try { localStorage.setItem(this.DEMO_DISMISSED_KEY, '1'); } catch (_) {}
    this.saveLocal();

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client && this.cloudAvailable === true) {
      await Promise.all([
        client.from('events').delete().like('event_id', 'EVT-DEMO-%'),
        client.from('guests').delete().like('guest_id', 'GST-DEMO-%')
      ]);
    }
  },

  seedDemoData(saveFlag = true) {
    try { localStorage.removeItem(this.DEMO_DISMISSED_KEY); } catch (_) {}
    const dayOffset = (deltaDays) => {
      const d = new Date();
      d.setDate(d.getDate() + deltaDays);
      return d.toISOString().slice(0, 10);
    };
    const hoursOffsetIso = (deltaHours) => {
      const d = new Date();
      d.setHours(d.getHours() + deltaHours);
      return d.toISOString();
    };

    const demoGuests = [
      { guest_id: 'GST-DEMO-01', full_name: 'Nguyễn Minh Quân', phone: '0903812456', email: 'quan.nm@bachhoaxanh.vn', company: 'Chuỗi Bán Lẻ Phương Nam', job_title: 'Giám đốc Thu mua', tier: 'Đối tác chiến lược', custom_fields: [{ key: 'Danh xưng', value: 'Ông' }, { key: 'Người phụ trách', value: 'Anh Hùng' }, { key: 'Khu vực', value: 'TP.HCM' }], static_notes: 'Thích cà phê phin ít đường' },
      { guest_id: 'GST-DEMO-02', full_name: 'Trần Thu Thảo', phone: '0918445721', email: 'thao.tran@aeon.com.vn', company: 'Hệ thống Siêu thị Mekong', job_title: 'Trưởng ngành Hàng tiêu dùng', tier: 'Đối tác chiến lược', custom_fields: [{ key: 'Danh xưng', value: 'Bà' }, { key: 'Người phụ trách', value: 'Chị Lan' }, { key: 'Khu vực', value: 'TP.HCM' }], static_notes: 'Ăn chay trường' },
      { guest_id: 'GST-DEMO-03', full_name: 'Lê Hoàng Nam', phone: '0989112233', email: 'nam.lh@nppnambo.vn', company: 'NPP Nam Bộ Logistics', job_title: 'Tổng Giám đốc', tier: 'Nhà phân phối', custom_fields: [{ key: 'Danh xưng', value: 'Ông' }, { key: 'Người phụ trách', value: 'Anh Hùng' }, { key: 'Khu vực', value: 'Bình Dương' }], static_notes: 'Thường đi cùng thư ký' },
      { guest_id: 'GST-DEMO-04', full_name: 'Phạm Thị Ngọc Hân', phone: '0909778866', email: 'han.pham@kantar.vn', company: 'Tạp chí Kinh tế Tiêu dùng', job_title: 'Phóng viên Kinh tế', tier: 'Truyền thông', custom_fields: [{ key: 'Danh xưng', value: 'Bà' }, { key: 'Người phụ trách', value: 'Phòng Marketing' }, { key: 'Khu vực', value: 'TP.HCM' }], static_notes: 'Cần gửi thông cáo báo chí bản cứng' },
      { guest_id: 'GST-DEMO-05', full_name: 'Võ Quốc Khánh', phone: '0933554411', email: 'khanh.vo@hoangmai.vn', company: 'Công ty TNHH Hoàng Mai', job_title: 'Phó Giám đốc', tier: 'Nhà phân phối', custom_fields: [{ key: 'Danh xưng', value: 'Ông' }, { key: 'Người phụ trách', value: 'Anh Tuấn' }, { key: 'Khu vực', value: 'Cần Thơ' }], static_notes: '' },
      { guest_id: 'GST-DEMO-06', full_name: 'Đặng Bảo Châu', phone: '0977332211', email: 'chau.db@fnbgroup.vn', company: 'F&B Saigon Hospitality', job_title: 'Founder', tier: 'Khách hàng B2B', custom_fields: [{ key: 'Danh xưng', value: 'Bà' }, { key: 'Người phụ trách', value: 'Chị Lan' }, { key: 'Khu vực', value: 'TP.HCM' }], static_notes: 'Quan tâm dòng sản phẩm đặc sản Sơn La' },
      { guest_id: 'GST-DEMO-07', full_name: 'Huỳnh Tấn Phát', phone: '0908223344', email: '', company: 'NPP Miền Đông', job_title: 'Giám đốc Vùng', tier: 'Nhà phân phối', custom_fields: [{ key: 'Danh xưng', value: 'Ông' }, { key: 'Người phụ trách', value: 'Anh Tuấn' }, { key: 'Khu vực', value: 'Đồng Nai' }], static_notes: '' },
      { guest_id: 'GST-DEMO-08', full_name: 'Bùi Thanh Tùng', phone: '0913667788', email: 'tung.bui@vneconomy.vn', company: 'Báo Đầu Tư & Thương Mại', job_title: 'Biên tập viên', tier: 'Truyền thông', custom_fields: [{ key: 'Danh xưng', value: 'Ông' }, { key: 'Người phụ trách', value: 'Phòng Marketing' }], static_notes: '' },
      { guest_id: 'GST-DEMO-09', full_name: 'Ngô Phương Linh', phone: '0945990011', email: 'linh.ngo@pacificfoods.vn', company: 'Pacific Foods Vietnam', job_title: 'Commercial Director', tier: 'Đối tác chiến lược', custom_fields: [{ key: 'Danh xưng', value: 'Bà' }, { key: 'Người phụ trách', value: 'Ban Giám Đốc' }, { key: 'Khu vực', value: 'Hà Nội' }], static_notes: 'Bay từ Hà Nội vào, cần hỗ trợ đón sân bay' },
      { guest_id: 'GST-DEMO-10', full_name: 'Trương Văn Đạt', phone: '0938119922', email: '', company: 'Đại lý Minh Đạt', job_title: 'Chủ doanh nghiệp', tier: 'Khách hàng B2B', custom_fields: [{ key: 'Danh xưng', value: 'Ông' }, { key: 'Khu vực', value: 'Long An' }], static_notes: '' },
      { guest_id: 'GST-DEMO-11', full_name: 'Lý Gia Bảo', phone: '0902445599', email: 'bao.ly@vinacafe.example', company: 'Công ty Bao Bì Xanh', job_title: 'Giám đốc Kinh doanh', tier: 'Nhà cung cấp', custom_fields: [{ key: 'Danh xưng', value: 'Ông' }, { key: 'Người phụ trách', value: 'Phòng Thu Mua' }], static_notes: '' },
      { guest_id: 'GST-DEMO-12', full_name: 'Đỗ Mỹ Duyên', phone: '0983446688', email: '', company: 'Chuỗi Café Sáng Tạo', job_title: 'Quản lý Vận hành', tier: 'Khách hàng B2B', custom_fields: [{ key: 'Danh xưng', value: 'Bà' }, { key: 'Khu vực', value: 'Đà Nẵng' }], static_notes: '' },
      { guest_id: 'GST-DEMO-13', full_name: 'Phan Anh Tú', phone: '0919008877', email: '', company: 'Khách mời Ban Giám Đốc', job_title: 'Cố vấn Chiến lược', tier: '', custom_fields: [{ key: 'Danh xưng', value: 'Ông' }, { key: 'Người phụ trách', value: 'Sếp tổng' }], static_notes: 'Bạn thân của Sếp, ưu tiên xếp bàn đầu' },
      { guest_id: 'GST-DEMO-14', full_name: 'Vũ Thị Mai Anh', phone: '0966551100', email: 'maianh@centralretail.example', company: 'Central Modern Trade', job_title: 'Category Manager', tier: 'Đối tác chiến lược', custom_fields: [{ key: 'Danh xưng', value: 'Bà' }, { key: 'Người phụ trách', value: 'Chị Lan' }], static_notes: '' }
    ].map(g => ({ ...g, created_by: 'demo@kcoffee.vn', created_at: hoursOffsetIso(-72), updated_at: hoursOffsetIso(-2) }));

    const demoEvents = [
      {
        event_id: 'EVT-DEMO-01',
        title: 'Hội nghị Khách hàng & Đối tác Chiến lược Q4/2026',
        event_date: dayOffset(6),
        start_time: '08:30',
        end_time: '12:00',
        location: 'Sảnh Ruby - GEM Center, 08 Nguyễn Bỉnh Khiêm, Q.1, TP.HCM',
        target_capacity: 30,
        status: 'INVITING',
        invite_script: 'Kính gửi {ten_khach} ({cong_ty}),\nBan Giám Đốc Phúc Sinh Consumer trân trọng kính mời Anh/Chị tham dự Hội nghị Khách hàng & Đối tác Chiến lược Q4/2026.\n• Thời gian: 08:30 – 12:00\n• Địa điểm: GEM Center, Q.1\nRất hân hạnh được đón tiếp!',
        description: 'Gặp gỡ đối tác chiến lược cuối năm, giới thiệu dòng sản phẩm K Coffee 2027 và lấy ý kiến đóng góp.',
        created_by: 'demo@kcoffee.vn',
        created_at: hoursOffsetIso(-48),
        updated_at: hoursOffsetIso(-1)
      },
      {
        event_id: 'EVT-DEMO-02',
        title: 'Lễ Ra Mắt Dòng Cà Phê Đặc Sản Blue Sơn La',
        event_date: dayOffset(19),
        start_time: '14:00',
        end_time: '17:00',
        location: 'Showroom K Coffee Flagship, Quận 3, TP.HCM',
        target_capacity: 25,
        status: 'UPCOMING',
        invite_script: '',
        description: 'Trải nghiệm cupping cà phê Sơn La cùng báo chí và khách hàng F&B.',
        created_by: 'demo@kcoffee.vn',
        created_at: hoursOffsetIso(-96),
        updated_at: hoursOffsetIso(-12)
      },
      {
        event_id: 'EVT-DEMO-03',
        title: 'Tiệc Tri Ân Nhà Phân Phối Khu Vực Phía Nam',
        event_date: dayOffset(-15),
        start_time: '18:00',
        end_time: '21:00',
        location: 'Trung tâm Hội nghị White Palace, Phú Nhuận',
        target_capacity: 40,
        status: 'COMPLETED',
        invite_script: '',
        description: 'Tổng kết doanh số quý 3 và vinh danh nhà phân phối xuất sắc.',
        created_by: 'demo@kcoffee.vn',
        created_at: hoursOffsetIso(-500),
        updated_at: hoursOffsetIso(-360)
      }
    ];

    const demoEventGuests = [
      // EVT-DEMO-01 (14 guests spanning all 6 statuses + companions + notes)
      { id: 'EGT-DEMO-01', event_id: 'EVT-DEMO-01', guest_id: 'GST-DEMO-01', rsvp_status: 'THAM_GIA', companion_count: 1, sentiment: 'positive', decline_reason: '', special_tags: ['Cần bãi đỗ ô tô', 'Quan tâm hợp đồng 2027'], feedback_summary: 'Chắc chắn tham dự cùng Trưởng phòng mua hàng, muốn trao đổi thêm về chiết khấu quý 1.', callback_at: null, call_attempts: 1, assigned_caller_email: 'sale1@kcoffee.vn', last_called_at: hoursOffsetIso(-5) },
      { id: 'EGT-DEMO-02', event_id: 'EVT-DEMO-01', guest_id: 'GST-DEMO-02', rsvp_status: 'THAM_GIA', companion_count: 0, sentiment: 'positive', decline_reason: '', special_tags: ['Suất ăn chay', 'Đón tại sảnh'], feedback_summary: 'Rất hào hứng phần giới thiệu sản phẩm mới, nhờ BTC chuẩn bị giúp phần tiệc trà chay.', callback_at: null, call_attempts: 1, assigned_caller_email: 'sale1@kcoffee.vn', last_called_at: hoursOffsetIso(-4) },
      { id: 'EGT-DEMO-03', event_id: 'EVT-DEMO-01', guest_id: 'GST-DEMO-03', rsvp_status: 'THAM_GIA', companion_count: 2, sentiment: 'positive', decline_reason: '', special_tags: ['Đi cùng trợ lý', 'Ngồi khu vực đầu'], feedback_summary: 'Đi 3 người gồm TGĐ và 2 quản lý kinh doanh miền Nam.', callback_at: null, call_attempts: 2, assigned_caller_email: 'sale1@kcoffee.vn', last_called_at: hoursOffsetIso(-3) },
      { id: 'EGT-DEMO-04', event_id: 'EVT-DEMO-01', guest_id: 'GST-DEMO-09', rsvp_status: 'THAM_GIA', companion_count: 1, sentiment: 'positive', decline_reason: '', special_tags: ['Đón sân bay', 'Khách từ Hà Nội'], feedback_summary: 'Bay chuyến sáng 06:30 vào TP.HCM, cần xe công ty đón tại Tân Sơn Nhất.', callback_at: null, call_attempts: 1, assigned_caller_email: 'sale1@kcoffee.vn', last_called_at: hoursOffsetIso(-6) },
      { id: 'EGT-DEMO-05', event_id: 'EVT-DEMO-01', guest_id: 'GST-DEMO-13', rsvp_status: 'THAM_GIA', companion_count: 0, sentiment: 'positive', decline_reason: '', special_tags: ['Bàn danh dự Sếp tổng'], feedback_summary: 'Đã xác nhận trực tiếp với Sếp, sẽ tới sớm 15 phút để trao đổi riêng.', callback_at: null, call_attempts: 1, assigned_caller_email: 'sale1@kcoffee.vn', last_called_at: hoursOffsetIso(-2) },
      { id: 'EGT-DEMO-06', event_id: 'EVT-DEMO-01', guest_id: 'GST-DEMO-04', rsvp_status: 'CAN_NHAC', companion_count: 0, sentiment: 'neutral', decline_reason: '', special_tags: ['Gửi tài liệu trước'], feedback_summary: 'Đang kiểm tra lại lịch tòa soạn sáng thứ 5, nhờ gửi trước agenda chi tiết qua Zalo.', callback_at: hoursOffsetIso(4), call_attempts: 1, assigned_caller_email: 'sale1@kcoffee.vn', last_called_at: hoursOffsetIso(-3) },
      { id: 'EGT-DEMO-07', event_id: 'EVT-DEMO-01', guest_id: 'GST-DEMO-14', rsvp_status: 'CAN_NHAC', companion_count: 0, sentiment: 'neutral', decline_reason: '', special_tags: [], feedback_summary: 'Chờ sếp duyệt công tác phí, sẽ báo lại vào chiều mai.', callback_at: hoursOffsetIso(24), call_attempts: 1, assigned_caller_email: 'sale1@kcoffee.vn', last_called_at: hoursOffsetIso(-8) },
      { id: 'EGT-DEMO-08', event_id: 'EVT-DEMO-01', guest_id: 'GST-DEMO-06', rsvp_status: 'HEN_GOI_LAI', companion_count: 0, sentiment: 'positive', decline_reason: '', special_tags: ['Quan tâm sản phẩm Sơn La'], feedback_summary: 'Đang họp với đối tác nên hẹn gọi lại sau 2 tiếng để chốt số người đi.', callback_at: hoursOffsetIso(-1), call_attempts: 1, assigned_caller_email: 'sale1@kcoffee.vn', last_called_at: hoursOffsetIso(-3) },
      { id: 'EGT-DEMO-09', event_id: 'EVT-DEMO-01', guest_id: 'GST-DEMO-11', rsvp_status: 'HEN_GOI_LAI', companion_count: 0, sentiment: 'neutral', decline_reason: '', special_tags: [], feedback_summary: 'Hẹn chiều nay 15:00 gọi lại.', callback_at: hoursOffsetIso(5), call_attempts: 1, assigned_caller_email: 'sale1@kcoffee.vn', last_called_at: hoursOffsetIso(-4) },
      { id: 'EGT-DEMO-10', event_id: 'EVT-DEMO-01', guest_id: 'GST-DEMO-05', rsvp_status: 'KHONG_NGHE_MAY', companion_count: 0, sentiment: 'neutral', decline_reason: '', special_tags: [], feedback_summary: 'Đã gọi 2 lần lúc 09:00 và 14:00 không bắt máy, đã nhắn tin mời qua Zalo.', callback_at: hoursOffsetIso(3), call_attempts: 2, assigned_caller_email: 'sale1@kcoffee.vn', last_called_at: hoursOffsetIso(-2) },
      { id: 'EGT-DEMO-11', event_id: 'EVT-DEMO-01', guest_id: 'GST-DEMO-10', rsvp_status: 'KHONG_NGHE_MAY', companion_count: 0, sentiment: 'neutral', decline_reason: '', special_tags: [], feedback_summary: 'Thuê bao bận.', callback_at: hoursOffsetIso(6), call_attempts: 1, assigned_caller_email: 'sale1@kcoffee.vn', last_called_at: hoursOffsetIso(-5) },
      { id: 'EGT-DEMO-12', event_id: 'EVT-DEMO-01', guest_id: 'GST-DEMO-07', rsvp_status: 'TU_CHOI', companion_count: 0, sentiment: 'neutral', decline_reason: 'Đi công tác tỉnh', special_tags: [], feedback_summary: 'Trùng lịch công tác miền Trung nguyên tuần sau, gửi lời chúc hội nghị thành công và hẹn gặp sau.', callback_at: null, call_attempts: 1, assigned_caller_email: 'sale1@kcoffee.vn', last_called_at: hoursOffsetIso(-7) },
      { id: 'EGT-DEMO-13', event_id: 'EVT-DEMO-01', guest_id: 'GST-DEMO-12', rsvp_status: 'TU_CHOI', companion_count: 0, sentiment: 'negative', decline_reason: 'Khung giờ buổi sáng khó sắp xếp', special_tags: ['Góp ý giờ tổ chức'], feedback_summary: 'Góp ý lần sau nên tổ chức vào chiều hoặc cuối tuần để các chủ quán F&B dễ sắp xếp tham gia.', callback_at: null, call_attempts: 1, assigned_caller_email: 'sale1@kcoffee.vn', last_called_at: hoursOffsetIso(-6) },
      { id: 'EGT-DEMO-14', event_id: 'EVT-DEMO-01', guest_id: 'GST-DEMO-08', rsvp_status: 'CHUA_GOI', companion_count: 0, sentiment: 'neutral', decline_reason: '', special_tags: [], feedback_summary: '', callback_at: null, call_attempts: 0, assigned_caller_email: '', last_called_at: null },

      // EVT-DEMO-02
      { id: 'EGT-DEMO-15', event_id: 'EVT-DEMO-02', guest_id: 'GST-DEMO-04', rsvp_status: 'THAM_GIA', companion_count: 1, sentiment: 'positive', decline_reason: '', special_tags: ['Mang máy quay'], feedback_summary: 'Sẽ đưa thêm 1 quay phim tới lấy tin buổi cupping.', callback_at: null, call_attempts: 1, assigned_caller_email: 'sale1@kcoffee.vn', last_called_at: hoursOffsetIso(-20) },
      { id: 'EGT-DEMO-16', event_id: 'EVT-DEMO-02', guest_id: 'GST-DEMO-06', rsvp_status: 'THAM_GIA', companion_count: 0, sentiment: 'positive', decline_reason: '', special_tags: ['Quan tâm mẫu thử'], feedback_summary: 'Rất muốn thử hạt Blue Sơn La để đưa vào menu chuỗi quán.', callback_at: null, call_attempts: 1, assigned_caller_email: 'sale1@kcoffee.vn', last_called_at: hoursOffsetIso(-18) },
      { id: 'EGT-DEMO-17', event_id: 'EVT-DEMO-02', guest_id: 'GST-DEMO-08', rsvp_status: 'CHUA_GOI', companion_count: 0, sentiment: 'neutral', decline_reason: '', special_tags: [], feedback_summary: '', callback_at: null, call_attempts: 0, assigned_caller_email: '', last_called_at: null },
      { id: 'EGT-DEMO-18', event_id: 'EVT-DEMO-02', guest_id: 'GST-DEMO-12', rsvp_status: 'CHUA_GOI', companion_count: 0, sentiment: 'neutral', decline_reason: '', special_tags: [], feedback_summary: '', callback_at: null, call_attempts: 0, assigned_caller_email: '', last_called_at: null },

      // EVT-DEMO-03 (Completed historical event)
      { id: 'EGT-DEMO-19', event_id: 'EVT-DEMO-03', guest_id: 'GST-DEMO-03', rsvp_status: 'THAM_GIA', companion_count: 2, sentiment: 'positive', decline_reason: '', special_tags: ['Nhận kỷ niệm chương'], feedback_summary: 'Đánh giá cao khâu tổ chức chuyên nghiệp.', callback_at: null, call_attempts: 1, assigned_caller_email: 'sale1@kcoffee.vn', last_called_at: hoursOffsetIso(-380) },
      { id: 'EGT-DEMO-20', event_id: 'EVT-DEMO-03', guest_id: 'GST-DEMO-05', rsvp_status: 'THAM_GIA', companion_count: 1, sentiment: 'positive', decline_reason: '', special_tags: [], feedback_summary: 'Rất hài lòng buổi tiệc tri ân.', callback_at: null, call_attempts: 1, assigned_caller_email: 'sale1@kcoffee.vn', last_called_at: hoursOffsetIso(-370) }
    ];

    const demoLogs = [
      { log_id: 'CLG-DEMO-01', event_guest_id: 'EGT-DEMO-01', event_id: 'EVT-DEMO-01', caller_email: 'sale1@kcoffee.vn', caller_name: 'Minh Anh', outcome: 'THAM_GIA', note: 'Đi cùng +1 người • Xác nhận tham dự', called_at: hoursOffsetIso(-5) },
      { log_id: 'CLG-DEMO-02', event_guest_id: 'EGT-DEMO-10', event_id: 'EVT-DEMO-01', caller_email: 'sale1@kcoffee.vn', caller_name: 'Minh Anh', outcome: 'KHONG_NGHE_MAY', note: 'Gọi lần 2 không bắt máy, đã gửi tin mời Zalo', called_at: hoursOffsetIso(-2) },
      { log_id: 'CLG-DEMO-03', event_guest_id: 'EGT-DEMO-13', event_id: 'EVT-DEMO-01', caller_email: 'sale1@kcoffee.vn', caller_name: 'Minh Anh', outcome: 'TU_CHOI', note: 'Lý do: Khung giờ buổi sáng khó sắp xếp', called_at: hoursOffsetIso(-6) }
    ];

    this.guests = [...demoGuests, ...this.guests.filter(g => !String(g.guest_id).startsWith('GST-DEMO-'))];
    this.events = [...demoEvents, ...this.events.filter(e => !String(e.event_id).startsWith('EVT-DEMO-'))];
    this.eventGuests = [...demoEventGuests, ...this.eventGuests.filter(eg => !String(eg.id).startsWith('EGT-DEMO-'))];
    this.callLogs = [...demoLogs, ...this.callLogs.filter(cl => !String(cl.log_id).startsWith('CLG-DEMO-'))];

    if (saveFlag) this.saveLocal();
  },

  saveLocal() {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify({
        guests: this.guests,
        events: this.events,
        eventGuests: this.eventGuests,
        callLogs: this.callLogs
      }));
    } catch (err) {
      console.warn('EventsData.saveLocal warning:', err);
    }
  },

  _isMissingRelationError(error) {
    if (!error) return false;
    const msg = String(error.message || '').toLowerCase();
    const code = String(error.code || '');
    return code === '42P01' || code === 'PGRST205' || msg.includes('does not exist') || msg.includes('schema cache') || error.status === 404;
  },

  async syncWithSupabase() {
    if (this._syncPromise) return this._syncPromise;
    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (!client) return;

    this._syncPromise = (async () => {
      try {
        const [gRes, eRes, egRes, clRes] = await Promise.all([
          client.from('guests').select('*').order('created_at', { ascending: false }),
          client.from('events').select('*').order('event_date', { ascending: false }),
          client.from('event_guests').select('*').order('created_at', { ascending: true }),
          client.from('guest_call_logs').select('*').order('called_at', { ascending: false }).limit(500)
        ]);

        const firstErr = gRes.error || eRes.error || egRes.error || clRes.error;
        if (firstErr) {
          if (this._isMissingRelationError(firstErr)) {
            this.cloudAvailable = false;
            return;
          }
          console.warn('EventsData cloud sync warning:', firstErr);
          return;
        }

        this.cloudAvailable = true;
        if (Array.isArray(gRes.data)) {
          this.guests = gRes.data.map(g => this._normalizeGuestRow(g));
          this._backfillDemoSalutations();
        }
        if (Array.isArray(eRes.data)) this.events = eRes.data;
        if (Array.isArray(egRes.data)) {
          this.eventGuests = egRes.data.map(row => ({
            ...row,
            special_tags: Array.isArray(row.special_tags) ? row.special_tags : []
          }));
        }
        if (Array.isArray(clRes.data)) this.callLogs = clRes.data;

        this.saveLocal();
        if (window.EventsUI && String(window.BookingUI?.activeTab || '').startsWith('event-')) {
          window.EventsUI.render(window.BookingUI.activeTab);
        }
      } catch (err) {
        console.warn('EventsData.syncWithSupabase error:', err);
      } finally {
        this._syncPromise = null;
      }
    })();

    return this._syncPromise;
  },

  _actorInfo() {
    const u = window.BookingData?.currentUser;
    return {
      email: (u?.email || '').trim().toLowerCase(),
      name: (window.BookingData?.cleanUserName ? window.BookingData.cleanUserName(u?.full_name) : u?.full_name) || u?.email || 'Nhân viên'
    };
  },

  _genId(prefix) {
    return `${prefix}-${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).slice(2, 5).toUpperCase()}`;
  },

  // ---------------------------------------------------------------------------
  // DYNAMIC GROUP & CUSTOM COLUMN HELPERS
  // ---------------------------------------------------------------------------
  getGuestGroupLabel(guest) {
    return String(guest?.tier || '').trim();
  },

  getExistingGuestGroups() {
    const map = new Map();
    this.guests.forEach(g => {
      const grp = String(g.tier || '').trim();
      if (!grp) return;
      map.set(grp, (map.get(grp) || 0) + 1);
    });
    return Array.from(map.entries())
      .map(([group, count]) => ({ group, count }))
      .sort((a, b) => b.count - a.count || a.group.localeCompare(b.group, 'vi'));
  },

  getExistingCustomFieldKeys() {
    const map = new Map();
    this.guests.forEach(g => {
      this.normalizeCustomFields(g.custom_fields).forEach(cf => {
        if (!cf.key) return;
        map.set(cf.key, (map.get(cf.key) || 0) + 1);
      });
    });
    return Array.from(map.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'vi'))
      .map(([key]) => key);
  },

  getEventUsedDeclineReasons(eventId) {
    const set = new Set();
    this.eventGuests
      .filter(eg => eg.event_id === eventId && eg.rsvp_status === 'TU_CHOI')
      .forEach(eg => {
        const r = String(eg.decline_reason || '').trim();
        if (r) set.add(r);
      });
    return Array.from(set);
  },

  getEventUsedTags(eventId) {
    const set = new Set();
    this.eventGuests
      .filter(eg => eg.event_id === eventId)
      .forEach(eg => {
        (eg.special_tags || []).forEach(tg => {
          const clean = String(tg || '').trim();
          if (clean) set.add(clean);
        });
      });
    return Array.from(set);
  },

  // ---------------------------------------------------------------------------
  // MASTER GUEST DIRECTORY CRUD & FLEXIBLE IMPORT
  // ---------------------------------------------------------------------------
  async saveGuest(payload, editGuestId = null) {
    const actor = this._actorInfo();
    const nowIso = new Date().toISOString();
    const cleanPhone = String(payload.phone || '').trim();
    const cleanName = String(payload.full_name || '').trim();
    if (!cleanName) return { success: false, error: 'Vui lòng nhập họ tên khách mời.' };

    const cleanGroup = String(payload.tier ?? payload.guest_group ?? '').trim();
    const customFields = this.normalizeCustomFields(payload.custom_fields);

    let guestRecord;
    if (editGuestId) {
      const idx = this.guests.findIndex(g => g.guest_id === editGuestId);
      if (idx === -1) return { success: false, error: 'Không tìm thấy khách mời.' };
      guestRecord = {
        ...this.guests[idx],
        full_name: cleanName,
        phone: cleanPhone,
        email: String(payload.email || '').trim(),
        company: String(payload.company || '').trim(),
        job_title: String(payload.job_title || '').trim(),
        tier: cleanGroup,
        custom_fields: customFields,
        static_notes: String(payload.static_notes || '').trim(),
        updated_at: nowIso
      };
      this.guests[idx] = guestRecord;
    } else {
      guestRecord = {
        guest_id: this._genId('GST'),
        full_name: cleanName,
        phone: cleanPhone,
        email: String(payload.email || '').trim(),
        company: String(payload.company || '').trim(),
        job_title: String(payload.job_title || '').trim(),
        tier: cleanGroup,
        custom_fields: customFields,
        static_notes: String(payload.static_notes || '').trim(),
        created_by: actor.email,
        created_at: nowIso,
        updated_at: nowIso
      };
      this.guests.unshift(guestRecord);
    }

    this.saveLocal();
    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client && this.cloudAvailable !== false) {
      const { error } = editGuestId
        ? await client.from('guests').update(guestRecord).eq('guest_id', editGuestId)
        : await client.from('guests').insert(guestRecord);
      if (error && this._isMissingRelationError(error)) this.cloudAvailable = false;
      else if (!error) this.cloudAvailable = true;
    }

    return { success: true, guest: guestRecord };
  },

  async deleteGuest(guestId) {
    this.guests = this.guests.filter(g => g.guest_id !== guestId);
    const removedEgIds = new Set(this.eventGuests.filter(eg => eg.guest_id === guestId).map(eg => eg.id));
    this.eventGuests = this.eventGuests.filter(eg => eg.guest_id !== guestId);
    this.callLogs = this.callLogs.filter(cl => !removedEgIds.has(cl.event_guest_id));
    this.saveLocal();

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client && this.cloudAvailable === true) {
      await client.from('guests').delete().eq('guest_id', guestId);
    }
    return { success: true };
  },

  /**
   * Parse raw Excel (tab-separated) or CSV text into raw table + suggested column mappings
   */
  parseRawImportTable(rawText) {
    const lines = String(rawText || '').split(/\r?\n/).map(l => l.trimEnd()).filter(l => l.trim() !== '');
    if (!lines.length) return { headers: [], rows: [], mappings: [] };

    const firstLine = lines[0];
    const sep = firstLine.includes('\t') ? '\t' : (firstLine.includes(';') && !firstLine.includes(',') ? ';' : ',');

    const splitRow = (line) => {
      if (sep === '\t') return line.split('\t').map(c => c.trim());
      const out = [];
      let cur = '';
      let inQuotes = false;
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === '"') {
          if (inQuotes && line[i + 1] === '"') { cur += '"'; i++; }
          else inQuotes = !inQuotes;
        } else if (ch === sep && !inQuotes) {
          out.push(cur.trim());
          cur = '';
        } else {
          cur += ch;
        }
      }
      out.push(cur.trim());
      return out;
    };

    const rawMatrix = lines.map(splitRow);
    const colCount = Math.max(...rawMatrix.map(r => r.length), 1);

    const normalizeHeader = (h) => String(h || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').trim();

    // Detect if row 0 is a header row
    const firstRowNorm = rawMatrix[0].map(normalizeHeader);
    const headerKeywords = ['ten', 'name', 'sdt', 'phone', 'dien thoai', 'cong ty', 'don vi', 'chuc vu', 'email', 'nhom', 'phan loai', 'ghi chu', 'stt'];
    const looksLikeHeader = firstRowNorm.some(cell => headerKeywords.some(kw => cell.includes(kw)));

    const headers = [];
    for (let c = 0; c < colCount; c++) {
      const h = looksLikeHeader ? (rawMatrix[0][c] || `Cột ${c + 1}`) : `Cột ${c + 1}`;
      headers.push(h);
    }
    const dataRows = looksLikeHeader ? rawMatrix.slice(1) : rawMatrix;

    const guessTarget = (headerText, colIdx) => {
      if (!looksLikeHeader) {
        const defaultOrder = ['full_name', 'phone', 'company', 'job_title', 'tier', 'static_notes', 'email'];
        return defaultOrder[colIdx] || 'custom';
      }
      const n = normalizeHeader(headerText);
      if (!n || n === 'stt' || n === 'no' || n === '#') return 'skip';
      if (n.includes('danh xung') || n.includes('xung ho') || n.includes('ong/ba') || n.includes('ong ba')) return 'salutation';
      if (n.includes('ho ten') || n.includes('ten khach') || n === 'ten' || n.includes('full name') || n === 'name') return 'full_name';
      if (n.includes('sdt') || n.includes('dien thoai') || n.includes('phone') || n.includes('mobile') || n.includes('zalo')) return 'phone';
      if (n.includes('cong ty') || n.includes('don vi') || n.includes('to chuc') || n.includes('company') || n.includes('org')) return 'company';
      if (n.includes('chuc vu') || n.includes('vi tri') || n.includes('title') || n.includes('role')) return 'job_title';
      if (n.includes('nhom') || n.includes('phan loai') || n.includes('loai khach') || n.includes('hang') || n.includes('group') || n.includes('tier')) return 'tier';
      if (n.includes('email') || n.includes('mail')) return 'email';
      if (n.includes('ghi chu') || n.includes('note') || n.includes('luu y')) return 'static_notes';
      return 'custom';
    };

    const mappings = headers.map((h, idx) => ({
      colIndex: idx,
      sourceHeader: h,
      target: guessTarget(h, idx), // 'full_name' | 'phone' | 'company' | 'job_title' | 'tier' | 'email' | 'static_notes' | 'custom' | 'skip'
      customKey: h
    }));

    return { headers, rows: dataRows, mappings, hasHeaderRow: looksLikeHeader };
  },

  async bulkImportMappedGuests(rows, mappings, attachEventId = null) {
    if (!Array.isArray(rows) || !rows.length) {
      return { success: false, error: 'Không có dòng dữ liệu hợp lệ để nhập.' };
    }
    const nameCol = mappings.find(m => m.target === 'full_name');
    if (!nameCol) {
      return { success: false, error: 'Vui lòng chọn ít nhất 1 cột làm "Họ tên".' };
    }

    const actor = this._actorInfo();
    const nowIso = new Date().toISOString();
    const existingPhoneMap = new Map();
    this.guests.forEach(g => {
      const norm = String(g.phone || '').replace(/\s+/g, '');
      if (norm) existingPhoneMap.set(norm, g);
    });

    const newGuests = [];
    const updatedGuests = [];
    const idsToAttach = [];
    let skippedEmpty = 0;

    rows.forEach((cols, idx) => {
      const fullName = String(cols[nameCol.colIndex] || '').trim();
      if (!fullName) {
        skippedEmpty++;
        return;
      }

      const draft = {
        full_name: fullName,
        phone: '',
        email: '',
        company: '',
        job_title: '',
        tier: '',
        static_notes: '',
        custom_fields: []
      };

      mappings.forEach(m => {
        if (m.target === 'skip' || m.target === 'full_name') return;
        const val = String(cols[m.colIndex] || '').trim();
        if (!val) return;
        if (m.target === 'salutation') {
          draft.custom_fields.unshift({ key: 'Danh xưng', value: val });
        } else if (m.target === 'custom') {
          const customName = String(m.customKey || m.sourceHeader || `Cột ${m.colIndex + 1}`).trim();
          if (customName) draft.custom_fields.push({ key: customName, value: val });
        } else {
          draft[m.target] = draft[m.target] ? `${draft[m.target]} ${val}` : val;
        }
      });

      const normPhone = String(draft.phone || '').replace(/\s+/g, '');
      const existing = normPhone ? existingPhoneMap.get(normPhone) : null;
      if (existing) {
        let changed = false;
        ['email', 'company', 'job_title', 'tier', 'static_notes'].forEach(f => {
          if (!String(existing[f] || '').trim() && String(draft[f] || '').trim()) {
            existing[f] = draft[f];
            changed = true;
          }
        });
        const curCfs = this.normalizeCustomFields(existing.custom_fields);
        draft.custom_fields.forEach(newCf => {
          const existsKey = curCfs.some(c => c.key.toLowerCase() === newCf.key.toLowerCase());
          if (!existsKey && newCf.value) {
            curCfs.push(newCf);
            changed = true;
          }
        });
        if (changed) {
          existing.custom_fields = curCfs;
          existing.updated_at = nowIso;
          updatedGuests.push(existing);
        }
        idsToAttach.push(existing.guest_id);
        return;
      }

      const g = {
        guest_id: `${this._genId('GST')}${idx}`,
        ...draft,
        created_by: actor.email,
        created_at: nowIso,
        updated_at: nowIso
      };
      newGuests.push(g);
      if (normPhone) existingPhoneMap.set(normPhone, g);
      idsToAttach.push(g.guest_id);
    });

    if (newGuests.length || updatedGuests.length) {
      if (newGuests.length) this.guests = [...newGuests, ...this.guests];
      this.saveLocal();
      const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
      if (client && this.cloudAvailable !== false) {
        if (newGuests.length) {
          const { error } = await client.from('guests').insert(newGuests);
          if (error && this._isMissingRelationError(error)) this.cloudAvailable = false;
        }
        for (const ug of updatedGuests) {
          await client.from('guests').update({
            email: ug.email, company: ug.company, job_title: ug.job_title,
            tier: ug.tier, static_notes: ug.static_notes, custom_fields: ug.custom_fields, updated_at: ug.updated_at
          }).eq('guest_id', ug.guest_id);
        }
      }
    }

    let attachedCount = 0;
    if (attachEventId && idsToAttach.length) {
      const attachRes = await this.addGuestsToEvent(attachEventId, idsToAttach);
      attachedCount = attachRes.addedCount || 0;
    }

    return {
      success: true,
      insertedCount: newGuests.length,
      updatedCount: updatedGuests.length,
      skippedDuplicates: rows.length - skippedEmpty - newGuests.length,
      attachedCount
    };
  },

  // ---------------------------------------------------------------------------
  // EVENTS CRUD
  // ---------------------------------------------------------------------------
  async saveEvent(payload, editEventId = null) {
    const actor = this._actorInfo();
    const nowIso = new Date().toISOString();
    const title = String(payload.title || '').trim();
    if (!title) return { success: false, error: 'Vui lòng nhập tên sự kiện.' };

    const eventDate = String(payload.event_date || '').slice(0, 10);
    if (!eventDate) return { success: false, error: 'Vui lòng chọn ngày tổ chức.' };

    let record;
    if (editEventId) {
      const idx = this.events.findIndex(ev => ev.event_id === editEventId);
      if (idx === -1) return { success: false, error: 'Không tìm thấy sự kiện.' };
      record = {
        ...this.events[idx],
        title,
        event_date: eventDate,
        start_time: String(payload.start_time || '08:30').slice(0, 5),
        end_time: String(payload.end_time || '11:30').slice(0, 5),
        location: String(payload.location || '').trim(),
        target_capacity: Math.max(1, parseInt(payload.target_capacity, 10) || 50),
        status: this.EVENT_STATUSES[payload.status] ? payload.status : 'INVITING',
        invite_script: String(payload.invite_script || '').trim(),
        description: String(payload.description || '').trim(),
        updated_at: nowIso
      };
      this.events[idx] = record;
    } else {
      record = {
        event_id: this._genId('EVT'),
        title,
        event_date: eventDate,
        start_time: String(payload.start_time || '08:30').slice(0, 5),
        end_time: String(payload.end_time || '11:30').slice(0, 5),
        location: String(payload.location || '').trim(),
        target_capacity: Math.max(1, parseInt(payload.target_capacity, 10) || 50),
        status: this.EVENT_STATUSES[payload.status] ? payload.status : 'INVITING',
        invite_script: String(payload.invite_script || '').trim(),
        description: String(payload.description || '').trim(),
        created_by: actor.email,
        created_at: nowIso,
        updated_at: nowIso
      };
      this.events.unshift(record);
    }

    this.saveLocal();
    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client && this.cloudAvailable !== false) {
      const dbRow = {
        ...record,
        start_time: `${record.start_time}:00`,
        end_time: `${record.end_time}:00`
      };
      const { error } = editEventId
        ? await client.from('events').update(dbRow).eq('event_id', editEventId)
        : await client.from('events').insert(dbRow);
      if (error && this._isMissingRelationError(error)) this.cloudAvailable = false;
      else if (!error) this.cloudAvailable = true;
    }

    return { success: true, event: record };
  },

  async deleteEvent(eventId) {
    this.events = this.events.filter(ev => ev.event_id !== eventId);
    this.eventGuests = this.eventGuests.filter(eg => eg.event_id !== eventId);
    this.callLogs = this.callLogs.filter(cl => cl.event_id !== eventId);
    this.saveLocal();

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client && this.cloudAvailable === true) {
      await client.from('events').delete().eq('event_id', eventId);
    }
    return { success: true };
  },

  // ---------------------------------------------------------------------------
  // EVENT GUEST ROSTER & CALL LOGGING
  // ---------------------------------------------------------------------------
  async addGuestsToEvent(eventId, guestIds) {
    const existingSet = new Set(this.eventGuests.filter(eg => eg.event_id === eventId).map(eg => eg.guest_id));
    const actor = this._actorInfo();
    const nowIso = new Date().toISOString();
    const toInsert = [];

    (guestIds || []).forEach((gid, idx) => {
      if (!gid || existingSet.has(gid)) return;
      existingSet.add(gid);
      toInsert.push({
        id: `${this._genId('EGT')}${idx}`,
        event_id: eventId,
        guest_id: gid,
        rsvp_status: 'CHUA_GOI',
        companion_count: 0,
        sentiment: 'neutral',
        decline_reason: '',
        special_tags: [],
        feedback_summary: '',
        callback_at: null,
        call_attempts: 0,
        assigned_caller_email: actor.email,
        last_called_at: null,
        created_at: nowIso,
        updated_at: nowIso
      });
    });

    if (!toInsert.length) return { success: true, addedCount: 0 };

    this.eventGuests.push(...toInsert);
    this.saveLocal();

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client && this.cloudAvailable !== false) {
      const { error } = await client.from('event_guests').insert(toInsert);
      if (error && this._isMissingRelationError(error)) this.cloudAvailable = false;
    }

    return { success: true, addedCount: toInsert.length };
  },

  async removeGuestFromEvent(eventGuestId) {
    this.eventGuests = this.eventGuests.filter(eg => eg.id !== eventGuestId);
    this.callLogs = this.callLogs.filter(cl => cl.event_guest_id !== eventGuestId);
    this.saveLocal();

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client && this.cloudAvailable === true) {
      await client.from('event_guests').delete().eq('id', eventGuestId);
    }
    return { success: true };
  },

  async logCallOutcome(eventGuestId, payload) {
    const idx = this.eventGuests.findIndex(eg => eg.id === eventGuestId);
    if (idx === -1) return { success: false, error: 'Không tìm thấy khách mời trong sự kiện.' };

    const cur = this.eventGuests[idx];
    const actor = this._actorInfo();
    const nowIso = new Date().toISOString();
    const status = this.RSVP_STATUSES[payload.rsvp_status] ? payload.rsvp_status : cur.rsvp_status;
    const companion = status === 'THAM_GIA' ? Math.max(0, parseInt(payload.companion_count, 10) || 0) : 0;
    const sentiment = this.SENTIMENTS[payload.sentiment] ? payload.sentiment : 'neutral';
    const specialTags = Array.isArray(payload.special_tags)
      ? payload.special_tags.map(t => String(t || '').trim()).filter(Boolean)
      : [];
    const declineReason = status === 'TU_CHOI' ? String(payload.decline_reason || '').trim() : '';
    const delegateName = status === 'THAM_GIA' && payload.delegate_enabled !== false
      ? String(payload.delegate_name || '').trim()
      : '';
    const delegateContact = status === 'THAM_GIA' && delegateName
      ? String(payload.delegate_contact || '').trim()
      : '';
    const feedback = String(payload.feedback_summary || '').trim();
    const callbackAt = (status === 'HEN_GOI_LAI' || status === 'CAN_NHAC' || status === 'KHONG_NGHE_MAY') && payload.callback_at
      ? new Date(payload.callback_at).toISOString()
      : null;

    const updated = {
      ...cur,
      rsvp_status: status,
      companion_count: companion,
      sentiment,
      decline_reason: declineReason,
      delegate_name: delegateName,
      delegate_contact: delegateContact,
      special_tags: specialTags,
      feedback_summary: feedback,
      callback_at: callbackAt,
      call_attempts: (cur.call_attempts || 0) + 1,
      assigned_caller_email: actor.email || cur.assigned_caller_email,
      last_called_at: nowIso,
      updated_at: nowIso
    };
    this.eventGuests[idx] = updated;

    const noteParts = [];
    if (declineReason) noteParts.push(`Lý do: ${declineReason}`);
    if (status === 'THAM_GIA' && delegateName) {
      noteParts.push(`Đi thay: ${delegateName}${delegateContact ? ` (${delegateContact})` : ''}`);
    }
    if (status === 'THAM_GIA' && companion > 0) noteParts.push(`Đi cùng +${companion} người`);
    if (specialTags.length) noteParts.push(`Nhãn: ${specialTags.join(', ')}`);
    if (feedback) noteParts.push(feedback);

    const logRow = {
      log_id: this._genId('CLG'),
      event_guest_id: eventGuestId,
      event_id: cur.event_id,
      caller_email: actor.email,
      caller_name: actor.name,
      outcome: status,
      note: noteParts.join(' • '),
      called_at: nowIso
    };
    this.callLogs.unshift(logRow);
    this.saveLocal();

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client && this.cloudAvailable !== false) {
      const { error: uErr } = await client.from('event_guests').update({
        rsvp_status: updated.rsvp_status,
        companion_count: updated.companion_count,
        sentiment: updated.sentiment,
        decline_reason: updated.decline_reason,
        delegate_name: updated.delegate_name,
        delegate_contact: updated.delegate_contact,
        special_tags: updated.special_tags,
        feedback_summary: updated.feedback_summary,
        callback_at: updated.callback_at,
        call_attempts: updated.call_attempts,
        assigned_caller_email: updated.assigned_caller_email,
        last_called_at: updated.last_called_at,
        updated_at: updated.updated_at
      }).eq('id', eventGuestId);

      if (uErr && this._isMissingRelationError(uErr)) {
        this.cloudAvailable = false;
      } else if (!uErr) {
        await client.from('guest_call_logs').insert(logRow);
      }
    }

    return { success: true, eventGuest: updated, log: logRow };
  },

  // ---------------------------------------------------------------------------
  // ENRICHED VIEWS & EXECUTIVE AGGREGATIONS
  // ---------------------------------------------------------------------------
  getGuestSalutation(guest) {
    const cfs = this.normalizeCustomFields(guest?.custom_fields);
    const hit = cfs.find(cf => {
      const k = cf.key.toLowerCase();
      return k === 'danh xưng' || k === 'danh xung' || k === 'xưng hô' || k === 'xung ho';
    });
    return hit ? hit.value : '';
  },

  getGuestDisplayName(guest) {
    const name = String(guest?.full_name || '').trim();
    const sal = this.getGuestSalutation(guest);
    return [sal, name].filter(Boolean).join(' ') || 'Quý khách';
  },

  canAccessEvents() {
    if (!window.BookingData) return false;
    return BookingData.isSuperAdmin() || BookingData.hasPermission('access_events');
  },

  isEventAdmin() {
    if (!window.BookingData) return false;
    return BookingData.isSuperAdmin();
  },

  getEventRoster(eventId) {
    const guestMap = new Map(this.guests.map(g => [g.guest_id, g]));
    return this.eventGuests
      .filter(eg => eg.event_id === eventId)
      .map(eg => ({
        ...eg,
        guest: guestMap.get(eg.guest_id) || {
          guest_id: eg.guest_id,
          full_name: 'Khách đã xóa',
          phone: '',
          company: '',
          job_title: '',
          tier: '',
          custom_fields: [],
          static_notes: ''
        }
      }));
  },

  getCallQueue(eventId) {
    const roster = this.getEventRoster(eventId);
    const priorityMap = { CHUA_GOI: 1, HEN_GOI_LAI: 2, KHONG_NGHE_MAY: 3, CAN_NHAC: 4, THAM_GIA: 5, TU_CHOI: 6 };
    return roster
      .filter(r => r.rsvp_status !== 'THAM_GIA' && r.rsvp_status !== 'TU_CHOI')
      .sort((a, b) => {
        const pa = priorityMap[a.rsvp_status] || 9;
        const pb = priorityMap[b.rsvp_status] || 9;
        if (pa !== pb) return pa - pb;
        return (a.guest.full_name || '').localeCompare(b.guest.full_name || '', 'vi');
      });
  },

  getEventSummary(eventId) {
    const roster = this.getEventRoster(eventId);
    const totalInvited = roster.length;
    const notCalled = roster.filter(r => r.rsvp_status === 'CHUA_GOI').length;
    const contacted = totalInvited - notCalled;
    const contactRate = totalInvited > 0 ? Math.round((contacted / totalInvited) * 100) : 0;

    const confirmedList = roster.filter(r => r.rsvp_status === 'THAM_GIA');
    const confirmedCount = confirmedList.length;
    const companionCount = confirmedList.reduce((acc, r) => acc + (parseInt(r.companion_count, 10) || 0), 0);
    const expectedHeadcount = confirmedCount + companionCount;

    const declinedList = roster.filter(r => r.rsvp_status === 'TU_CHOI');
    const callbackList = roster.filter(r => r.rsvp_status === 'HEN_GOI_LAI' || r.rsvp_status === 'KHONG_NGHE_MAY');
    const consideringList = roster.filter(r => r.rsvp_status === 'CAN_NHAC');

    // Dynamic group breakdown from actual groups present on roster
    const groupMap = new Map();
    roster.forEach(r => {
      const grp = String(r.guest.tier || '').trim();
      if (!grp) return;
      if (!groupMap.has(grp)) groupMap.set(grp, { label: grp, total: 0, confirmed: 0 });
      const entry = groupMap.get(grp);
      entry.total++;
      if (r.rsvp_status === 'THAM_GIA') entry.confirmed++;
    });
    const groupStats = Array.from(groupMap.values()).sort((a, b) => b.total - a.total);

    const declineReasonMap = new Map();
    declinedList.forEach(r => {
      const reason = (r.decline_reason || '').trim() || 'Chưa ghi nhận lý do';
      declineReasonMap.set(reason, (declineReasonMap.get(reason) || 0) + 1);
    });
    const declineReasons = Array.from(declineReasonMap.entries())
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => b.count - a.count);

    const tagMap = new Map();
    roster.forEach(r => {
      (r.special_tags || []).forEach(tag => {
        tagMap.set(tag, (tagMap.get(tag) || 0) + 1);
      });
    });
    const specialTagsBreakdown = Array.from(tagMap.entries())
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => b.count - a.count);

    const sentimentCounts = { positive: 0, neutral: 0, negative: 0 };
    roster.filter(r => r.rsvp_status !== 'CHUA_GOI').forEach(r => {
      const key = sentimentCounts[r.sentiment] !== undefined ? r.sentiment : 'neutral';
      sentimentCounts[key]++;
    });

    const specialPrepNotes = roster.filter(r =>
      r.rsvp_status !== 'TU_CHOI' && (
        Boolean((r.feedback_summary || '').trim()) ||
        (r.rsvp_status === 'THAM_GIA' && (
          (parseInt(r.companion_count, 10) || 0) > 0 ||
          Boolean((r.delegate_name || '').trim())
        ))
      )
    );
    const delegateCount = confirmedList.filter(r => Boolean((r.delegate_name || '').trim())).length;

    const nowMs = Date.now();
    const dueCallbacks = callbackList.filter(r => r.callback_at && new Date(r.callback_at).getTime() <= nowMs).length;

    return {
      totalInvited,
      contacted,
      contactRate,
      notCalled,
      confirmedCount,
      companionCount,
      expectedHeadcount,
      declinedCount: declinedList.length,
      callbackCount: callbackList.length,
      dueCallbacks,
      consideringCount: consideringList.length,
      groupStats,
      declineReasons,
      specialTagsBreakdown,
      sentimentCounts,
      specialPrepNotes,
      delegateCount
    };
  },

  buildZaloInviteText(event, guest = null) {
    if (!event) return '';
    const fullDisplay = this.getGuestDisplayName(guest);
    if ((event.invite_script || '').trim()) {
      return event.invite_script
        .replace(/\{ten_khach\}/gi, guest?.full_name ? fullDisplay : 'Anh/Chị')
        .replace(/\{cong_ty\}/gi, guest?.company || '')
        .trim();
    }
    const dParts = String(event.event_date || '').split('-');
    const dateVn = dParts.length === 3 ? `${dParts[2]}/${dParts[1]}/${dParts[0]}` : event.event_date;
    const timeRange = `${(event.start_time || '08:30').slice(0, 5)} – ${(event.end_time || '11:30').slice(0, 5)}`;
    const prefix = guest?.full_name ? `Kính gửi ${fullDisplay}${guest.company ? ` (${guest.company})` : ''},\n` : 'Kính gửi Quý Khách,\n';
    return `${prefix}Ban Tổ Chức trân trọng kính mời Quý Khách tham dự sự kiện "${event.title}".\n• Thời gian: ${timeRange}, ngày ${dateVn}\n• Địa điểm: ${event.location || 'Đang cập nhật'}\nRất hân hạnh được đón tiếp Quý Khách!`;
  },

  exportEventCsv(eventId) {
    if (!this.isEventAdmin()) return false;
    const ev = this.events.find(e => e.event_id === eventId);
    if (!ev) return false;
    const roster = this.getEventRoster(eventId);
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;

    // Gather all custom field keys across guests in this event
    const customKeys = [];
    const seenKeys = new Set();
    roster.forEach(r => {
      this.normalizeCustomFields(r.guest.custom_fields).forEach(cf => {
        if (cf.key && !seenKeys.has(cf.key)) {
          seenKeys.add(cf.key);
          customKeys.push(cf.key);
        }
      });
    });

    const headers = [
      'Danh xưng', 'Họ tên', 'Nhóm khách', 'Công ty / Đơn vị', 'Chức vụ', 'SĐT', 'Email',
      ...customKeys,
      'Trạng thái mời', 'Người đi thay', 'Liên hệ đi thay', 'Người đi kèm', 'Tổng chỗ',
      'Lý do từ chối', 'Ý kiến chi tiết', 'Số lần gọi'
    ];

    const rows = roster.map(r => {
      const statusLabel = this.RSVP_STATUSES[r.rsvp_status]?.label || r.rsvp_status;
      const comp = r.rsvp_status === 'THAM_GIA' ? (parseInt(r.companion_count, 10) || 0) : 0;
      const totalSeats = r.rsvp_status === 'THAM_GIA' ? (1 + comp) : 0;
      const cfMap = new Map(this.normalizeCustomFields(r.guest.custom_fields).map(cf => [cf.key, cf.value]));
      return [
        this.getGuestSalutation(r.guest),
        r.guest.full_name,
        r.guest.tier || '',
        r.guest.company,
        r.guest.job_title,
        r.guest.phone,
        r.guest.email || '',
        ...customKeys.map(k => cfMap.get(k) || ''),
        statusLabel,
        r.rsvp_status === 'THAM_GIA' ? (r.delegate_name || '') : '',
        r.rsvp_status === 'THAM_GIA' ? (r.delegate_contact || '') : '',
        comp,
        totalSeats,
        r.decline_reason,
        r.feedback_summary,
        r.call_attempts || 0
      ].map(esc).join(',');
    });

    const csvContent = '\uFEFF' + [headers.map(esc).join(','), ...rows].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `khach-moi-${ev.event_date || 'event'}-${ev.event_id}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    return true;
  },

  openEventPrintReport(eventId) {
    if (!this.isEventAdmin()) return;
    const ev = this.events.find(e => e.event_id === eventId);
    if (!ev) return;
    const summary = this.getEventSummary(eventId);
    const roster = this.getEventRoster(eventId);
    const confirmed = roster.filter(r => r.rsvp_status === 'THAM_GIA');
    const declined = roster.filter(r => r.rsvp_status === 'TU_CHOI');
    const dParts = String(ev.event_date || '').split('-');
    const dateVn = dParts.length === 3 ? `${dParts[2]}/${dParts[1]}/${dParts[0]}` : ev.event_date;
    const escHtml = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    const html = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Báo cáo Khách mời — ${escHtml(ev.title)}</title>
  <style>
    * { box-sizing: border-box; font-family: 'Inter', system-ui, -apple-system, sans-serif; }
    body { margin: 0; padding: 28px; color: #0f172a; background: #fff; font-size: 12px; line-height: 1.5; }
    .header { border-bottom: 2px solid #0f172a; padding-bottom: 14px; margin-bottom: 18px; display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; }
    .kicker { font-size: 11px; text-transform: uppercase; letter-spacing: .06em; color: #64748b; font-weight: 600; }
    h1 { margin: 4px 0 0; font-size: 20px; font-weight: 700; }
    .meta { color: #475569; font-size: 12px; margin-top: 4px; }
    .kpis { display: grid; grid-template-columns: repeat(4, 1fr); border: 1px solid #e2e8f0; border-radius: 10px; overflow: hidden; margin-bottom: 20px; }
    .kpi { padding: 12px 14px; border-right: 1px solid #e2e8f0; }
    .kpi:last-child { border-right: none; }
    .kpi-label { font-size: 11px; color: #64748b; }
    .kpi-val { font-size: 22px; font-weight: 700; margin-top: 4px; }
    .kpi-sub { font-size: 11px; color: #475569; margin-top: 2px; }
    .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-bottom: 20px; }
    .sec-title { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; color: #334155; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px; margin-bottom: 8px; }
    table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 11.5px; }
    th, td { text-align: left; padding: 7px 8px; border-bottom: 1px solid #e2e8f0; vertical-align: top; }
    th { font-size: 10.5px; text-transform: uppercase; color: #64748b; background: #f8fafc; }
    .badge { display: inline-block; padding: 2px 7px; border-radius: 999px; font-size: 10px; font-weight: 600; background: #f1f5f9; }
    @media print { body { padding: 14px; } .no-print { display: none; } }
  </style>
</head>
<body>
  <div class="no-print" style="margin-bottom:14px; text-align:right;">
    <button onclick="window.print()" style="padding:8px 16px; background:#0f172a; color:#fff; border:none; border-radius:8px; cursor:pointer; font-weight:600;">In / Xuất PDF</button>
  </div>
  <div class="header">
    <div>
      <div class="kicker">Báo cáo Tổng hợp Khách mời Sự kiện</div>
      <h1>${escHtml(ev.title)}</h1>
      <div class="meta">Ngày ${escHtml(dateVn)} • ${escHtml((ev.start_time || '').slice(0, 5))}–${escHtml((ev.end_time || '').slice(0, 5))} • ${escHtml(ev.location || 'Chưa cập nhật địa điểm')}</div>
    </div>
    <div style="text-align:right; color:#64748b; font-size:11px;">Xuất lúc ${new Date().toLocaleString('vi-VN')}</div>
  </div>

  <div class="kpis">
    <div class="kpi"><div class="kpi-label">Tổng khách mời</div><div class="kpi-val">${summary.totalInvited}</div><div class="kpi-sub">Đã gọi ${summary.contacted} (${summary.contactRate}%)</div></div>
    <div class="kpi"><div class="kpi-label">Dự kiến có mặt</div><div class="kpi-val">${summary.expectedHeadcount}</div><div class="kpi-sub">${summary.confirmedCount} khách + ${summary.companionCount} đi kèm</div></div>
    <div class="kpi"><div class="kpi-label">Hẹn gọi lại / Cân nhắc</div><div class="kpi-val">${summary.callbackCount + summary.consideringCount}</div><div class="kpi-sub">Chưa gọi: ${summary.notCalled}</div></div>
    <div class="kpi"><div class="kpi-label">Từ chối</div><div class="kpi-val">${summary.declinedCount}</div><div class="kpi-sub">${summary.totalInvited ? Math.round((summary.declinedCount / summary.totalInvited) * 100) : 0}% danh sách</div></div>
  </div>

  <div class="cols">
    <div>
      <div class="sec-title">Thống kê Lý do Từ chối (${declined.length})</div>
      ${summary.declineReasons.length ? `<table>${summary.declineReasons.map(r => `<tr><td>${escHtml(r.label)}</td><td style="text-align:right;font-weight:700;">${r.count} khách</td></tr>`).join('')}</table>` : '<p style="color:#94a3b8;">Chưa ghi nhận từ chối.</p>'}
    </div>
    <div>
      <div class="sec-title">Theo Nhóm khách</div>
      ${summary.groupStats.length ? `<table>${summary.groupStats.map(g => `<tr><td>${escHtml(g.label)}</td><td style="text-align:right;font-weight:700;">${g.confirmed}/${g.total} tham gia</td></tr>`).join('')}</table>` : '<p style="color:#94a3b8;">Chưa có phân nhóm.</p>'}
    </div>
  </div>

  <div class="sec-title">Danh sách Khách xác nhận Tham gia (${confirmed.length} khách • ${summary.expectedHeadcount} chỗ)</div>
  ${confirmed.length ? `
    <table>
      <thead><tr><th>STT</th><th>Họ tên / Đi thay</th><th>Nhóm</th><th>Công ty / Chức vụ</th><th>SĐT</th><th>Chỗ</th><th>Ý kiến &amp; Lưu ý</th></tr></thead>
      <tbody>
        ${confirmed.map((r, i) => {
          const delegateInfo = r.delegate_name ? `Đi thay: ${r.delegate_name}${r.delegate_contact ? ` (${r.delegate_contact})` : ''}` : '';
          return `
            <tr>
              <td>${i + 1}</td>
              <td><strong>${escHtml(this.getGuestDisplayName(r.guest))}</strong>${delegateInfo ? `<br><span style="color:#0369a1;font-weight:600">${escHtml(delegateInfo)}</span>` : ''}</td>
              <td>${r.guest.tier ? `<span class="badge">${escHtml(r.guest.tier)}</span>` : '—'}</td>
              <td>${escHtml(r.guest.company || '-')}${r.guest.job_title ? `<br><span style="color:#64748b">${escHtml(r.guest.job_title)}</span>` : ''}</td>
              <td>${escHtml(r.guest.phone || '-')}</td>
              <td><strong>${1 + (parseInt(r.companion_count, 10) || 0)}</strong>${r.companion_count > 0 ? ` (+${r.companion_count})` : ''}</td>
              <td>${escHtml(r.feedback_summary || '—')}</td>
            </tr>`;
        }).join('')}
      </tbody>
    </table>
  ` : '<p style="color:#94a3b8;">Chưa có khách xác nhận tham gia.</p>'}
</body>
</html>`;

    const win = window.open('', '_blank', 'width=980,height=760');
    if (win) {
      win.document.open();
      win.document.write(html);
      win.document.close();
    }
  },

  PAPER_PRESETS: {
    A4: { label: 'A4 (297 × 210 mm)', w: 297, h: 210 },
    A5: { label: 'A5 (210 × 148 mm)', w: 210, h: 148 },
    A6: { label: 'A6 (148 × 105 mm)', w: 148, h: 105 },
    SQ15: { label: 'Vuông (150 × 150 mm)', w: 150, h: 150 },
    DL: { label: 'Thiệp dài (200 × 100 mm)', w: 200, h: 100 }
  },

  getPaperDimensionsMm(paperSize = 'A4', orientation = 'landscape', customW = 297, customH = 210) {
    if (paperSize === 'CUSTOM') {
      const w = Math.max(50, Math.min(600, Number(customW) || 297));
      const h = Math.max(50, Math.min(600, Number(customH) || 210));
      return orientation === 'portrait'
        ? { w: Math.min(w, h), h: Math.max(w, h) }
        : { w: Math.max(w, h), h: Math.min(w, h) };
    }
    const p = this.PAPER_PRESETS[paperSize] || this.PAPER_PRESETS.A4;
    return orientation === 'portrait'
      ? { w: Math.min(p.w, p.h), h: Math.max(p.w, p.h) }
      : { w: Math.max(p.w, p.h), h: Math.min(p.w, p.h) };
  },

  computeA4Imposition(cardW, cardH) {
    const eps = 0.5;
    const candidates = [
      { sheetW: 210, sheetH: 297, orientation: 'portrait', label: 'A4 Dọc' },
      { sheetW: 297, sheetH: 210, orientation: 'landscape', label: 'A4 Ngang' }
    ].map(s => {
      const cols = Math.floor((s.sheetW + eps) / cardW);
      const rows = Math.floor((s.sheetH + eps) / cardH);
      return { ...s, cols, rows, perSheet: cols * rows };
    }).filter(c => c.perSheet >= 1);

    if (!candidates.length) {
      return {
        fitsA4: false,
        sheetW: cardW,
        sheetH: cardH,
        orientation: cardH > cardW ? 'portrait' : 'landscape',
        label: `${cardW}×${cardH} mm`,
        cols: 1,
        rows: 1,
        perSheet: 1
      };
    }
    candidates.sort((a, b) => {
      if (b.perSheet !== a.perSheet) return b.perSheet - a.perSheet;
      const aMatch = (cardW >= cardH && a.orientation === 'landscape') || (cardH > cardW && a.orientation === 'portrait');
      const bMatch = (cardW >= cardH && b.orientation === 'landscape') || (cardH > cardW && b.orientation === 'portrait');
      return (bMatch ? 1 : 0) - (aMatch ? 1 : 0);
    });
    return { fitsA4: true, ...candidates[0] };
  },

  getDefaultInviteTemplate() {
    return {
      paperSize: 'A4',
      orientation: 'landscape',
      customW: 297,
      customH: 210,
      bgColor: '#051129',
      bgDataUrl: '',
      leftBgDataUrl: '',
      rightBgDataUrl: '',
      fabricJson: null
    };
  },

  getEventInviteTemplate(eventId) {
    const def = this.getDefaultInviteTemplate();
    if (!eventId) return def;
    try {
      const raw = localStorage.getItem(`k_event_invite_fabric_${eventId}`);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      return { ...def, ...(parsed && typeof parsed === 'object' ? parsed : {}) };
    } catch (_) {
      return def;
    }
  },

  saveEventInviteTemplate(eventId, tpl) {
    if (!eventId) return { success: false, error: 'Thiếu mã sự kiện.' };
    try {
      const merged = { ...this.getDefaultInviteTemplate(), ...(tpl || {}) };
      localStorage.setItem(`k_event_invite_fabric_${eventId}`, JSON.stringify(merged));
      return { success: true, template: merged };
    } catch (err) {
      return { success: false, error: 'Dữ liệu mẫu thiệp quá lớn so với bộ nhớ trình duyệt, hãy giảm dung lượng ảnh nền (< 2.5MB).' };
    }
  },

  getInviteExportedMap(eventId) {
    if (!eventId) return {};
    try {
      return JSON.parse(localStorage.getItem(`k_event_invite_exported_${eventId}`) || '{}') || {};
    } catch (_) {
      return {};
    }
  },

  markInviteExported(eventId, egIds = []) {
    if (!eventId || !egIds.length) return;
    const map = this.getInviteExportedMap(eventId);
    const nowIso = new Date().toISOString();
    egIds.forEach(id => { if (id) map[id] = nowIso; });
    try { localStorage.setItem(`k_event_invite_exported_${eventId}`, JSON.stringify(map)); } catch (_) {}
  },

  resetInviteExported(eventId) {
    if (!eventId) return;
    try { localStorage.removeItem(`k_event_invite_exported_${eventId}`); } catch (_) {}
  },

  getExportableRoster(eventId, scope = 'unexported') {
    const roster = this.getEventRoster(eventId);
    if (scope === 'all') return roster;
    const expMap = this.getInviteExportedMap(eventId);
    return roster.filter(r => !expMap[r.id]);
  },

  _ensureFabric() {
    if (window.fabric) return Promise.resolve(window.fabric);
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://cdnjs.cloudflare.com/ajax/libs/fabric.js/5.3.1/fabric.min.js';
      s.onload = () => window.fabric ? resolve(window.fabric) : reject(new Error('Không nạp được Fabric.js.'));
      s.onerror = () => reject(new Error('Lỗi tải Fabric.js. Kiểm tra kết nối mạng.'));
      document.head.appendChild(s);
    });
  },

  _resolveInviteVars(event, guestRow) {
    const g = guestRow?.guest || { full_name: 'Phạm Thị Tuyết Nhung', job_title: 'Giám đốc Điều hành', company: 'Công ty Đối Tác' };
    const hasDelegate = Boolean((guestRow?.delegate_name || '').trim());
    const sal = guestRow ? (hasDelegate ? '' : this.getGuestSalutation(g)) : 'Bà';
    const rawName = hasDelegate ? guestRow.delegate_name.trim() : (g.full_name || 'Quý khách');
    const fullDisplay = [sal, rawName].filter(Boolean).join(' ');
    const job = hasDelegate ? (g.company ? `Đại diện ${g.company}` : '') : [g.job_title, g.company].filter(Boolean).join(' • ');
    const compCount = guestRow ? (parseInt(guestRow.companion_count, 10) || 0) : 0;
    const companion = compCount > 0 ? `Kính mời: Quý khách và ${compCount} người đi cùng` : '';
    return {
      danh_xung: sal,
      ten_khach: rawName,
      ho_ten_day_du: fullDisplay,
      chuc_vu: job,
      cong_ty: g.company || '',
      di_cung: companion,
      su_kien: event?.title || ''
    };
  },

  _buildDefaultFabricObjects(paperMm) {
    const PX = 3.5;
    const w = paperMm.w * PX;
    const h = paperMm.h * PX;
    const isFoldedLandscape = paperMm.w >= 200 && paperMm.w > paperMm.h;
    const startX = isFoldedLandscape ? w * 0.53 : w * 0.08;
    const boxW = isFoldedLandscape ? w * 0.42 : w * 0.84;
    const align = isFoldedLandscape ? 'left' : 'center';
    const scale = Math.max(0.7, Math.min(1.15, Math.min(w, h) / 520));
    const staticFs = Math.round(13 * scale);
    const nameFs = Math.round(24 * scale);
    const salFs = Math.round(20 * scale);
    const titleFs = Math.round(13 * scale);
    const baseTop = isFoldedLandscape ? h * 0.18 : h * 0.22;

    return [
      {
        type: 'textbox',
        left: startX,
        top: baseTop,
        width: boxW,
        text: 'TRÂN TRỌNG KÍNH MỜI',
        fontFamily: 'Barlow',
        fontSize: staticFs,
        fontWeight: 500,
        charSpacing: 120,
        fill: '#cbd5e1',
        textAlign: align,
        visible: true,
        paintFirst: 'stroke',
        strokeLineJoin: 'round',
        strokeLineCap: 'round',
        dataRole: 'static'
      },
      {
        type: 'textbox',
        left: startX,
        top: baseTop + Math.round(staticFs * 2.1),
        width: boxW,
        text: 'Bà PHẠM THỊ TUYẾT NHUNG',
        fontFamily: 'Barlow',
        fontSize: nameFs,
        baseFontSize: nameFs,
        fontWeight: 700,
        charSpacing: 0,
        baseCharSpacing: 0,
        fill: '#ffffff',
        textAlign: align,
        visible: true,
        paintFirst: 'stroke',
        strokeLineJoin: 'round',
        strokeLineCap: 'round',
        uppercaseName: true,
        includeSalutation: true,
        salutationFontSize: salFs,
        salutationFontWeight: 500,
        autoFitSingleLine: true,
        dataRole: 'name',
        styles: {
          0: {
            0: { fontSize: salFs, fontWeight: 500 },
            1: { fontSize: salFs, fontWeight: 500 }
          }
        }
      },
      {
        type: 'textbox',
        left: startX,
        top: baseTop + Math.round(staticFs * 2.1) + Math.round(nameFs * 1.7),
        width: boxW,
        text: 'Giám đốc Điều hành • Công ty Đối Tác',
        fontFamily: 'Barlow',
        fontSize: titleFs,
        fontWeight: 400,
        fill: '#e2e8f0',
        textAlign: align,
        visible: true,
        paintFirst: 'stroke',
        strokeLineJoin: 'round',
        strokeLineCap: 'round',
        dataRole: 'title'
      }
    ];
  },

  migrateLegacySalutationObject(canvas) {
    if (!canvas) return;
    const objs = canvas.getObjects();
    const salObj = objs.find(o => o.dataRole === 'salutation');
    const nameObj = objs.find(o => o.dataRole === 'name');
    if (salObj && nameObj) {
      if (typeof nameObj.includeSalutation !== 'boolean') nameObj.includeSalutation = salObj.visible !== false;
      if (!nameObj.salutationFontSize) nameObj.salutationFontSize = Number(salObj.fontSize) || 20;
      if (!nameObj.salutationFontWeight) nameObj.salutationFontWeight = Number(salObj.fontWeight) || 500;
      canvas.remove(salObj);
    } else if (salObj) {
      canvas.remove(salObj);
    }
  },

  applyNameTextboxDisplay(obj, salText, nameText) {
    if (!obj) return;
    const includeSal = obj.includeSalutation !== false;
    const cleanSal = includeSal ? String(salText || '').trim() : '';
    const formattedName = obj.uppercaseName === false
      ? String(nameText || '').trim()
      : String(nameText || '').trim().toUpperCase();
    const fullText = [cleanSal, formattedName].filter(Boolean).join(' ');

    const baseFs = Number(obj.baseFontSize ?? obj.fontSize) || 24;
    const baseCs = Number(obj.baseCharSpacing ?? obj.charSpacing) || 0;
    obj.baseFontSize = baseFs;
    obj.baseCharSpacing = baseCs;

    const baseSalFs = Number(obj.salutationFontSize) || Math.max(10, Math.round(baseFs * 0.84));
    const salFw = Number(obj.salutationFontWeight) || 500;

    const applyStyles = (curFs, curCs, curSalFs) => {
      obj.set({
        text: fullText,
        fontSize: curFs,
        charSpacing: curCs,
        styles: {},
        dirty: true
      });
      if (cleanSal) {
        const line0 = {};
        for (let i = 0; i < cleanSal.length; i++) {
          line0[i] = { fontSize: curSalFs, fontWeight: salFw };
        }
        obj.set('styles', { 0: line0 });
      }
      if (window.fabric?.util?.clearFabricFontCache && obj.fontFamily) {
        try { window.fabric.util.clearFabricFontCache(obj.fontFamily); } catch (_) {}
      }
      if (typeof obj.initDimensions === 'function') obj.initDimensions();
    };

    applyStyles(baseFs, baseCs, baseSalFs);

    if (obj.autoFitSingleLine !== false && fullText) {
      const getWrappedLines = () => (obj._textLines && obj._textLines.length)
        ? obj._textLines.length
        : (obj.textLines ? obj.textLines.length : 1);

      let curCs = baseCs;
      let curFs = baseFs;
      const salRatio = baseFs > 0 ? (baseSalFs / baseFs) : 0.84;

      if (getWrappedLines() > 1 && curCs > -30) {
        const csSteps = [Math.min(curCs, 40), 20, 0, -10, -20, -30].filter(v => v < curCs);
        for (const nextCs of csSteps) {
          curCs = nextCs;
          applyStyles(curFs, curCs, baseSalFs);
          if (getWrappedLines() <= 1) break;
        }
      }

      while (getWrappedLines() > 1 && curFs > 8) {
        curFs = Math.max(8, curFs - 1);
        const curSalFs = Math.max(8, Math.round(curFs * salRatio));
        applyStyles(curFs, curCs, curSalFs);
      }
    }
  },

  async _renderFabricCanvasToDataUrl(event, guestRow, tpl, format = 'jpeg', multiplier = 3) {
    const fabric = await this._ensureFabric();
    try {
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
    } catch (_) {}

    const paperMm = this.getPaperDimensionsMm(tpl.paperSize, tpl.orientation, tpl.customW, tpl.customH);
    const PX = 3.5;
    const W = Math.round(paperMm.w * PX);
    const H = Math.round(paperMm.h * PX);

    const el = document.createElement('canvas');
    el.width = W;
    el.height = H;
    const sc = new fabric.StaticCanvas(el, { width: W, height: H, backgroundColor: null });

    const vars = this._resolveInviteVars(event, guestRow);
    const applyVarTokens = (str) => {
      if (!str) return '';
      return String(str)
        .replace(/\{danh_xung\}/gi, vars.danh_xung)
        .replace(/\{ten_khach\}/gi, vars.ten_khach)
        .replace(/\{ho_ten_day_du\}/gi, vars.ho_ten_day_du)
        .replace(/\{chuc_vu\}/gi, vars.chuc_vu)
        .replace(/\{cong_ty\}/gi, vars.cong_ty)
        .replace(/\{di_cung\}/gi, vars.di_cung)
        .replace(/\{su_kien\}/gi, vars.su_kien)
        .replace(/\s{2,}/g, ' ')
        .trim();
    };

    const jsonToLoad = tpl.fabricJson && Array.isArray(tpl.fabricJson.objects)
      ? JSON.parse(JSON.stringify(tpl.fabricJson))
      : { version: '5.3.1', objects: this._buildDefaultFabricObjects(paperMm) };

    // Remove any baked-in background layers before loading, then draw crisp background
    await new Promise((resolve) => {
      sc.loadFromJSON(jsonToLoad, () => {
        sc.backgroundColor = null;
        sc.setViewportTransform([1, 0, 0, 1, 0, 0]);
        this.migrateLegacySalutationObject(sc);
        sc.getObjects().forEach(obj => {
          if (obj.type === 'textbox' || obj.type === 'i-text' || obj.type === 'text') {
            obj.set({ paintFirst: 'stroke', strokeLineJoin: 'round', strokeLineCap: 'round' });
            if (obj.dataRole === 'name') {
              this.applyNameTextboxDisplay(obj, vars.danh_xung, vars.ten_khach);
            } else if (obj.dataRole === 'title') {
              if (!obj.visible || !vars.chuc_vu) obj.set('visible', false);
              else obj.set('text', vars.chuc_vu);
            } else if (obj.text && /\{[a-z_]+\}/i.test(obj.text)) {
              const resolved = applyVarTokens(obj.text);
              obj.set('text', resolved);
              if (!resolved) obj.set('visible', false);
            }
            if (typeof obj.initDimensions === 'function') obj.initDimensions();
          }
          obj.setCoords();
        });
        sc.renderAll();
        resolve();
      });
    });

    // Draw background image(s) behind Fabric objects using a composite canvas
    const intMult = Math.max(1, Math.round(multiplier));
    const outCanvas = document.createElement('canvas');
    outCanvas.width = W * intMult;
    outCanvas.height = H * intMult;
    const ctx = outCanvas.getContext('2d');
    ctx.fillStyle = tpl.bgColor || '#051129';
    ctx.fillRect(0, 0, outCanvas.width, outCanvas.height);

    const useSplitBg = Boolean(tpl.leftBgDataUrl || tpl.rightBgDataUrl);
    if (useSplitBg) {
      if (tpl.leftBgDataUrl) {
        const lImg = await this._loadCanvasImage(tpl.leftBgDataUrl);
        this._drawImageCover(ctx, lImg, 0, 0, outCanvas.width / 2, outCanvas.height, 0);
      }
      if (tpl.rightBgDataUrl) {
        const rImg = await this._loadCanvasImage(tpl.rightBgDataUrl);
        this._drawImageCover(ctx, rImg, outCanvas.width / 2, 0, outCanvas.width / 2, outCanvas.height, 1);
      }
    } else if (tpl.bgDataUrl) {
      const fImg = await this._loadCanvasImage(tpl.bgDataUrl);
      this._drawImageCover(ctx, fImg, 0, 0, outCanvas.width, outCanvas.height, 0.5);
    }

    sc.renderAll();
    const fgDataUrl = sc.toDataURL({ format: 'png', multiplier: intMult });
    const fgImg = await this._loadCanvasImage(fgDataUrl);
    ctx.drawImage(fgImg, 0, 0, outCanvas.width, outCanvas.height);
    sc.dispose();

    return {
      canvas: outCanvas,
      dataUrl: outCanvas.toDataURL(format === 'png' ? 'image/png' : 'image/jpeg', 0.94)
    };
  },

  async openEventInvitationsPrint(eventId, overrideTpl = null, exportScope = 'unexported') {
    if (!this.isEventAdmin()) return { success: false, error: 'Không có quyền xuất thiệp.' };
    const ev = this.events.find(e => e.event_id === eventId);
    if (!ev) return { success: false, error: 'Không tìm thấy sự kiện.' };
    const roster = this.getExportableRoster(eventId, exportScope);
    if (!roster.length) {
      const msg = exportScope === 'unexported'
        ? 'Tất cả khách trong sự kiện này đều đã xuất thiệp trước đó. Chọn "Tất cả khách" nếu muốn in lại.'
        : 'Sự kiện chưa có khách mời nào để tạo thiệp.';
      if (window.Toast) Toast.show(msg, 'warning');
      return { success: false, error: msg };
    }

    const tpl = overrideTpl ? { ...this.getDefaultInviteTemplate(), ...overrideTpl } : this.getEventInviteTemplate(eventId);
    const paperMm = this.getPaperDimensionsMm(tpl.paperSize, tpl.orientation, tpl.customW, tpl.customH);
    const imp = this.computeA4Imposition(paperMm.w, paperMm.h);
    const escHtml = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    const pageImgs = [];
    for (let i = 0; i < roster.length; i++) {
      const { dataUrl } = await this._renderFabricCanvasToDataUrl(ev, roster[i], tpl, 'jpeg', 2.4);
      pageImgs.push({ dataUrl, seq: i + 1 });
    }

    this.markInviteExported(eventId, roster.map(r => r.id));

    const sheets = [];
    for (let i = 0; i < pageImgs.length; i += imp.perSheet) {
      sheets.push(pageImgs.slice(i, i + imp.perSheet));
    }

    const cardsHtml = sheets.map(group => {
      if (imp.perSheet === 1 && !imp.fitsA4) {
        return `<section class="invite-sheet is-single"><img src="${group[0].dataUrl}" alt="Thiệp ${group[0].seq}"></section>`;
      }
      if (imp.perSheet === 1 && paperMm.w === imp.sheetW && paperMm.h === imp.sheetH) {
        return `<section class="invite-sheet is-single"><img src="${group[0].dataUrl}" alt="Thiệp ${group[0].seq}"></section>`;
      }
      return `
        <section class="invite-sheet is-grid">
          <div class="sheet-grid" style="grid-template-columns: repeat(${imp.cols}, ${paperMm.w}mm); grid-template-rows: repeat(${imp.rows}, ${paperMm.h}mm);">
            ${group.map(p => `<div class="card-slot"><img src="${p.dataUrl}" alt="Thiệp ${p.seq}"></div>`).join('')}
          </div>
        </section>`;
    }).join('');

    const sheetOrientText = imp.orientation === 'portrait' ? 'Dọc (Portrait)' : 'Ngang (Landscape)';
    const html = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Thiệp mời (${paperMm.w}×${paperMm.h}mm • ${imp.perSheet}/tờ ${imp.label}) — ${escHtml(ev.title)}</title>
  <style>
    @page { size: ${imp.sheetW}mm ${imp.sheetH}mm; margin: 0; }
    * { box-sizing: border-box; }
    body {
      margin: 0; background: #cbd5e1; color: #0f172a;
      font-family: 'Inter', system-ui, sans-serif;
      -webkit-print-color-adjust: exact; print-color-adjust: exact;
    }
    .toolbar {
      position: sticky; top: 0; z-index: 30; background: #0f172a; color: #fff;
      padding: 10px 18px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; font-size: 12px;
    }
    .btn-print {
      background: #fff; color: #0f172a; border: none; border-radius: 8px;
      padding: 8px 16px; font-size: 12px; font-weight: 700; cursor: pointer;
    }
    .invite-sheet {
      width: ${imp.sheetW}mm; height: ${imp.sheetH}mm; margin: 14px auto;
      background: #ffffff; overflow: hidden; box-shadow: 0 10px 28px rgba(15, 23, 42, 0.18);
      page-break-after: always; break-after: page;
      display: flex; align-items: center; justify-content: center;
    }
    .invite-sheet:last-child { page-break-after: auto; break-after: auto; }
    .invite-sheet.is-single img { width: ${paperMm.w}mm; height: ${paperMm.h}mm; display: block; object-fit: cover; }
    .sheet-grid { display: grid; gap: 0; align-content: center; justify-content: center; }
    .card-slot { width: ${paperMm.w}mm; height: ${paperMm.h}mm; overflow: hidden; outline: 0.25mm dashed rgba(148, 163, 184, 0.55); outline-offset: -0.125mm; }
    .card-slot img { width: 100%; height: 100%; display: block; object-fit: cover; }
    @media print {
      body { background: #ffffff; }
      .no-print { display: none !important; }
      .invite-sheet { margin: 0; box-shadow: none; }
    }
  </style>
</head>
<body>
  <div class="toolbar no-print">
    <div>
      <strong>${roster.length} thiệp (${paperMm.w} × ${paperMm.h} mm) • Xếp ${imp.perSheet} thiệp/tờ ${imp.label} (${imp.cols}×${imp.rows}) → ${sheets.length} trang</strong>
      <div style="color:#94a3b8;font-size:11px;margin-top:2px;">Khi lưu PDF: chọn khổ <b>${imp.fitsA4 ? 'A4' : `${imp.sheetW}×${imp.sheetH}mm`}</b>, hướng <b>${sheetOrientText}</b>, <b>Lề = Không (None)</b>, bật <b>Đồ họa nền</b>.</div>
    </div>
    <button type="button" class="btn-print" onclick="window.print()">Tải PDF / In ${sheets.length} trang</button>
  </div>
  ${cardsHtml}
</body>
</html>`;

    const win = window.open('', '_blank', 'width=1180,height=840');
    if (win) {
      win.document.open();
      win.document.write(html);
      win.document.close();
    } else {
      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.target = '_blank'; a.rel = 'noopener';
      document.body.appendChild(a); a.click(); a.remove();
    }
    return { success: true, count: roster.length };
  },

  _ensureJSZip() {
    if (window.JSZip) return Promise.resolve(window.JSZip);
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';
      s.onload = () => window.JSZip ? resolve(window.JSZip) : reject(new Error('Không nạp được thư viện JSZip.'));
      s.onerror = () => reject(new Error('Lỗi tải thư viện JSZip. Kiểm tra kết nối mạng.'));
      document.head.appendChild(s);
    });
  },

  _loadCanvasImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Không tải được ảnh nền thiệp.'));
      img.src = src;
    });
  },

  _drawImageCover(ctx, img, dx, dy, dw, dh, alignX = 0.5) {
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    if (!iw || !ih) return;
    const scale = Math.max(dw / iw, dh / ih);
    const sw = dw / scale;
    const sh = dh / scale;
    const sx = Math.max(0, (iw - sw) * alignX);
    const sy = Math.max(0, (ih - sh) * 0.5);
    ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  },

  _slugifyFile(str) {
    return String(str || 'khach-moi')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
      .replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'thiep-moi';
  },

  async downloadSingleInvitationImage(eventId, guestRow, overrideTpl = null) {
    if (!this.isEventAdmin()) return;
    const ev = this.events.find(e => e.event_id === eventId);
    if (!ev) return;
    const tpl = overrideTpl ? { ...this.getDefaultInviteTemplate(), ...overrideTpl } : this.getEventInviteTemplate(eventId);
    const { canvas } = await this._renderFabricCanvasToDataUrl(ev, guestRow, tpl, 'png', 2.85);
    const gName = guestRow?.delegate_name?.trim() || (guestRow ? this.getGuestDisplayName(guestRow.guest) : 'Ba-Pham-Thi-Tuyet-Nhung');
    const gPhone = (guestRow?.delegate_name?.trim() ? guestRow?.delegate_contact : guestRow?.guest?.phone) || '';
    const cleanPhone = String(gPhone).replace(/[^0-9+]/g, '');
    const basePart = [this._slugifyFile(gName), cleanPhone].filter(Boolean).join('-');
    const fileName = `Thiep-moi-${basePart}.png`;
    await new Promise((resolve) => {
      canvas.toBlob((blob) => {
        if (!blob) return resolve();
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = fileName;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
        resolve();
      }, 'image/png');
    });
  },

  async downloadAllInvitationsZip(eventId, overrideTpl = null, exportScope = 'unexported', onProgress = null) {
    if (!this.isEventAdmin()) return { success: false, error: 'Không có quyền xuất thiệp.' };
    const ev = this.events.find(e => e.event_id === eventId);
    if (!ev) return { success: false, error: 'Không tìm thấy sự kiện.' };
    const roster = this.getExportableRoster(eventId, exportScope);
    if (!roster.length) {
      return {
        success: false,
        error: exportScope === 'unexported'
          ? 'Tất cả khách trong sự kiện này đều đã xuất thiệp trước đó. Chọn "Tất cả khách" nếu muốn tải lại.'
          : 'Sự kiện chưa có khách mời nào.'
      };
    }

    const JSZip = await this._ensureJSZip();
    const tpl = overrideTpl ? { ...this.getDefaultInviteTemplate(), ...overrideTpl } : this.getEventInviteTemplate(eventId);
    const zip = new JSZip();
    const usedPaths = new Set();
    const sanitizeFolder = (name) => String(name || '')
      .replace(/[\\/:*?"<>|]+/g, '-')
      .replace(/^\.+|\.+$/g, '')
      .trim() || 'Chưa phân nhóm';

    for (let i = 0; i < roster.length; i++) {
      const r = roster[i];
      if (typeof onProgress === 'function') onProgress(i + 1, roster.length);
      const { canvas } = await this._renderFabricCanvasToDataUrl(ev, r, tpl, 'jpeg', 2.85);
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.94));
      if (blob) {
        const grpLabel = sanitizeFolder(this.getGuestGroupLabel(r.guest));
        const gName = r.delegate_name?.trim() || this.getGuestDisplayName(r.guest);
        const gPhone = (r.delegate_name?.trim() ? r.delegate_contact : r.guest?.phone) || '';
        const cleanPhone = String(gPhone).replace(/[^0-9+]/g, '');
        const baseName = [this._slugifyFile(gName), cleanPhone].filter(Boolean).join('-');
        let fileName = `${baseName}.jpg`;
        let dupIdx = 2;
        while (usedPaths.has(`${grpLabel}/${fileName}`)) {
          fileName = `${baseName}-${dupIdx++}.jpg`;
        }
        usedPaths.add(`${grpLabel}/${fileName}`);
        zip.folder(grpLabel).file(fileName, blob);
      }
    }

    this.markInviteExported(eventId, roster.map(r => r.id));

    const zipBlob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(zipBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Thiep-moi-${this._slugifyFile(ev.title)}.zip`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    return { success: true, count: roster.length };
  }
};

window.EventsData = EventsData;
