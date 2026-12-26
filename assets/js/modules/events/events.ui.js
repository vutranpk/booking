// ==============================================================================
// EVENTS & GUEST TELE-RSVP MODULE — UI CONTROLLER
// 100% TailwindCSS Utilities, Mobile-First (< 1024px vs lg: >= 1024px)
// Dynamic Guest Groups & Customizable Columns
// ==============================================================================
const EventsUI = {
  state: {
    selectedEventId: null,
    rosterFilterStatus: 'ALL',
    rosterSearch: '',
    guestGroupFilter: 'ALL',
    guestSearch: '',

    // Call Focus Modal state
    activeEventGuestId: null,
    callQueue: [],
    callQueueIndex: 0,
    queueMode: false,
    callForm: {
      rsvp_status: 'THAM_GIA',
      companion_count: 0,
      sentiment: 'neutral',
      decline_reason: '',
      special_tags: [],
      feedback_summary: '',
      callback_at: ''
    },
    showScriptPreview: false,

    // Pick Guests Modal state
    pickSearch: '',
    pickGroupFilter: 'ALL',
    pickSelectedIds: new Set(),
    pickEventId: null,

    // Invite Designer state (Fabric.js)
    inviteEventId: null,
    inviteDraft: null,
    invitePreviewGuestId: '__SAMPLE__',
    inviteExportScope: 'unexported',
    inviteFullPreview: false,
    _fabricCanvas: null,

    // Flexible Excel/CSV Import Modal state
    importAttachEventId: null,
    importRawText: '',
    importParsed: { headers: [], rows: [], mappings: [], hasHeaderRow: false }
  },

  _esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  },

  _fmtDateVn(isoDate) {
    if (!isoDate) return '—';
    const p = String(isoDate).slice(0, 10).split('-');
    return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : isoDate;
  },

  _fmtDateTimeVn(isoStr) {
    if (!isoStr) return '';
    const d = new Date(isoStr);
    if (isNaN(d.getTime())) return '';
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const mo = String(d.getMonth() + 1).padStart(2, '0');
    return `${hh}:${mm} ${dd}/${mo}`;
  },

  _toLocalDatetimeInput(isoStr) {
    if (!isoStr) return '';
    const d = new Date(isoStr);
    if (isNaN(d.getTime())) return '';
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  },

  _getCallbackCountdownMeta(isoStr) {
    if (!isoStr) return null;
    const targetMs = new Date(isoStr).getTime();
    if (isNaN(targetMs)) return null;
    const diffMs = targetMs - Date.now();
    const absMin = Math.floor(Math.abs(diffMs) / 60000);
    const fmtSpan = (mins) => {
      if (mins < 1) return 'dưới 1 phút';
      if (mins < 60) return `${mins} phút`;
      const hrs = Math.floor(mins / 60);
      const remMin = mins % 60;
      if (hrs < 24) return remMin > 0 ? `${hrs}g ${remMin}p` : `${hrs} giờ`;
      const days = Math.floor(hrs / 24);
      const remHrs = hrs % 24;
      return remHrs > 0 ? `${days} ngày ${remHrs}g` : `${days} ngày`;
    };
    if (diffMs <= 0) {
      return {
        isOverdue: true,
        label: absMin < 1 ? 'Đến giờ gọi ngay!' : `Quá hẹn ${fmtSpan(absMin)}`,
        timeText: this._fmtDateTimeVn(isoStr),
        textClass: 'text-rose-600'
      };
    }
    return {
      isOverdue: false,
      label: `Còn ${fmtSpan(absMin)}`,
      timeText: this._fmtDateTimeVn(isoStr),
      textClass: 'text-amber-700'
    };
  },

  _ensureCountdownTicker() {
    if (this._countdownTimer) return;
    this._countdownTimer = setInterval(() => {
      const nodes = document.querySelectorAll('[data-callback-countdown]');
      if (!nodes.length) return;
      nodes.forEach(el => {
        const iso = el.getAttribute('data-callback-countdown');
        const meta = this._getCallbackCountdownMeta(iso);
        if (!meta) return;
        const labelEl = el.querySelector('[data-cd-label]');
        if (labelEl) labelEl.textContent = meta.label;
      });
    }, 30000);
  },

  _getCallButtonMeta(r) {
    const hasActiveCallback = !!(r.callback_at && r.rsvp_status !== 'THAM_GIA' && r.rsvp_status !== 'TU_CHOI');
    if (hasActiveCallback || r.rsvp_status === 'HEN_GOI_LAI') {
      const cd = this._getCallbackCountdownMeta(r.callback_at);
      return {
        label: cd && cd.isOverdue ? 'Gọi lại ngay' : 'Gọi lại',
        cls: 'bg-amber-500 hover:bg-amber-600 text-white shadow-2xs'
      };
    }
    if (r.rsvp_status === 'THAM_GIA' || r.rsvp_status === 'TU_CHOI') {
      return {
        label: 'Cập nhật',
        cls: 'border border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
      };
    }
    return {
      label: 'Gọi mời',
      cls: 'bg-slate-900 hover:bg-slate-800 text-white shadow-2xs'
    };
  },

  _normSearch(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .trim();
  },

  _canAccess() {
    return EventsData.canAccessEvents();
  },

  _isEventAdmin() {
    return EventsData.isEventAdmin();
  },

  render(tabName = null, forceRebuild = false) {
    const root = document.getElementById('panel-events');
    if (!root) return;

    if (!this._canAccess()) {
      this._setPageHeader('Sự kiện & Khách mời', 'Bạn chưa được cấp quyền truy cập phân hệ này.', '');
      root.innerHTML = `
        <div class="py-12 text-center text-sm text-slate-500">
          Tài khoản của bạn chưa được cấp quyền truy cập phân hệ Sự kiện &amp; Khách mời.
        </div>`;
      return;
    }

    const activeTab = tabName || (String(window.BookingUI?.activeTab || '').startsWith('event-') ? window.BookingUI.activeTab : 'event-list');
    const notice = this._renderCloudNoticeBanner();

    if (activeTab === 'event-calls' || activeTab === 'event-overview') {
      root.innerHTML = notice + this._renderEventDetailPage();
      return;
    }
    if (activeTab === 'event-invite') {
      if (!this._isEventAdmin()) {
        root.innerHTML = notice + this._renderEventListPage();
        return;
      }
      const evNow = this._getActiveEvent();
      const canvasAlive = Boolean(this.state._fabricCanvas && document.getElementById('invite-fabric-canvas'));
      if (canvasAlive && evNow && this.state.inviteEventId === evNow.event_id && !forceRebuild) {
        return;
      }
      root.innerHTML = notice + this._renderEventInvitePage();
      this._bindInviteCanvasDrag();
      return;
    }
    if (activeTab === 'event-guests') {
      if (!this._isEventAdmin()) {
        root.innerHTML = notice + this._renderEventListPage();
        return;
      }
      root.innerHTML = notice + this._renderGuestsDirectoryPage();
      return;
    }

    root.innerHTML = notice + this._renderEventListPage();
  },

  _getLatestEventId() {
    const events = EventsData.events || [];
    if (!events.length) return null;
    const active = events
      .filter(e => e.status === 'INVITING' || e.status === 'UPCOMING' || e.status === 'PLANNING')
      .sort((a, b) => String(b.event_date || '').localeCompare(String(a.event_date || '')));
    if (active.length) return active[0].event_id;
    const sorted = [...events].sort((a, b) => String(b.event_date || '').localeCompare(String(a.event_date || '')));
    return sorted[0].event_id;
  },

  _getActiveEvent() {
    const events = EventsData.events || [];
    if (!events.length) return null;
    if (this.state.selectedEventId) {
      const found = events.find(e => e.event_id === this.state.selectedEventId);
      if (found) return found;
    }
    const latestId = this._getLatestEventId();
    this.state.selectedEventId = latestId;
    return events.find(e => e.event_id === latestId) || null;
  },

  startActiveEventCallQueue() {
    const ev = this._getActiveEvent();
    if (!ev) {
      this.openEventFormModal(null);
      return;
    }
    this.startCallQueue(ev.event_id);
  },

  selectEvent(eventId) {
    this.state.selectedEventId = eventId;
    this.state.rosterFilterStatus = 'ALL';
    this.state.rosterSearch = '';
    this.render();
  },

  openEventInTab(eventId, targetTab = 'event-overview') {
    this.state.selectedEventId = eventId;
    if (targetTab === 'event-calls') {
      this.state.rosterFilterStatus = 'ALL';
      this.state.rosterSearch = '';
    }
    if (window.BookingUI) BookingUI.switchTab(targetTab);
    else this.render(targetTab);
  },

  jumpToCallsWithFilter(eventId, statusKey = 'ALL') {
    this.state.selectedEventId = eventId;
    this.state.rosterFilterStatus = statusKey || 'ALL';
    this.state.rosterSearch = '';
    if (window.BookingUI) BookingUI.switchTab('event-calls');
    else this.render('event-calls');
  },

  _renderCloudNoticeBanner() {
    if (EventsData.cloudAvailable !== false) return '';

    return `
      <div class="mb-4">
        <div class="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-amber-50/80 border border-amber-200/70 text-[11px] text-amber-900">
          <div class="flex items-center gap-2">
            <span class="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0"></span>
            <span>Đang lưu cục bộ trên trình duyệt. Khi lên online, chạy migration <code class="font-mono bg-amber-100/80 px-1 py-0.5 rounded">20261207090000_event_guest_rsvp.sql</code> để đồng bộ Supabase.</span>
          </div>
          <button type="button" onclick="EventsUI.retryCloudSync()" class="font-semibold text-amber-800 hover:text-amber-950 underline underline-offset-2 cursor-pointer">
            Thử kết nối lại
          </button>
        </div>
      </div>`;
  },

  _renderEventSelectorHeader(ev) {
    const latestId = this._getLatestEventId();
    const isLatest = ev.event_id === latestId;

    return `
      <div class="min-w-0 flex-1 space-y-1.5">
        <div class="flex flex-wrap items-center gap-2 min-w-0">
          <button type="button" onclick="BookingUI.switchTab('event-list')" title="Quay lại Danh sách sự kiện"
            class="hidden lg:inline-flex h-8 px-2.5 rounded-xl border border-slate-200/80 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium items-center gap-1 shrink-0 cursor-pointer">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
            <span>Danh sách</span>
          </button>
          <h1 class="text-lg lg:text-[21px] font-bold font-display text-slate-900 tracking-tight leading-snug truncate">${this._esc(ev.title)}</h1>
          ${isLatest ? `<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-medium bg-emerald-50 text-emerald-700 shrink-0">Mới nhất</span>` : ''}
        </div>
        <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
          <span class="font-mono text-slate-700">${this._fmtDateVn(ev.event_date)} • ${this._esc((ev.start_time || '').slice(0, 5))}–${this._esc((ev.end_time || '').slice(0, 5))}</span>
          <span class="truncate max-w-full">${this._esc(ev.location || 'Chưa cập nhật địa điểm')}</span>
        </div>
      </div>`;
  },

  _renderEmptyEventsState() {
    return `
      <div class="py-14 sm:py-16 px-4 text-center max-w-sm mx-auto">
        <div class="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center mb-3">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
        </div>
        <h4 class="text-sm font-semibold text-slate-900">Chưa có sự kiện nào</h4>
        <p class="text-xs text-slate-500 mt-1 leading-relaxed">
          Tạo sự kiện mới hoặc nhập danh sách khách từ Excel để bắt đầu gọi mời & tổng hợp thống kê.
        </p>
        <div class="mt-4 flex flex-wrap items-center justify-center gap-2">
          <button type="button" onclick="EventsUI.openEventFormModal(null)"
            class="h-9 px-3.5 rounded-xl text-xs font-medium bg-slate-900 hover:bg-slate-800 text-white shadow-2xs cursor-pointer transition-colors">
            + Tạo sự kiện mới
          </button>
          <button type="button" onclick="EventsUI.openGuestImportModal(null)"
            class="h-9 px-3.5 rounded-xl text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-800 cursor-pointer transition-colors">
            Nhập Excel
          </button>
        </div>
      </div>`;
  },

  async retryCloudSync() {
    EventsData.cloudAvailable = null;
    await EventsData.syncWithSupabase();
    this.render();
    if (window.Toast) {
      Toast.show(
        EventsData.cloudAvailable ? 'Đã kết nối đồng bộ Supabase!' : 'Bảng Supabase chưa sẵn sàng, tiếp tục dùng Local Mode.',
        EventsData.cloudAvailable ? 'success' : 'info'
      );
    }
  },

  _setPageHeader(title, subtitle = '', actionsHtml = '') {
    const titleEl = document.getElementById('page-main-title');
    const subEl = document.getElementById('page-main-subtitle');
    const mobileTitleEl = document.getElementById('mobile-page-main-title');
    const mobileModuleEl = document.getElementById('mobile-page-module');
    const actionsEl = document.getElementById('page-header-actions');
    if (titleEl && title !== null) titleEl.textContent = title;
    if (subEl && subtitle !== null) subEl.textContent = subtitle;
    if (mobileTitleEl && title !== null) mobileTitleEl.textContent = title;
    if (mobileModuleEl) mobileModuleEl.textContent = 'Sự kiện & Khách mời';
    if (actionsEl) {
      actionsEl.innerHTML = actionsHtml || '';
      const strip = document.getElementById('mobile-page-heading-strip');
      if (strip) {
        const hasMobileActions = Array.from(actionsEl.querySelectorAll('button, a')).some(el => !el.classList.contains('hidden'));
        strip.classList.toggle('hidden', !hasMobileActions);
        strip.classList.toggle('flex', hasMobileActions);
      }
    }
  },

  // ---------------------------------------------------------------------------
  // SCREEN 1: CHI TIẾT SỰ KIỆN (KPIs + Gọi mời & Điểm danh + Tổng hợp gọn cho Sếp)
  // ---------------------------------------------------------------------------
  _renderEventDetailPage() {
    const ev = this._getActiveEvent();
    if (!ev) {
      this._setPageHeader('Danh sách sự kiện', 'Tạo sự kiện mới để bắt đầu gọi mời & theo dõi thống kê.', '');
      return this._renderEmptyEventsState();
    }

    const sum = EventsData.getEventSummary(ev.event_id);
    const roster = EventsData.getEventRoster(ev.event_id);
    const queue = EventsData.getCallQueue(ev.event_id);
    const filteredRoster = this._getFilteredRoster(ev.event_id);
    const confirmRate = sum.totalInvited > 0 ? Math.round((sum.confirmedCount / sum.totalInvited) * 100) : 0;

    const isAdmin = this._isEventAdmin();
    const actionsHtml = `
      <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar w-full lg:w-auto lg:flex-wrap lg:gap-2">
        ${isAdmin ? `
          <button type="button" onclick="EventsUI.openPickGuestsModal('${this._esc(ev.event_id)}')"
            class="hidden lg:inline-flex h-9 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium items-center justify-center gap-1 transition-colors cursor-pointer whitespace-nowrap shrink-0">
            <span>+ Thêm khách</span>
          </button>
          <button type="button" onclick="EventsUI.openEventInviteDesigner('${this._esc(ev.event_id)}')"
            class="hidden lg:inline-flex h-9 px-3 rounded-xl bg-slate-100/80 hover:bg-slate-100 text-slate-700 hover:text-slate-900 font-medium text-xs items-center justify-center gap-1 transition-colors cursor-pointer whitespace-nowrap shrink-0">
            <span>Thiệp mời</span>
          </button>
          <button type="button" onclick="EventsData.openEventPrintReport('${this._esc(ev.event_id)}')"
            class="hidden lg:inline-flex h-9 px-3 rounded-xl bg-slate-100/80 hover:bg-slate-100 text-slate-700 hover:text-slate-900 font-medium text-xs items-center justify-center gap-1 transition-colors cursor-pointer whitespace-nowrap shrink-0">
            <span>Báo cáo A4</span>
          </button>
          <button type="button" onclick="EventsData.exportEventCsv('${this._esc(ev.event_id)}')"
            class="hidden lg:inline-flex h-9 px-3 rounded-xl bg-slate-100/80 hover:bg-slate-100 text-slate-700 hover:text-slate-900 font-medium text-xs items-center justify-center gap-1 transition-colors cursor-pointer whitespace-nowrap shrink-0">
            <span>Xuất CSV</span>
          </button>` : ''}
        ${queue.length > 0 ? `
          <button type="button" onclick="EventsUI.startCallQueue('${this._esc(ev.event_id)}')"
            class="hidden lg:inline-flex h-9 px-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold shadow-2xs items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0">
            <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
            <span>Gọi nhanh (${queue.length})</span>
          </button>` : ''}
      </div>`;

    const evMeta = `${this._fmtDateVn(ev.event_date)} • ${(ev.start_time || '').slice(0, 5)}–${(ev.end_time || '').slice(0, 5)} • ${ev.location || 'Chưa cập nhật địa điểm'}`;
    this._setPageHeader(ev.title, evMeta, actionsHtml);

    const statusFilters = [
      { key: 'ALL', label: 'Tất cả', count: roster.length, dot: '' },
      { key: 'CHUA_GOI', label: 'Chưa gọi', count: sum.notCalled, dot: 'bg-slate-400' },
      { key: 'HEN_GOI_LAI', label: 'Hẹn gọi lại', count: roster.filter(r => r.rsvp_status === 'HEN_GOI_LAI').length, dot: 'bg-amber-500' },
      { key: 'KHONG_NGHE_MAY', label: 'Không nghe', count: roster.filter(r => r.rsvp_status === 'KHONG_NGHE_MAY').length, dot: 'bg-orange-500' },
      { key: 'CAN_NHAC', label: 'Cân nhắc', count: sum.consideringCount, dot: 'bg-sky-500' },
      { key: 'THAM_GIA', label: 'Tham gia', count: sum.confirmedCount, dot: 'bg-emerald-500' },
      { key: 'TU_CHOI', label: 'Từ chối', count: sum.declinedCount, dot: 'bg-rose-500' }
    ];

    return `
      <div class="-mx-4 sm:-mx-6 border-t border-slate-100 overflow-hidden">
        <!-- Top 4 Editorial Split-Line KPIs (2x2 on Mobile matching Overview, 4 cols on Desktop) -->
        <div class="border-b border-slate-100 grid grid-cols-2 lg:grid-cols-4 [&>*:nth-child(odd)]:border-r [&>*:nth-child(-n+2)]:border-b lg:[&>*:nth-child(-n+2)]:border-b-0 lg:[&>*:not(:last-child)]:border-r [&>*]:border-slate-100">
          <!-- KPI 1 -->
          <div class="bg-white px-5 py-4 sm:p-5 flex flex-col justify-between">
            <div class="flex items-center justify-between gap-1.5 mb-2.5">
              <span class="text-xs font-medium text-slate-500 truncate">Tổng danh sách mời</span>
            </div>
            <div class="flex items-center justify-between gap-2">
              <p class="text-[26px] sm:text-[32px] font-semibold text-slate-900 font-display tabular-nums tracking-tight leading-none">${sum.totalInvited}</p>
              <span class="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-medium bg-slate-100 text-slate-700 whitespace-nowrap">khách mời</span>
            </div>
            <p class="text-[11px] text-slate-400 mt-3 truncate">Tổng số khách trong sự kiện</p>
          </div>

          <!-- KPI 2 -->
          <div class="bg-white px-5 py-4 sm:p-5 flex flex-col justify-between">
            <div class="flex items-center justify-between gap-1.5 mb-2.5">
              <span class="text-xs font-medium text-slate-500 truncate">Tiến độ gọi điện</span>
            </div>
            <div class="flex items-center justify-between gap-2">
              <p class="text-[26px] sm:text-[32px] font-semibold text-slate-900 font-display tabular-nums tracking-tight leading-none">${sum.contactRate}%</p>
              <span class="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-medium ${sum.notCalled === 0 && sum.totalInvited > 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-800'} whitespace-nowrap">${sum.contacted}/${sum.totalInvited} đã gọi</span>
            </div>
            <div class="mt-3 space-y-1.5">
              ${this._renderSegmentedFunnelBarHtml(sum)}
              <p class="text-[11px] text-slate-400 truncate">${sum.notCalled ? `Còn ${sum.notCalled} khách chưa gọi` : 'Đã gọi xong vòng đầu'}</p>
            </div>
          </div>

          <!-- KPI 3 -->
          <div class="bg-white px-5 py-4 sm:p-5 flex flex-col justify-between">
            <div class="flex items-center justify-between gap-1.5 mb-2.5">
              <span class="text-xs font-medium text-slate-500 truncate">Dự kiến có mặt</span>
            </div>
            <div class="flex items-center justify-between gap-2">
              <p class="text-[26px] sm:text-[32px] font-semibold text-emerald-700 font-display tabular-nums tracking-tight leading-none">${sum.expectedHeadcount}</p>
              <span class="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-medium bg-emerald-50 text-emerald-700 whitespace-nowrap">${sum.confirmedCount} + ${sum.companionCount} đi kèm</span>
            </div>
            <div class="mt-3 space-y-1.5">
              <div class="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div class="h-full bg-emerald-500 rounded-full transition-colors duration-300" style="width: ${confirmRate}%"></div>
              </div>
              <p class="text-[11px] text-slate-400 truncate">${confirmRate}% danh sách xác nhận đi${sum.delegateCount ? ` • ${sum.delegateCount} đi thay` : ''}</p>
            </div>
          </div>

          <!-- KPI 4 -->
          <div class="bg-white px-5 py-4 sm:p-5 flex flex-col justify-between">
            <div class="flex items-center justify-between gap-1.5 mb-2.5">
              <span class="text-xs font-medium text-slate-500 truncate">Hẹn gọi &amp; Cân nhắc</span>
            </div>
            <div class="flex items-center justify-between gap-2">
              <p class="text-[26px] sm:text-[32px] font-semibold text-slate-900 font-display tabular-nums tracking-tight leading-none">${sum.callbackCount + sum.consideringCount}</p>
              <span class="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-medium ${sum.dueCallbacks > 0 ? 'bg-amber-50 text-amber-800' : 'bg-slate-100 text-slate-600'} whitespace-nowrap">${sum.dueCallbacks ? `${sum.dueCallbacks} đến giờ gọi` : `Từ chối: ${sum.declinedCount}`}</span>
            </div>
            <p class="text-[11px] text-slate-400 mt-3 truncate">${sum.declinedCount} từ chối • ${sum.notCalled} chưa gọi</p>
          </div>
        </div>

        <!-- Underline Filter Tabs + Search -->
        <div class="px-5 sm:px-6 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-2">
          <div class="flex items-center gap-4 lg:gap-5 overflow-x-auto no-scrollbar pt-1 lg:pt-0">
            ${statusFilters.map(c => {
              const isActive = this.state.rosterFilterStatus === c.key;
              return `
                <button type="button" onclick="EventsUI.setRosterFilter('${c.key}')"
                  class="${isActive ? 'min-h-[44px] lg:min-h-0 py-2.5 lg:py-3.5 text-xs font-semibold text-slate-900 border-b-2 border-slate-900' : 'min-h-[44px] lg:min-h-0 py-2.5 lg:py-3.5 text-xs font-medium text-slate-500 hover:text-slate-900 border-b-2 border-transparent'} whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5 transition-colors">
                  ${c.dot ? `<span class="w-1.5 h-1.5 rounded-full ${c.dot}"></span>` : ''}
                  <span>${c.label}</span>
                  <span class="${isActive ? 'text-[11px] font-display font-semibold text-slate-900' : 'text-[11px] font-display text-slate-400'}">${c.count}</span>
                </button>`;
            }).join('')}
          </div>

          <div class="flex items-center gap-2 pb-3 lg:py-2 w-full lg:w-auto shrink-0">
            <div class="relative flex-1 lg:w-64">
              <input id="events-roster-search" type="text" value="${this._esc(this.state.rosterSearch)}" oninput="EventsUI.setRosterSearch(this.value)"
                placeholder="Tìm tên khách, người đi thay, SĐT..."
                class="w-full h-9 text-sm sm:text-xs bg-slate-100/80 border border-transparent hover:bg-slate-100 rounded-xl pl-8 pr-3 text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10">
              <svg class="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            </div>
            ${isAdmin ? `
              <button type="button" onclick="EventsUI.openPickGuestsModal('${this._esc(ev.event_id)}')"
                class="lg:hidden h-9 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white text-xs font-medium inline-flex items-center justify-center gap-1 shadow-2xs transition-colors cursor-pointer whitespace-nowrap shrink-0">
                <span>+ Thêm khách</span>
              </button>` : ''}
          </div>
        </div>

        <div id="events-roster-list-slot">
          ${this._renderRosterTable(ev, filteredRoster)}
        </div>

        <!-- Compact Executive Summary Below Roster (Optimized Hình 2: No redundant 6-status list, no 0-count bloat) -->
        ${(sum.groupStats.length > 0 || sum.declinedCount > 0 || sum.specialPrepNotes.length > 0) ? `
          <div class="border-t border-slate-200/80 grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-100 bg-slate-50/30">
            <!-- Left: Group Progress & Decline Reasons (only when declined > 0) -->
            <div class="lg:col-span-5 px-5 py-4 sm:p-6 space-y-5">
              ${sum.groupStats.length ? `
                <div>
                  <p class="text-xs font-semibold text-slate-700 mb-3">Tỷ lệ tham gia theo nhóm khách</p>
                  <div class="space-y-3">
                    ${sum.groupStats.map(g => {
                      const gPct = g.total ? Math.round((g.confirmed / g.total) * 100) : 0;
                      return `
                        <div class="text-xs">
                          <div class="flex items-center justify-between text-slate-700 mb-1">
                            <span class="font-medium">${this._esc(g.label)}</span>
                            <span class="font-semibold text-slate-900 font-display tabular-nums">${g.confirmed}/${g.total} <span class="text-slate-400 font-normal">(${gPct}%)</span></span>
                          </div>
                          <div class="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div class="h-full bg-emerald-500 rounded-full transition-colors duration-300" style="width:${gPct}%"></div>
                          </div>
                        </div>`;
                    }).join('')}
                  </div>
                </div>` : ''}

              ${sum.declinedCount > 0 ? `
                <div class="${sum.groupStats.length ? 'pt-4 border-t border-slate-100' : ''}">
                  <p class="text-xs font-semibold text-slate-700 mb-2.5">Lý do từ chối (${sum.declinedCount})</p>
                  <div class="space-y-2">
                    ${sum.declineReasons.map(item => {
                      const pct = sum.declinedCount ? Math.round((item.count / sum.declinedCount) * 100) : 0;
                      return `
                        <div class="text-xs">
                          <div class="flex items-center justify-between text-slate-700 mb-1">
                            <span>${this._esc(item.label)}</span>
                            <span class="font-semibold font-display tabular-nums">${item.count} (${pct}%)</span>
                          </div>
                          <div class="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div class="h-full bg-rose-500 rounded-full" style="width:${pct}%"></div>
                          </div>
                        </div>`;
                    }).join('')}
                  </div>
                </div>` : ''}
            </div>

            <!-- Right: Special Prep Notes, Companions & Delegates -->
            <div class="lg:col-span-7 px-5 py-4 sm:p-6">
              <div class="flex items-center justify-between gap-2 mb-3">
                <p class="text-xs font-semibold text-slate-700">Lưu ý hậu cần, người đi thay &amp; ý kiến khách</p>
                <span class="px-2 py-0.5 rounded-md bg-white border border-slate-200/80 text-[11px] font-semibold text-slate-700 font-display">${sum.specialPrepNotes.length} ghi nhận</span>
              </div>

              ${sum.specialPrepNotes.length ? `
                <div class="divide-y divide-slate-100 border-t border-slate-100 max-h-[360px] overflow-y-auto pr-1">
                  ${sum.specialPrepNotes.map(r => {
                    const grp = EventsData.getGuestGroupLabel(r.guest);
                    return `
                      <div class="py-3 text-xs">
                        <div class="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span class="font-semibold text-slate-900">${this._esc(EventsData.getGuestDisplayName(r.guest))}</span>
                          ${grp ? `<span class="text-slate-400">• ${this._esc(grp)}</span>` : ''}
                          ${r.guest.company ? `<span class="text-slate-400">• ${this._esc(r.guest.company)}</span>` : ''}
                          ${r.delegate_name && r.rsvp_status === 'THAM_GIA' ? `<span class="text-sky-700 font-medium">• Đi thay: ${this._esc(r.delegate_name)}${r.delegate_contact ? ` (${this._esc(r.delegate_contact)})` : ''}</span>` : ''}
                          ${r.companion_count > 0 && r.rsvp_status === 'THAM_GIA' ? `<span class="text-emerald-700 font-medium">• +${r.companion_count} đi kèm</span>` : ''}
                        </div>
                        ${r.feedback_summary ? `<p class="text-slate-700 mt-1.5 leading-relaxed">${this._esc(r.feedback_summary)}</p>` : ''}
                      </div>`;
                  }).join('')}
                </div>` : `
                <p class="text-xs text-slate-400 py-6 border-t border-slate-100">Chưa có ghi nhận lưu ý hậu cần hoặc người đi thay nào.</p>`}
            </div>
          </div>` : ''}
      </div>`;
  },

  _getFilteredRoster(eventId) {
    const roster = EventsData.getEventRoster(eventId);
    const qNorm = this._normSearch(this.state.rosterSearch);
    const filtered = roster.filter(r => {
      if (this.state.rosterFilterStatus !== 'ALL' && r.rsvp_status !== this.state.rosterFilterStatus) return false;
      if (!qNorm) return true;
      const cfText = EventsData.normalizeCustomFields(r.guest.custom_fields).map(cf => `${cf.key} ${cf.value}`).join(' ');
      const hay = this._normSearch(`${r.guest.full_name} ${r.guest.company} ${r.guest.phone} ${r.guest.tier} ${r.delegate_name} ${r.delegate_contact} ${r.feedback_summary} ${cfText}`);
      return hay.includes(qNorm);
    });

    const getPriority = (r) => {
      const hasCb = !!(r.callback_at && r.rsvp_status !== 'THAM_GIA' && r.rsvp_status !== 'TU_CHOI');
      if (hasCb) return 0;
      if (r.rsvp_status === 'HEN_GOI_LAI') return 1;
      if (r.rsvp_status === 'CHUA_GOI' || r.rsvp_status === 'KHONG_NGHE_MAY' || r.rsvp_status === 'CAN_NHAC') return 2;
      return 3;
    };

    return filtered.sort((a, b) => {
      const pa = getPriority(a);
      const pb = getPriority(b);
      if (pa !== pb) return pa - pb;
      if (pa === 0) {
        return new Date(a.callback_at).getTime() - new Date(b.callback_at).getTime();
      }
      return 0;
    });
  },

  // ---------------------------------------------------------------------------
  // SCREEN 3: DANH SÁCH SỰ KIỆN (Matching #panel-approval Flush List)
  // ---------------------------------------------------------------------------
  _renderEventListPage() {
    const events = [...EventsData.events].sort((a, b) => String(b.event_date || '').localeCompare(String(a.event_date || '')));
    const latestId = this._getLatestEventId();

    const isAdmin = this._isEventAdmin();
    const createBtnHtml = isAdmin ? `
      <button type="button" onclick="EventsUI.openEventFormModal(null)"
        class="hidden lg:inline-flex h-9 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white text-xs font-medium shadow-2xs items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0 whitespace-nowrap">
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>
        <span>Tạo sự kiện mới</span>
      </button>` : '';

    this._setPageHeader(
      `Danh sách sự kiện (${events.length})`,
      isAdmin ? 'Tạo mới, theo dõi tiến độ và bấm vào từng sự kiện để gọi mời & xem thống kê.' : 'Bấm vào từng sự kiện để gọi điện mời khách và cập nhật kết quả.',
      createBtnHtml
    );

    if (!events.length) {
      return `<div class="-mx-4 sm:-mx-6 border-t border-slate-100 overflow-hidden">${this._renderEmptyEventsState()}</div>`;
    }

    const rowsHtml = events.map(ev => {
      const sum = EventsData.getEventSummary(ev.event_id);
      const queue = EventsData.getCallQueue(ev.event_id);
      const dParts = String(ev.event_date || '').split('-');
      const dayNum = dParts[2] || '--';
      const monthLabel = dParts[1] ? `Th${parseInt(dParts[1], 10)}` : '--';

      return `
        <div onclick="EventsUI.openEventInTab('${this._esc(ev.event_id)}', 'event-calls')" class="px-5 sm:px-6 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3 lg:gap-4 hover:bg-slate-50/70 active:bg-slate-100/70 transition-colors cursor-pointer">
          <div class="flex items-center justify-between gap-3 min-w-0 flex-1">
            <div class="flex items-start gap-3.5 min-w-0 flex-1">
              <div class="w-11 h-11 rounded-xl bg-slate-100/90 border border-slate-200/60 flex flex-col items-center justify-center shrink-0">
                <span class="text-[10px] font-semibold uppercase tracking-wider text-slate-400 leading-none">${monthLabel}</span>
                <span class="text-base font-semibold text-slate-900 font-display leading-tight mt-0.5">${dayNum}</span>
              </div>
              <div class="min-w-0 flex-1">
                <div class="flex flex-wrap items-center gap-1.5">
                  ${ev.event_id === latestId ? `<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-medium bg-emerald-50 text-emerald-700">Mới nhất</span>` : ''}
                  <span class="text-[11px] font-mono text-slate-400">${this._esc((ev.start_time || '').slice(0, 5))}–${this._esc((ev.end_time || '').slice(0, 5))}</span>
                  ${sum.dueCallbacks > 0 ? `<span class="hidden lg:inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-medium bg-amber-50 text-amber-800">${sum.dueCallbacks} hẹn đến giờ</span>` : ''}
                </div>
                <h3 class="text-[14px] font-semibold text-slate-900 mt-1 truncate">${this._esc(ev.title)}</h3>
                <p class="text-xs text-slate-500 mt-0.5 truncate">${this._esc(ev.location || 'Chưa cập nhật địa điểm')}</p>
                ${sum.totalInvited > 0 ? `<div class="mt-2 max-w-[260px]">${this._renderSegmentedFunnelBarHtml(sum)}</div>` : ''}
              </div>
            </div>
            <svg class="w-4 h-4 text-slate-300 shrink-0 lg:hidden" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
          </div>

          <div class="flex lg:hidden items-center justify-end gap-2 pt-1">
            ${isAdmin ? `
              <button type="button" onclick="event.stopPropagation(); EventsUI.openEventFormModal('${this._esc(ev.event_id)}')"
                class="h-9 px-3 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                <span>Sửa</span>
              </button>` : ''}
            <button type="button" onclick="event.stopPropagation(); EventsUI.openEventInTab('${this._esc(ev.event_id)}', 'event-calls')"
              class="h-9 px-3.5 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white shadow-2xs transition-colors cursor-pointer whitespace-nowrap">
              Gọi mời${queue.length ? ` (${queue.length})` : ''} →
            </button>
          </div>

          <div class="hidden lg:flex items-center justify-end gap-6 shrink-0">
            <div class="flex items-center gap-5 text-xs">
              <div>
                <div class="text-[10.5px] text-slate-400">Danh sách</div>
                <div class="font-semibold text-slate-900 font-display tabular-nums">${sum.totalInvited}</div>
              </div>
              <div>
                <div class="text-[10.5px] text-slate-400">Đã gọi</div>
                <div class="font-semibold text-slate-900 font-display tabular-nums">${sum.contactRate}%</div>
              </div>
              <div>
                <div class="text-[10.5px] text-slate-400">Chắc chắn</div>
                <div class="font-semibold text-emerald-700 font-display tabular-nums">${sum.expectedHeadcount}</div>
              </div>
            </div>

            <div class="flex items-center gap-1.5 shrink-0" onclick="event.stopPropagation()">
              ${isAdmin ? `
                <button type="button" onclick="EventsUI.openEventFormModal('${this._esc(ev.event_id)}')"
                  class="w-8 h-8 rounded-xl bg-slate-100/80 hover:bg-slate-200/70 text-slate-600 hover:text-slate-900 inline-flex items-center justify-center transition-colors cursor-pointer" title="Sửa sự kiện" aria-label="Sửa sự kiện">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                </button>` : ''}
              <button type="button" onclick="EventsUI.openEventInTab('${this._esc(ev.event_id)}', 'event-calls')"
                class="h-8 px-3 rounded-xl text-xs font-medium bg-slate-900 hover:bg-slate-800 text-white shadow-2xs transition-colors cursor-pointer whitespace-nowrap">
                Gọi mời${queue.length ? ` (${queue.length})` : ''} →
              </button>
            </div>
          </div>
        </div>`;
    }).join('');

    return `<div class="-mx-4 sm:-mx-6 border-t border-slate-100 overflow-hidden"><div class="divide-y divide-slate-100">${rowsHtml}</div></div>`;
  },

  _renderNetworkErrorState(message = 'Không thể tải dữ liệu sự kiện.', retryExpr = 'EventsData.init().then(() => EventsUI.render())') {
    return `
      <div class="py-10 px-4 text-center">
        <p class="text-xs font-medium text-rose-600 mb-2">${this._esc(message)}</p>
        <button type="button" onclick="${retryExpr}" class="h-8 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium transition-colors cursor-pointer">
          Thử lại
        </button>
      </div>
    `;
  },

  /** Segmented multi-status progress bar for quick event health scanning */
  _renderSegmentedFunnelBarHtml(sum) {
    const total = Number(sum?.totalInvited || 0);
    if (!total) {
      return '<div class="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden"></div>';
    }
    const pct = (count) => Math.max(0, Math.round((Number(count || 0) / total) * 1000) / 10);
    const segments = [
      { label: 'Chắc chắn', count: sum.confirmedCount || 0, cls: 'bg-emerald-500' },
      { label: 'Hẹn gọi lại', count: sum.callbackCount || 0, cls: 'bg-amber-400' },
      { label: 'Cân nhắc', count: sum.consideringCount || 0, cls: 'bg-sky-400' },
      { label: 'Từ chối', count: sum.declinedCount || 0, cls: 'bg-rose-400/75' }
    ].filter(s => s.count > 0);
    const tooltip = `Chắc chắn: ${sum.confirmedCount || 0} · Hẹn gọi: ${sum.callbackCount || 0} · Cân nhắc: ${sum.consideringCount || 0} · Từ chối: ${sum.declinedCount || 0} · Chưa gọi: ${sum.notCalled || 0}`;

    return `
      <div class="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden flex gap-px" title="${this._esc(tooltip)}">
        ${segments.map(s => `<div class="h-full ${s.cls} transition-opacity duration-200" style="width: ${pct(s.count)}%"></div>`).join('')}
      </div>
    `;
  },

  openEventInviteDesigner(eventId) {
    if (!this._isEventAdmin()) return;
    this.state.selectedEventId = eventId;
    this.state.inviteEventId = eventId;
    this.state.inviteDraft = EventsData.getEventInviteTemplate(eventId);
    this.state.invitePreviewGuestId = '__SAMPLE__';
    if (window.BookingUI) BookingUI.switchTab('event-invite');
    else this.render('event-invite', true);
  },

  _renderEventInvitePage() {
    const ev = this._getActiveEvent();
    if (!ev) {
      this._setPageHeader('Thiết kế thiệp mời', 'Chưa có sự kiện nào được chọn.', '');
      return `<div class="py-12 text-center text-xs text-slate-500">Vui lòng chọn một sự kiện từ Danh sách sự kiện.</div>`;
    }

    if (this.state.inviteEventId !== ev.event_id || !this.state.inviteDraft) {
      this.state.inviteEventId = ev.event_id;
      this.state.inviteDraft = EventsData.getEventInviteTemplate(ev.event_id);
    }
    const tpl = this.state.inviteDraft;
    const roster = EventsData.getEventRoster(ev.event_id);
    const expMap = EventsData.getInviteExportedMap(ev.event_id);
    const unexportedCount = roster.filter(r => !expMap[r.id]).length;
    const exportedCount = roster.length - unexportedCount;
    const scope = this.state.inviteExportScope || 'unexported';
    const targetCount = scope === 'all' ? roster.length : unexportedCount;
    const paperMm = EventsData.getPaperDimensionsMm(tpl.paperSize, tpl.orientation, tpl.customW, tpl.customH);

    const actionsHtml = `
      <div class="flex flex-wrap items-center gap-2 w-full lg:w-auto">
        <button type="button" onclick="EventsUI.saveInviteTemplate()"
          class="h-8 lg:h-9 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs inline-flex items-center justify-center gap-1.5 shadow-2xs transition-colors cursor-pointer whitespace-nowrap">
          <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
          </svg>
          <span>Lưu mẫu</span>
        </button>
      </div>`;

    this._setPageHeader(
      'Thiết kế thiệp mời',
      `${ev.title} • Khổ ${paperMm.w} × ${paperMm.h} mm (${tpl.orientation === 'portrait' ? 'Dọc' : 'Ngang'})`,
      actionsHtml
    );

    const useSplitBg = Boolean(tpl.leftBgDataUrl || tpl.rightBgDataUrl);
    const leftBgSrc = tpl.leftBgDataUrl || '';
    const rightBgSrc = tpl.rightBgDataUrl || '';
    const fullBgSrc = tpl.bgDataUrl || '';

    return `
      <div class="-mx-4 sm:-mx-6 border-t border-slate-100">
        <div class="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
          <!-- Left: Sticky Fabric.js Canvas Workspace -->
          <div class="lg:col-span-7 xl:col-span-8 p-3 sm:p-5 bg-slate-100/70 flex items-start justify-center lg:sticky lg:top-4 lg:self-start">
            <div class="w-full flex items-center justify-center overflow-hidden">
              <div id="invite-fabric-stage" class="relative overflow-hidden rounded-xl border border-slate-200 shadow-sm"
                style="aspect-ratio: ${paperMm.w} / ${paperMm.h}; width: min(100%, calc((100vh - 210px) * ${paperMm.w} / ${paperMm.h})); background-color: ${this._esc(tpl.bgColor || '#051129')};">
                ${useSplitBg ? `
                  ${leftBgSrc ? `<img src="${this._esc(leftBgSrc)}" alt="" class="absolute top-0 left-0 w-1/2 h-full object-cover object-left pointer-events-none">` : ''}
                  ${rightBgSrc ? `<img src="${this._esc(rightBgSrc)}" alt="" class="absolute top-0 left-1/2 w-1/2 h-full object-cover object-right pointer-events-none">` : ''}
                ` : (fullBgSrc ? `<img src="${this._esc(fullBgSrc)}" alt="" class="absolute inset-0 w-full h-full object-cover pointer-events-none">` : '')}
                <div class="absolute inset-0 z-10">
                  <canvas id="invite-fabric-canvas"></canvas>
                </div>
              </div>
            </div>
          </div>

          <!-- Right: Paper + Background + Object Inspector (No inner scroll) -->
          <div class="lg:col-span-5 xl:col-span-4 p-3.5 sm:p-4 space-y-3.5 text-xs bg-white">
            <!-- 1. Paper Size & Orientation (Photoshop-style icon cards) -->
            <div class="space-y-2.5">
              <div class="flex items-center justify-between">
                <span class="font-semibold text-slate-900">1. Khổ giấy &amp; Chiều giấy</span>
                <span class="text-[11px] font-mono text-slate-500">${paperMm.w} × ${paperMm.h} mm</span>
              </div>
              <div class="grid grid-cols-3 gap-1.5">
                ${[
                  { key: 'A4', name: 'A4', dim: '297×210', icon: '<rect x="5" y="2.5" width="14" height="19" rx="1.5"/>' },
                  { key: 'A5', name: 'A5', dim: '210×148', icon: '<rect x="6" y="4" width="12" height="16" rx="1.5"/>' },
                  { key: 'A6', name: 'A6', dim: '148×105', icon: '<rect x="7" y="5.5" width="10" height="13" rx="1.5"/>' },
                  { key: 'SQ15', name: 'Vuông', dim: '150×150', icon: '<rect x="5" y="5" width="14" height="14" rx="1.5"/>' },
                  { key: 'DL', name: 'Thiệp dài', dim: '200×100', icon: '<rect x="3" y="7" width="18" height="10" rx="1.5"/>' },
                  { key: 'CUSTOM', name: 'Tùy chỉnh', dim: `${Number(tpl.customW) || 297}×${Number(tpl.customH) || 210}`, icon: '<rect x="5" y="4" width="14" height="16" rx="1.5" stroke-dasharray="3 2"/>' }
                ].map(p => {
                  const isActive = tpl.paperSize === p.key;
                  return `
                    <button type="button" onclick="EventsUI.setPaperOption('paperSize', '${p.key}')"
                      class="flex flex-col items-center justify-center gap-1 py-2 px-1.5 rounded-xl border text-center transition-colors cursor-pointer ${isActive ? 'border-slate-900 bg-slate-900/5 ring-1 ring-slate-900 text-slate-900' : 'border-slate-200 bg-slate-50/60 text-slate-600 hover:bg-slate-100 hover:text-slate-900'}">
                      <svg class="w-5 h-5 shrink-0 ${isActive ? 'text-slate-900' : 'text-slate-400'}" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
                        ${p.icon}
                      </svg>
                      <span class="text-[11px] font-semibold leading-tight">${p.name}</span>
                      <span class="text-[10px] font-mono text-slate-400 leading-none">${p.dim}</span>
                    </button>`;
                }).join('')}
              </div>

              <div class="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100">
                <button type="button" onclick="EventsUI.setPaperOption('orientation', 'landscape')"
                  class="h-8 rounded-lg text-[11px] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${tpl.orientation !== 'portrait' ? 'bg-white text-slate-900 shadow-2xs font-semibold' : 'text-slate-500 hover:text-slate-900'}" title="Khổ ngang (Landscape)">
                  <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                    <rect x="3" y="6" width="18" height="12" rx="2"/>
                  </svg>
                  <span>Ngang</span>
                </button>
                <button type="button" onclick="EventsUI.setPaperOption('orientation', 'portrait')"
                  class="h-8 rounded-lg text-[11px] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${tpl.orientation === 'portrait' ? 'bg-white text-slate-900 shadow-2xs font-semibold' : 'text-slate-500 hover:text-slate-900'}" title="Khổ dọc (Portrait)">
                  <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                    <rect x="6" y="3" width="12" height="18" rx="2"/>
                  </svg>
                  <span>Dọc</span>
                </button>
              </div>

              ${tpl.paperSize === 'CUSTOM' ? `
                <div class="grid grid-cols-2 gap-2 bg-slate-50/80 rounded-xl p-2.5 border border-slate-200/70">
                  <div>
                    <label class="block text-[10px] text-slate-500 mb-1">Rộng (mm)</label>
                    <input type="number" min="50" max="600" value="${paperMm.w}" onchange="EventsUI.setPaperOption('customW', parseFloat(this.value)||297)" class="w-full h-8 rounded-lg border border-slate-200 bg-white px-2 text-xs font-mono">
                  </div>
                  <div>
                    <label class="block text-[10px] text-slate-500 mb-1">Cao (mm)</label>
                    <input type="number" min="50" max="600" value="${paperMm.h}" onchange="EventsUI.setPaperOption('customH', parseFloat(this.value)||210)" class="w-full h-8 rounded-lg border border-slate-200 bg-white px-2 text-xs font-mono">
                  </div>
                </div>` : ''}

              ${(() => {
                const imp = EventsData.computeA4Imposition(paperMm.w, paperMm.h);
                return `
                  <div class="rounded-xl bg-slate-50 border border-slate-200/70 px-2.5 py-2 text-[11px] text-slate-600 flex items-center justify-between gap-2">
                    <span>Xuất PDF trên giấy in:</span>
                    <span class="font-semibold text-slate-900">${imp.fitsA4 ? `${imp.perSheet} thiệp / tờ ${imp.label} (${imp.cols}×${imp.rows})` : `1 thiệp / trang (${imp.sheetW}×${imp.sheetH}mm)`}</span>
                  </div>`;
              })()}

              <div class="grid grid-cols-2 gap-2 pt-0.5">
                <button type="button" onclick="EventsUI.openInviteFullPreview()" class="min-h-[34px] px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors">
                  <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4"/>
                  </svg>
                  <span>Xem toàn màn hình</span>
                </button>
                <button type="button" onclick="EventsUI.fabricResetDefaultLayout()" class="min-h-[34px] px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors">
                  <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3 12a9 9 0 103-6.7L3 8m0-5v5h5"/>
                  </svg>
                  <span>Đặt lại bố cục</span>
                </button>
              </div>
            </div>

            <!-- 2. Background Color & Images -->
            <div class="pt-4 border-t border-slate-100 space-y-2.5">
              <div class="flex items-center justify-between">
                <span class="font-semibold text-slate-900">2. Nền thiệp sự kiện</span>
                <label class="inline-flex items-center gap-1.5 cursor-pointer">
                  <span class="text-[11px] text-slate-500">Màu nền:</span>
                  <input type="color" value="${this._esc(tpl.bgColor || '#051129')}" oninput="EventsUI.setInviteBgColor(this.value)" class="w-7 h-7 rounded cursor-pointer border-0 bg-transparent p-0">
                </label>
              </div>
              <div class="grid grid-cols-2 gap-2">
                <label class="min-h-[36px] px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium inline-flex items-center justify-center text-center cursor-pointer">
                  <span>${tpl.leftBgDataUrl ? '✓ Đổi mặt trái' : 'Tải mặt trái'}</span>
                  <input type="file" accept="image/*" onchange="EventsUI.handleInviteBgUpload(this, 'left')" class="hidden">
                </label>
                <label class="min-h-[36px] px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium inline-flex items-center justify-center text-center cursor-pointer">
                  <span>${tpl.rightBgDataUrl ? '✓ Đổi mặt phải' : 'Tải mặt phải'}</span>
                  <input type="file" accept="image/*" onchange="EventsUI.handleInviteBgUpload(this, 'right')" class="hidden">
                </label>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <label class="min-h-[34px] px-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium inline-flex items-center cursor-pointer text-[11px]">
                  <span>Hoặc tải 1 ảnh full...</span>
                  <input type="file" accept="image/*" onchange="EventsUI.handleInviteBgUpload(this, 'full')" class="hidden">
                </label>
                ${(tpl.bgDataUrl || tpl.leftBgDataUrl || tpl.rightBgDataUrl) ? `
                  <button type="button" onclick="EventsUI.resetInviteBg()" class="min-h-[34px] px-2.5 rounded-xl text-[11px] text-rose-600 hover:bg-rose-50 cursor-pointer">Xóa ảnh nền</button>` : ''}
              </div>
            </div>

            <!-- 3. Selected Object Inspector -->
            <div class="pt-4 border-t border-slate-100 space-y-3" id="invite-fabric-inspector">
              <div class="text-slate-400 text-[11px]">Chọn một chữ trên thiệp để chỉnh thuộc tính.</div>
            </div>
          </div>
        </div>

        <!-- Bottom Bar: Export Scope & Output Actions -->
        <div class="sticky bottom-0 z-20 px-5 sm:px-6 py-3 border-t border-slate-200 bg-white/95 backdrop-blur-sm flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs">
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-slate-500 font-medium">Phạm vi xuất:</span>
            <select onchange="EventsUI.setInviteExportScope(this.value)" class="h-8 lg:h-9 rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-xs text-slate-800 font-medium">
              <option value="unexported" ${scope === 'unexported' ? 'selected' : ''}>Chưa xuất thiệp (${unexportedCount})</option>
              <option value="all" ${scope === 'all' ? 'selected' : ''}>Tất cả khách (${roster.length})</option>
            </select>
            ${exportedCount > 0 ? `
              <button type="button" onclick="EventsUI.resetExportedFlags()" class="h-8 lg:h-9 px-2.5 rounded-xl text-[11px] text-slate-500 hover:text-rose-600 hover:bg-rose-50 cursor-pointer transition-colors" title="Đánh dấu lại toàn bộ là chưa xuất">
                Đặt lại (${exportedCount} đã xuất)
              </button>` : ''}
          </div>
          <div class="grid grid-cols-3 sm:flex sm:flex-wrap items-center gap-2">
            <button type="button" onclick="EventsUI.downloadPreviewInviteImage()"
              class="h-8 lg:h-9 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium text-xs inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap">
              <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V4"/>
              </svg>
              <span>Tải ảnh mẫu</span>
            </button>
            <button type="button" onclick="EventsUI.downloadAllInvitesZip(this)"
              class="h-8 lg:h-9 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium text-xs inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap">
              <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10"/>
              </svg>
              <span>Tải ZIP (${targetCount})</span>
            </button>
            <button type="button" onclick="EventsUI.printInvitesFromDesigner(this)"
              class="h-8 lg:h-9 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium shadow-2xs inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap">
              <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 9V4h12v5M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2M6 14h12v6H6v-6z"/>
              </svg>
              <span>Xuất PDF (${targetCount})</span>
            </button>
          </div>
        </div>
      </div>`;
  },

  async _bindInviteCanvasDrag() {
    const canvasEl = document.getElementById('invite-fabric-canvas');
    const stageEl = document.getElementById('invite-fabric-stage');
    if (!canvasEl || !stageEl || !this.state.inviteDraft) return;

    if (this.state._fabricCanvas) {
      try { this.state._fabricCanvas.dispose(); } catch (_) {}
      this.state._fabricCanvas = null;
    }

    let fabric;
    try {
      fabric = await EventsData._ensureFabric();
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
    } catch (err) {
      if (window.Toast) Toast.show(err.message || 'Không nạp được Fabric.js.', 'error');
      return;
    }

    const tpl = this.state.inviteDraft;
    const paperMm = EventsData.getPaperDimensionsMm(tpl.paperSize, tpl.orientation, tpl.customW, tpl.customH);
    const PX = 3.5;
    const W = Math.round(paperMm.w * PX);
    const H = Math.round(paperMm.h * PX);

    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    try {
      if (document.fonts && document.fonts.ready) {
        await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 800))]);
      }
    } catch (_) {}
    if (!document.getElementById('invite-fabric-canvas')) return;

    const fc = new fabric.Canvas(canvasEl, {
      width: W,
      height: H,
      backgroundColor: null,
      preserveObjectStacking: true
    });
    this.state._fabricCanvas = fc;

    const fitStage = () => {
      const sw = stageEl.clientWidth;
      if (!sw || sw < 20) return;
      const zoom = sw / W;
      const sh = Math.round(H * zoom);
      fc.setDimensions({ width: sw, height: sh });
      fc.setZoom(zoom);
      fc.calcOffset();
      fc.renderAll();
    };
    fitStage();
    if (!this._fabricResizeBound) {
      this._fabricResizeBound = true;
      window.addEventListener('resize', () => {
        if (window.BookingUI?.activeTab === 'event-invite' && this.state._fabricCanvas) {
          const st = document.getElementById('invite-fabric-stage');
          const curTpl = this.state.inviteDraft;
          if (st && curTpl && st.clientWidth > 20) {
            const pm = EventsData.getPaperDimensionsMm(curTpl.paperSize, curTpl.orientation, curTpl.customW, curTpl.customH);
            const w0 = Math.round(pm.w * 3.5);
            const h0 = Math.round(pm.h * 3.5);
            const sw = st.clientWidth;
            const zoom = sw / w0;
            const sh = Math.round(h0 * zoom);
            this.state._fabricCanvas.setDimensions({ width: sw, height: sh });
            this.state._fabricCanvas.setZoom(zoom);
            this.state._fabricCanvas.calcOffset();
            this.state._fabricCanvas.renderAll();
          }
        }
      });
    }

    const finalizeLoad = () => {
      fc.backgroundColor = null;
      if (fabric.util?.clearFabricFontCache) {
        try { fabric.util.clearFabricFontCache(); } catch (_) {}
      }
      EventsData.migrateLegacySalutationObject(fc);
      const objs = fc.getObjects();
      const hasRoles = ['static', 'name', 'title'].every(r => objs.some(o => o.dataRole === r));
      if (!hasRoles) {
        fc.clear();
        EventsData._buildDefaultFabricObjects(paperMm).forEach(spec => {
          const { type, text, ...opts } = spec;
          fc.add(new fabric.Textbox(text || '', opts));
        });
      }
      const curObjs = fc.getObjects();
      curObjs.forEach(o => {
        if (o.type === 'textbox' || o.type === 'i-text' || o.type === 'text') {
          o.set({ paintFirst: 'stroke', strokeLineJoin: 'round', strokeLineCap: 'round' });
        }
        if (o.dataRole === 'name') EventsData.applyNameTextboxDisplay(o, 'Bà', 'Phạm Thị Tuyết Nhung');
        if (o.dataRole === 'title' && (!o.text || o.text === '{chuc_vu}')) o.set('text', 'Giám đốc Điều hành • Công ty Đối Tác');
        o.setCoords();
      });
      const nameObj = curObjs.find(o => o.dataRole === 'name') || curObjs[0];
      if (nameObj) fc.setActiveObject(nameObj);
      fc.calcOffset();
      fc.renderAll();
      this._syncFabricDraftJson(false);
      this._renderFabricInspector();
    };

    if (tpl.fabricJson && Array.isArray(tpl.fabricJson.objects) && tpl.fabricJson.objects.length) {
      fc.loadFromJSON(tpl.fabricJson, finalizeLoad);
    } else {
      EventsData._buildDefaultFabricObjects(paperMm).forEach(spec => {
        const { type, text, ...opts } = spec;
        fc.add(new fabric.Textbox(text || '', opts));
      });
      finalizeLoad();
    }

    const syncJsonOnly = () => {
      this._syncFabricDraftJson(false);
    };
    fc.on('selection:created', () => this._renderFabricInspector());
    fc.on('selection:updated', () => this._renderFabricInspector());
    fc.on('object:added', syncJsonOnly);
    fc.on('object:removed', () => { this._syncFabricDraftJson(false); this._renderFabricInspector(); });
    fc.on('object:modified', (e) => {
      const t = e?.target;
      if (t && t.dataRole === 'name') {
        if (t.scaleX && t.scaleX !== 1) {
          t.set({ width: Math.max(60, Math.round(t.width * t.scaleX)), scaleX: 1, scaleY: 1 });
        }
        EventsData.applyNameTextboxDisplay(t, 'Bà', 'Phạm Thị Tuyết Nhung');
        t.setCoords();
        fc.requestRenderAll();
      }
      syncJsonOnly();
    });
    fc.on('text:changed', syncJsonOnly);
  },

  _syncFabricDraftJson(immediate = false) {
    const fc = this.state._fabricCanvas;
    if (!fc || !this.state.inviteDraft) return;
    this.state.inviteDraft.fabricJson = fc.toJSON([
      'dataRole', 'dataVar', 'uppercaseName',
      'includeSalutation', 'salutationFontSize', 'salutationFontWeight',
      'autoFitSingleLine', 'baseFontSize', 'baseCharSpacing'
    ]);
    const ev = this._getActiveEvent();
    if (!ev) return;
    if (this._inviteSaveTimer) clearTimeout(this._inviteSaveTimer);
    if (immediate) {
      EventsData.saveEventInviteTemplate(ev.event_id, this.state.inviteDraft);
      return;
    }
    this._inviteSaveTimer = setTimeout(() => {
      if (this.state.inviteDraft) {
        EventsData.saveEventInviteTemplate(ev.event_id, this.state.inviteDraft);
      }
    }, 600);
  },

  _renderFabricInspector(forcedRole = null) {
    const box = document.getElementById('invite-fabric-inspector');
    const fc = this.state._fabricCanvas;
    if (!box || !fc) return;

    const objs = fc.getObjects();
    let activeObj = forcedRole ? objs.find(o => o.dataRole === forcedRole) : fc.getActiveObject();
    if (!activeObj || !['static', 'name', 'title'].includes(activeObj.dataRole)) {
      activeObj = objs.find(o => o.dataRole === 'name') || objs[0] || null;
    }
    const activeRole = activeObj?.dataRole || 'name';
    const roleTabs = [
      { role: 'static', label: 'Chữ tĩnh' },
      { role: 'name', label: 'Tên khách' },
      { role: 'title', label: 'Chức vụ' }
    ];

    if (!activeObj) return;
    const obj = activeObj;
    const shBlur = obj.shadow ? (obj.shadow.blur || 0) : 0;
    const shOffX = obj.shadow ? (obj.shadow.offsetX || 0) : 0;
    const shOffY = obj.shadow ? (obj.shadow.offsetY || 0) : 0;
    const hasShadow = Boolean(obj.shadow && (shBlur > 0 || shOffX !== 0 || shOffY !== 0));
    const shColor = obj.shadow?.color || '#000000';
    const shHex = typeof shColor === 'string' && shColor.startsWith('#') ? shColor.slice(0, 7) : '#000000';
    const canToggle = activeRole === 'static' || activeRole === 'title';
    const dispFontSize = Math.round(obj.baseFontSize ?? obj.fontSize ?? 20);
    const dispCharSpacing = Math.round(obj.baseCharSpacing ?? obj.charSpacing ?? 0);
    const salFs = Math.round(obj.salutationFontSize ?? Math.max(10, Math.round(dispFontSize * 0.84)));
    const salFw = Number(obj.salutationFontWeight ?? 500);

    box.innerHTML = `
      <div class="font-semibold text-slate-900">3. Thiết kế đối tượng</div>

      <!-- 3 Object Tabs -->
      <div class="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100">
        ${roleTabs.map(t => {
          const isCur = t.role === activeRole;
          const targetObj = objs.find(o => o.dataRole === t.role);
          const isOff = targetObj && targetObj.visible === false;
          return `
            <button type="button" onclick="EventsUI.fabricSelectRole('${t.role}')"
              class="h-8 rounded-lg text-[11px] font-medium transition-[transform,opacity,colors] cursor-pointer ${isCur ? 'bg-white text-slate-900 shadow-2xs font-semibold' : 'text-slate-600 hover:text-slate-900'} ${isOff ? 'opacity-50 line-through' : ''}">
              ${t.label}
            </button>`;
        }).join('')}
      </div>

      <!-- Toggle for static / title -->
      ${canToggle ? `
        <div class="flex items-center justify-between bg-slate-50/80 rounded-xl px-3 py-2">
          <span class="text-xs font-medium text-slate-700">${activeRole === 'static' ? 'Hiển thị chữ tĩnh' : 'Hiển thị chức vụ'}</span>
          <label class="inline-flex items-center gap-1.5 cursor-pointer">
            <input type="checkbox" ${obj.visible !== false ? 'checked' : ''} onchange="EventsUI.fabricToggleRoleVisible('${activeRole}', this.checked)" class="w-4 h-4 rounded accent-slate-900">
            <span class="text-[11px] text-slate-600">${obj.visible !== false ? 'Bật' : 'Tắt'}</span>
          </label>
        </div>` : ''}

      ${activeRole === 'name' ? `
        <div class="space-y-2">
          <div class="bg-slate-50/80 rounded-xl px-3 py-2 space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-xs font-medium text-slate-700">Kèm danh xưng (Ông/Bà/Mr./Ms.)</span>
              <label class="inline-flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" ${obj.includeSalutation !== false ? 'checked' : ''} onchange="EventsUI.fabricToggleNameSalutation(this.checked)" class="w-4 h-4 rounded accent-slate-900">
                <span class="text-[11px] text-slate-600">${obj.includeSalutation !== false ? 'Bật' : 'Tắt'}</span>
              </label>
            </div>
            ${obj.includeSalutation !== false ? `
              <div class="grid grid-cols-2 gap-2 pt-1.5 border-t border-slate-200/70">
                <div>
                  <label class="block text-[10px] text-slate-500 mb-1">Cỡ chữ danh xưng</label>
                  <input type="number" min="8" max="120" value="${salFs}" oninput="EventsUI.fabricSetSalutationProp('salutationFontSize', parseFloat(this.value)||18)" class="w-full h-8 rounded-lg border border-slate-200 bg-white px-2 text-xs font-mono">
                </div>
                <div>
                  <label class="block text-[10px] text-slate-500 mb-1">Độ dày danh xưng</label>
                  <select onchange="EventsUI.fabricSetSalutationProp('salutationFontWeight', parseInt(this.value,10))" class="w-full h-8 rounded-lg border border-slate-200 bg-white px-2 text-xs">
                    ${[300, 400, 500, 600, 700, 800].map(w => `<option value="${w}" ${salFw === w ? 'selected' : ''}>${w === 300 ? 'Mảnh (300)' : w === 400 ? 'Thường (400)' : w === 500 ? 'Vừa (500)' : w === 600 ? 'Hơi đậm (600)' : w === 700 ? 'Đậm (700)' : 'Rất đậm (800)'}</option>`).join('')}
                  </select>
                </div>
              </div>` : ''}
          </div>
          <div class="flex items-center justify-between bg-slate-50/80 rounded-xl px-3 py-2">
            <span class="text-xs font-medium text-slate-700">In hoa tên khách</span>
            <label class="inline-flex items-center gap-1.5 cursor-pointer">
              <input type="checkbox" ${obj.uppercaseName !== false ? 'checked' : ''} onchange="EventsUI.fabricToggleNameUppercase(this.checked)" class="w-4 h-4 rounded accent-slate-900">
              <span class="text-[11px] text-slate-600">${obj.uppercaseName !== false ? 'Đang bật' : 'Tắt'}</span>
            </label>
          </div>
          <div class="flex items-center justify-between bg-slate-50/80 rounded-xl px-3 py-2">
            <span class="text-xs font-medium text-slate-700">Tự thu nhỏ để nằm 1 dòng</span>
            <label class="inline-flex items-center gap-1.5 cursor-pointer">
              <input type="checkbox" ${obj.autoFitSingleLine !== false ? 'checked' : ''} onchange="EventsUI.fabricToggleNameAutoFit(this.checked)" class="w-4 h-4 rounded accent-slate-900">
              <span class="text-[11px] text-slate-600">${obj.autoFitSingleLine !== false ? 'Đang bật' : 'Tắt'}</span>
            </label>
          </div>
        </div>` : ''}

      ${activeRole === 'static' ? `
        <div>
          <label class="block text-[11px] text-slate-500 mb-1">Nội dung chữ tĩnh</label>
          <input type="text" value="${this._esc(obj.text || '')}" oninput="EventsUI.fabricSetRoleText('static', this.value)"
            class="w-full h-9 rounded-xl border border-slate-200 bg-slate-50/80 focus:bg-white px-3 text-xs text-slate-900">
        </div>` : ''}

      <div class="grid grid-cols-2 gap-2">
        <div>
          <label class="block text-[11px] text-slate-500 mb-1">Font chữ (Tiếng Việt)</label>
          <select onchange="EventsUI.fabricSetRoleProp('${activeRole}', 'fontFamily', this.value)" class="w-full h-9 rounded-xl border border-slate-200 bg-slate-50/80 px-2 text-xs">
            ${[
              { group: 'Hiện đại (Sans-serif)', fonts: ['Barlow', 'Be Vietnam Pro', 'Inter', 'Montserrat', 'Plus Jakarta Sans', 'Quicksand'] },
              { group: 'Sang trọng (Serif)', fonts: ['Playfair Display', 'Cormorant Garamond', 'Lora', 'Merriweather'] },
              { group: 'Viết tay / Thiệp mời', fonts: ['Dancing Script', 'Great Vibes', 'Pacifico'] },
              { group: 'Nổi bật (Display)', fonts: ['Oswald'] }
            ].map(g => `
              <optgroup label="${g.group}">
                ${g.fonts.map(f => `<option value="${f}" ${(obj.fontFamily || 'Barlow') === f ? 'selected' : ''}>${f}</option>`).join('')}
              </optgroup>
            `).join('')}
          </select>
        </div>
        <div>
          <label class="block text-[11px] text-slate-500 mb-1">Độ dày</label>
          <select onchange="EventsUI.fabricSetRoleProp('${activeRole}', 'fontWeight', parseInt(this.value,10))" class="w-full h-9 rounded-xl border border-slate-200 bg-slate-50/80 px-2 text-xs">
            ${[300, 400, 500, 600, 700, 800].map(w => `<option value="${w}" ${Number(obj.fontWeight) === w ? 'selected' : ''}>${w === 300 ? 'Mảnh (300)' : w === 400 ? 'Thường (400)' : w === 500 ? 'Vừa (500)' : w === 600 ? 'Hơi đậm (600)' : w === 700 ? 'Đậm (700)' : 'Rất đậm (800)'}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="grid grid-cols-3 gap-2">
        <div>
          <label class="block text-[11px] text-slate-500 mb-1">Cỡ chữ</label>
          <input type="number" min="8" max="120" value="${dispFontSize}" oninput="EventsUI.fabricSetRoleProp('${activeRole}', 'fontSize', parseFloat(this.value)||20)" class="w-full h-9 rounded-xl border border-slate-200 bg-slate-50/80 px-2 text-xs font-mono">
        </div>
        <div>
          <label class="block text-[11px] text-slate-500 mb-1">Giãn chữ</label>
          <input type="number" step="20" min="-40" max="400" value="${dispCharSpacing}" oninput="EventsUI.fabricSetRoleProp('${activeRole}', 'charSpacing', parseFloat(this.value)||0)" class="w-full h-9 rounded-xl border border-slate-200 bg-slate-50/80 px-2 text-xs font-mono">
        </div>
        <div>
          <label class="block text-[11px] text-slate-500 mb-1">Căn lề</label>
          <select onchange="EventsUI.fabricSetRoleProp('${activeRole}', 'textAlign', this.value)" class="w-full h-9 rounded-xl border border-slate-200 bg-slate-50/80 px-2 text-xs">
            <option value="left" ${obj.textAlign === 'left' ? 'selected' : ''}>Trái</option>
            <option value="center" ${obj.textAlign === 'center' ? 'selected' : ''}>Giữa</option>
            <option value="right" ${obj.textAlign === 'right' ? 'selected' : ''}>Phải</option>
          </select>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-3 pt-0.5">
        <label class="inline-flex items-center gap-1.5 cursor-pointer">
          <span class="text-slate-600">Màu chữ:</span>
          <input type="color" value="${this._esc(typeof obj.fill === 'string' ? obj.fill : '#ffffff')}" oninput="EventsUI.fabricSetRoleProp('${activeRole}', 'fill', this.value)" class="w-7 h-7 rounded cursor-pointer border-0 bg-transparent p-0">
        </label>
        <label class="inline-flex items-center gap-1.5 cursor-pointer">
          <input type="checkbox" ${obj.fontStyle === 'italic' ? 'checked' : ''} onchange="EventsUI.fabricSetRoleProp('${activeRole}', 'fontStyle', this.checked ? 'italic' : 'normal')" class="w-4 h-4 rounded accent-slate-900">
          <span>Nghiêng</span>
        </label>
        <label class="inline-flex items-center gap-1.5 cursor-pointer">
          <input type="checkbox" ${obj.underline ? 'checked' : ''} onchange="EventsUI.fabricSetRoleProp('${activeRole}', 'underline', this.checked)" class="w-4 h-4 rounded accent-slate-900">
          <span>Gạch chân</span>
        </label>
      </div>

      <div class="pt-2.5 border-t border-slate-100 space-y-2">
        <label class="flex items-center justify-between gap-2 bg-slate-50/80 rounded-xl px-2.5 py-1.5">
          <span class="text-[11px] text-slate-600">Viền ngoài chữ:</span>
          <div class="flex items-center gap-1.5">
            <input type="color" value="${this._esc(typeof obj.stroke === 'string' ? obj.stroke : '#000000')}" oninput="EventsUI.fabricSetRoleProp('${activeRole}', 'stroke', this.value)" class="w-6 h-6 rounded cursor-pointer border-0 bg-transparent p-0">
            <input type="number" min="0" max="12" step="0.5" value="${Number(obj.strokeWidth || 0)}" oninput="EventsUI.fabricSetRoleProp('${activeRole}', 'strokeWidth', parseFloat(this.value)||0)" class="w-14 h-7 rounded-lg border border-slate-200 bg-white px-1.5 text-[11px] font-mono" title="Độ dày viền ngoài chữ">
          </div>
        </label>
        <div class="bg-slate-50/80 rounded-xl px-2.5 py-2 space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[11px] text-slate-600">Bóng chữ (Shadow):</span>
            <div class="flex items-center gap-1.5">
              <input id="inp-fab-sh-color" type="color" value="${this._esc(shHex)}" oninput="EventsUI.fabricUpdateRoleShadow('${activeRole}')" class="w-6 h-6 rounded cursor-pointer border-0 bg-transparent p-0">
              ${hasShadow ? `<button type="button" onclick="EventsUI.fabricClearRoleShadow('${activeRole}')" class="text-[10px] text-slate-400 hover:text-rose-600 cursor-pointer">Tắt</button>` : ''}
            </div>
          </div>
          <div class="grid grid-cols-3 gap-1.5">
            <label class="block">
              <span class="block text-[10px] text-slate-400 mb-0.5">Blur</span>
              <input id="inp-fab-sh-blur" type="number" min="0" max="40" step="1" value="${Math.round(shBlur)}" oninput="EventsUI.fabricUpdateRoleShadow('${activeRole}')" class="w-full h-7 rounded-lg border border-slate-200 bg-white px-1.5 text-[11px] font-mono" title="Độ nhòe bóng">
            </label>
            <label class="block">
              <span class="block text-[10px] text-slate-400 mb-0.5">Trục X</span>
              <input id="inp-fab-sh-x" type="number" min="-30" max="30" step="1" value="${Math.round(shOffX)}" oninput="EventsUI.fabricUpdateRoleShadow('${activeRole}')" class="w-full h-7 rounded-lg border border-slate-200 bg-white px-1.5 text-[11px] font-mono" title="Âm = trái, Dương = phải">
            </label>
            <label class="block">
              <span class="block text-[10px] text-slate-400 mb-0.5">Trục Y</span>
              <input id="inp-fab-sh-y" type="number" min="-30" max="30" step="1" value="${Math.round(shOffY)}" oninput="EventsUI.fabricUpdateRoleShadow('${activeRole}')" class="w-full h-7 rounded-lg border border-slate-200 bg-white px-1.5 text-[11px] font-mono" title="Âm = lên, Dương = xuống">
            </label>
          </div>
        </div>
        <label class="flex items-center justify-between gap-2 text-[11px] text-slate-600">
          <span>Độ mờ (Opacity):</span>
          <input type="range" min="0.1" max="1" step="0.05" value="${obj.opacity ?? 1}" oninput="EventsUI.fabricSetRoleProp('${activeRole}', 'opacity', parseFloat(this.value))" class="w-32 accent-slate-900">
        </label>
      </div>`;
  },

  _getFabricRoleObj(role) {
    const fc = this.state._fabricCanvas;
    if (!fc) return null;
    return fc.getObjects().find(o => o.dataRole === role) || null;
  },

  fabricSelectRole(role) {
    const fc = this.state._fabricCanvas;
    const obj = this._getFabricRoleObj(role);
    if (!fc || !obj) return;
    if (obj.visible !== false) fc.setActiveObject(obj);
    else fc.discardActiveObject();
    fc.renderAll();
    this._renderFabricInspector(role);
  },

  fabricToggleRoleVisible(role, isVisible) {
    const fc = this.state._fabricCanvas;
    const obj = this._getFabricRoleObj(role);
    if (!fc || !obj) return;
    obj.set('visible', isVisible);
    if (isVisible) fc.setActiveObject(obj);
    else fc.discardActiveObject();
    fc.renderAll();
    this._syncFabricDraftJson();
    this._renderFabricInspector(role);
  },

  fabricToggleNameUppercase(isUpper) {
    const obj = this._getFabricRoleObj('name');
    const fc = this.state._fabricCanvas;
    if (!obj || !fc) return;
    obj.uppercaseName = isUpper;
    EventsData.applyNameTextboxDisplay(obj, 'Bà', 'Phạm Thị Tuyết Nhung');
    fc.requestRenderAll();
    this._syncFabricDraftJson(false);
    this._renderFabricInspector('name');
  },

  fabricToggleNameSalutation(isIncluded) {
    const obj = this._getFabricRoleObj('name');
    const fc = this.state._fabricCanvas;
    if (!obj || !fc) return;
    obj.includeSalutation = isIncluded;
    EventsData.applyNameTextboxDisplay(obj, 'Bà', 'Phạm Thị Tuyết Nhung');
    fc.requestRenderAll();
    this._syncFabricDraftJson(false);
    this._renderFabricInspector('name');
  },

  fabricSetSalutationProp(prop, val) {
    const obj = this._getFabricRoleObj('name');
    const fc = this.state._fabricCanvas;
    if (!obj || !fc) return;
    obj[prop] = val;
    EventsData.applyNameTextboxDisplay(obj, 'Bà', 'Phạm Thị Tuyết Nhung');
    fc.requestRenderAll();
    this._syncFabricDraftJson(false);
  },

  fabricToggleNameAutoFit(isAutoFit) {
    const obj = this._getFabricRoleObj('name');
    const fc = this.state._fabricCanvas;
    if (!obj || !fc) return;
    obj.autoFitSingleLine = isAutoFit;
    EventsData.applyNameTextboxDisplay(obj, 'Bà', 'Phạm Thị Tuyết Nhung');
    fc.requestRenderAll();
    this._syncFabricDraftJson(false);
    this._renderFabricInspector('name');
  },

  fabricSetRoleText(role, text) {
    const fc = this.state._fabricCanvas;
    const obj = this._getFabricRoleObj(role);
    if (!fc || !obj) return;
    obj.set('text', text);
    fc.requestRenderAll();
    this._syncFabricDraftJson(false);
  },

  fabricSetRoleProp(role, prop, val) {
    const fc = this.state._fabricCanvas;
    const obj = this._getFabricRoleObj(role);
    if (!fc || !obj) return;
    if (prop === 'stroke' || prop === 'strokeWidth') {
      obj.set({ paintFirst: 'stroke', strokeLineJoin: 'round', strokeLineCap: 'round' });
      if (prop === 'strokeWidth' && val > 0 && !obj.stroke) {
        obj.set('stroke', '#000000');
      }
    }
    if (prop === 'fontFamily' && val) {
      if (window.fabric?.util?.clearFabricFontCache) {
        try { window.fabric.util.clearFabricFontCache(val); } catch (_) {}
      }
      if (document.fonts && typeof document.fonts.load === 'function') {
        document.fonts.load(`400 24px "${val}"`).then(() => {
          if (window.fabric?.util?.clearFabricFontCache) {
            try { window.fabric.util.clearFabricFontCache(val); } catch (_) {}
          }
          if (role === 'name') EventsData.applyNameTextboxDisplay(obj, 'Bà', 'Phạm Thị Tuyết Nhung');
          obj.set('dirty', true);
          fc.requestRenderAll();
        }).catch(() => {});
      }
    }
    if (role === 'name') {
      if (prop === 'fontSize') obj.baseFontSize = val;
      if (prop === 'charSpacing') obj.baseCharSpacing = val;
      obj.set(prop, val);
      EventsData.applyNameTextboxDisplay(obj, 'Bà', 'Phạm Thị Tuyết Nhung');
    } else {
      obj.set(prop, val);
    }
    fc.requestRenderAll();
    this._syncFabricDraftJson(false);
  },

  fabricUpdateRoleShadow(role) {
    const fc = this.state._fabricCanvas;
    const obj = this._getFabricRoleObj(role);
    if (!fc || !obj || !window.fabric) return;
    const color = document.getElementById('inp-fab-sh-color')?.value || '#000000';
    const blur = Math.max(0, parseFloat(document.getElementById('inp-fab-sh-blur')?.value) || 0);
    const offsetX = parseFloat(document.getElementById('inp-fab-sh-x')?.value) || 0;
    const offsetY = parseFloat(document.getElementById('inp-fab-sh-y')?.value) || 0;
    if (blur <= 0 && offsetX === 0 && offsetY === 0) {
      obj.set('shadow', null);
    } else {
      obj.set('shadow', new fabric.Shadow({ color, blur, offsetX, offsetY }));
    }
    fc.requestRenderAll();
    this._syncFabricDraftJson(false);
  },

  fabricClearRoleShadow(role) {
    const fc = this.state._fabricCanvas;
    const obj = this._getFabricRoleObj(role);
    if (!fc || !obj) return;
    obj.set('shadow', null);
    fc.requestRenderAll();
    this._syncFabricDraftJson(false);
    this._renderFabricInspector(role);
  },

  fabricCenterObject(role = null) {
    const fc = this.state._fabricCanvas;
    const obj = role ? this._getFabricRoleObj(role) : fc?.getActiveObject();
    if (!fc || !obj) return;
    obj.centerH();
    obj.setCoords();
    fc.requestRenderAll();
    this._syncFabricDraftJson(false);
  },

  fabricResetDefaultLayout() {
    const fc = this.state._fabricCanvas;
    const tpl = this.state.inviteDraft;
    if (!fc || !tpl || !window.fabric) return;
    const paperMm = EventsData.getPaperDimensionsMm(tpl.paperSize, tpl.orientation, tpl.customW, tpl.customH);
    fc.clear();
    fc.backgroundColor = null;
    EventsData._buildDefaultFabricObjects(paperMm).forEach(spec => {
      const { type, text, ...opts } = spec;
      fc.add(new fabric.Textbox(text || '', opts));
    });
    const nameObj = fc.getObjects().find(o => o.dataRole === 'name');
    if (nameObj) {
      EventsData.applyNameTextboxDisplay(nameObj, 'Bà', 'Phạm Thị Tuyết Nhung');
      fc.setActiveObject(nameObj);
    }
    fc.calcOffset();
    fc.renderAll();
    this._syncFabricDraftJson(true);
    this._renderFabricInspector();
    if (window.Toast) Toast.show('Đã đặt lại bố cục mặc định theo khổ giấy hiện tại.', 'success');
  },

  async openInviteFullPreview() {
    const ev = this._getActiveEvent();
    const tpl = this.state.inviteDraft;
    if (!ev || !tpl) return;
    const existing = document.getElementById('invite-fullscreen-modal');
    if (existing) existing.remove();

    const paperMm = EventsData.getPaperDimensionsMm(tpl.paperSize, tpl.orientation, tpl.customW, tpl.customH);
    const orientLabel = tpl.orientation === 'portrait' ? 'Dọc' : 'Ngang';
    const modal = document.createElement('div');
    modal.id = 'invite-fullscreen-modal';
    modal.className = 'fixed inset-0 z-[80] bg-slate-950/85 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8';
    modal.innerHTML = `
      <div class="w-full max-w-5xl flex items-center justify-between text-white mb-3">
        <div class="text-xs sm:text-sm font-medium text-slate-200">
          Xem toàn màn hình • ${this._esc(tpl.paperSize || 'A4')} (${orientLabel}: ${paperMm.w} × ${paperMm.h} mm)
        </div>
        <button type="button" onclick="EventsUI.closeInviteFullPreview()" class="h-9 px-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-medium cursor-pointer transition-colors">
          Đóng (Esc)
        </button>
      </div>
      <div id="invite-fullscreen-body" class="flex-1 w-full flex items-center justify-center overflow-hidden">
        <div class="text-xs text-slate-300 animate-pulse">Đang dựng bản xem trước độ phân giải cao...</div>
      </div>`;
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.id === 'invite-fullscreen-body') this.closeInviteFullPreview();
    });
    document.body.appendChild(modal);

    this._inviteEscHandler = (e) => {
      if (e.key === 'Escape') this.closeInviteFullPreview();
    };
    window.addEventListener('keydown', this._inviteEscHandler);

    try {
      const { dataUrl } = await EventsData._renderFabricCanvasToDataUrl(ev, null, tpl, 'png', 2);
      const body = document.getElementById('invite-fullscreen-body');
      if (body) {
        body.innerHTML = `<img src="${dataUrl}" alt="Xem trước thiệp mời" class="max-w-full max-h-[84vh] object-contain rounded-xl shadow-2xl border border-white/10">`;
      }
    } catch (err) {
      const body = document.getElementById('invite-fullscreen-body');
      if (body) body.innerHTML = `<div class="text-xs text-rose-300">${this._esc(err.message || 'Không thể dựng bản xem trước.')}</div>`;
    }
  },

  closeInviteFullPreview() {
    const modal = document.getElementById('invite-fullscreen-modal');
    if (modal) modal.remove();
    if (this._inviteEscHandler) {
      window.removeEventListener('keydown', this._inviteEscHandler);
      this._inviteEscHandler = null;
    }
  },

  setPaperOption(key, val) {
    if (!this.state.inviteDraft) return;
    const tpl = this.state.inviteDraft;
    if (key === 'customW' || key === 'customH') {
      const curMm = EventsData.getPaperDimensionsMm(tpl.paperSize, tpl.orientation, tpl.customW, tpl.customH);
      const nextW = key === 'customW' ? Math.max(50, Math.min(600, Number(val) || curMm.w)) : curMm.w;
      const nextH = key === 'customH' ? Math.max(50, Math.min(600, Number(val) || curMm.h)) : curMm.h;
      tpl.customW = nextW;
      tpl.customH = nextH;
      tpl.orientation = nextW >= nextH ? 'landscape' : 'portrait';
    } else {
      tpl[key] = val;
    }
    const paperMm = EventsData.getPaperDimensionsMm(tpl.paperSize, tpl.orientation, tpl.customW, tpl.customH);
    const defaults = EventsData._buildDefaultFabricObjects(paperMm);
    if (tpl.fabricJson && Array.isArray(tpl.fabricJson.objects) && tpl.fabricJson.objects.length) {
      tpl.fabricJson.objects = tpl.fabricJson.objects.map(obj => {
        const def = defaults.find(d => d.dataRole === obj.dataRole);
        if (!def) return obj;
        return {
          ...obj,
          left: def.left,
          top: def.top,
          width: def.width,
          textAlign: def.textAlign,
          scaleX: 1,
          scaleY: 1
        };
      });
    } else {
      tpl.fabricJson = { version: '5.3.1', objects: defaults };
    }
    const ev = this._getActiveEvent();
    if (ev) EventsData.saveEventInviteTemplate(ev.event_id, tpl);
    this.render('event-invite', true);
  },

  setInviteBgColor(color) {
    if (!this.state.inviteDraft) return;
    this.state.inviteDraft.bgColor = color;
    const st = document.getElementById('invite-fabric-stage');
    if (st) st.style.backgroundColor = color;
    this._syncFabricDraftJson(false);
  },

  setInviteExportScope(scope) {
    this.state.inviteExportScope = scope || 'unexported';
    this.render('event-invite', true);
  },

  resetExportedFlags() {
    const ev = this._getActiveEvent();
    if (!ev) return;
    EventsData.resetInviteExported(ev.event_id);
    this.render('event-invite', true);
    if (window.Toast) Toast.show('Đã đặt lại trạng thái xuất thiệp cho toàn bộ khách.', 'info');
  },

  handleInviteBgUpload(input, side = 'full') {
    const file = input?.files && input.files[0];
    if (!file || !this.state.inviteDraft) return;
    const applyResult = (dataUrl) => {
      if (side === 'left') this.state.inviteDraft.leftBgDataUrl = dataUrl;
      else if (side === 'right') this.state.inviteDraft.rightBgDataUrl = dataUrl;
      else {
        this.state.inviteDraft.bgDataUrl = dataUrl;
        this.state.inviteDraft.leftBgDataUrl = '';
        this.state.inviteDraft.rightBgDataUrl = '';
      }
      this.render('event-invite', true);
      if (window.Toast) Toast.show('Đã nạp ảnh nền (nhớ bấm Lưu mẫu).', 'info');
    };
    const reader = new FileReader();
    reader.onload = (ev) => {
      const rawDataUrl = ev.target.result;
      const budget = side === 'full' ? 3200000 : 1750000;
      if (typeof rawDataUrl === 'string' && rawDataUrl.length <= budget) {
        applyResult(rawDataUrl);
        return;
      }
      const img = new Image();
      img.onload = () => {
        const maxW = side === 'full' ? 3508 : 1754;
        let w = img.width; let h = img.height;
        if (w > maxW) { h = Math.round((h * maxW) / w); w = maxW; }
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        applyResult(canvas.toDataURL('image/jpeg', 0.92));
      };
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  },

  resetInviteBg() {
    if (!this.state.inviteDraft) return;
    this.state.inviteDraft.bgDataUrl = '';
    this.state.inviteDraft.leftBgDataUrl = '';
    this.state.inviteDraft.rightBgDataUrl = '';
    this.render('event-invite', true);
  },

  saveInviteTemplate() {
    this._syncFabricDraftJson(true);
    const ev = this._getActiveEvent();
    if (!ev || !this.state.inviteDraft) return;
    const res = EventsData.saveEventInviteTemplate(ev.event_id, this.state.inviteDraft);
    if (!res.success) {
      if (window.Toast) Toast.show(res.error || 'Không lưu được mẫu thiệp.', 'error');
      return;
    }
    if (window.Toast) Toast.show('Đã lưu mẫu thiệp riêng cho sự kiện này!', 'success');
  },

  async printInvitesFromDesigner(btnEl = null) {
    this._syncFabricDraftJson();
    const ev = this._getActiveEvent();
    if (!ev) return;
    if (this.state.inviteDraft) EventsData.saveEventInviteTemplate(ev.event_id, this.state.inviteDraft);
    const orig = btnEl ? btnEl.innerHTML : '';
    if (btnEl) { btnEl.disabled = true; btnEl.textContent = 'Đang tạo PDF...'; }
    try {
      const res = await EventsData.openEventInvitationsPrint(ev.event_id, this.state.inviteDraft, this.state.inviteExportScope || 'unexported');
      if (res?.success) this.render('event-invite');
    } finally {
      if (btnEl) { btnEl.disabled = false; btnEl.innerHTML = orig; }
    }
  },

  async downloadPreviewInviteImage() {
    this._syncFabricDraftJson();
    const ev = this._getActiveEvent();
    if (!ev) return;
    if (this.state.inviteDraft) EventsData.saveEventInviteTemplate(ev.event_id, this.state.inviteDraft);
    try {
      await EventsData.downloadSingleInvitationImage(ev.event_id, null, this.state.inviteDraft);
      if (window.Toast) Toast.show('Đã tải ảnh thiệp mẫu (.PNG).', 'success');
    } catch (err) {
      if (window.Toast) Toast.show(err.message || 'Không tạo được ảnh thiệp.', 'error');
    }
  },

  async downloadAllInvitesZip(btnEl = null) {
    this._syncFabricDraftJson();
    const ev = this._getActiveEvent();
    if (!ev) return;
    if (this.state.inviteDraft) EventsData.saveEventInviteTemplate(ev.event_id, this.state.inviteDraft);
    const origText = btnEl ? btnEl.innerHTML : '';
    if (btnEl) { btnEl.disabled = true; btnEl.classList.add('opacity-60'); btnEl.textContent = 'Đang tạo ZIP...'; }
    try {
      const res = await EventsData.downloadAllInvitationsZip(ev.event_id, this.state.inviteDraft, this.state.inviteExportScope || 'unexported', (cur, total) => {
        if (btnEl) btnEl.textContent = `Đang tạo (${cur}/${total})...`;
      });
      if (!res.success) {
        if (window.Toast) Toast.show(res.error || 'Không tạo được file ZIP.', 'error');
      } else {
        if (window.Toast) Toast.show(`Đã tải file ZIP gồm ${res.count} thiệp!`, 'success');
        this.render('event-invite');
      }
    } catch (err) {
      if (window.Toast) Toast.show(err.message || 'Lỗi khi tạo file ZIP.', 'error');
    } finally {
      if (btnEl) { btnEl.disabled = false; btnEl.classList.remove('opacity-60'); btnEl.innerHTML = origText; }
    }
  },

  setRosterFilter(statusKey) {
    this.state.rosterFilterStatus = statusKey;
    this.render();
  },

  setRosterSearch(val) {
    this.state.rosterSearch = val;
    const ev = this._getActiveEvent();
    const slot = document.getElementById('events-roster-list-slot');
    if (ev && slot) {
      slot.innerHTML = this._renderRosterTable(ev, this._getFilteredRoster(ev.event_id));
    } else {
      this.render();
    }
  },

  _renderRosterTable(ev, rows) {
    this._ensureCountdownTicker();
    const isAdmin = this._isEventAdmin();
    if (!rows.length) {
      return `
        <div class="py-14 sm:py-16 px-4 text-center max-w-sm mx-auto">
          <div class="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center mb-3">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/></svg>
          </div>
          <h4 class="text-sm font-semibold text-slate-900">Không có khách nào khớp bộ lọc</h4>
          <p class="text-xs text-slate-500 mt-1 leading-relaxed">${isAdmin ? 'Thử đổi bộ lọc trạng thái hoặc thêm khách mời từ danh bạ vào sự kiện.' : 'Thử đổi bộ lọc trạng thái hoặc từ khóa tìm kiếm.'}</p>
          ${isAdmin ? `
            <div class="mt-3.5 flex flex-wrap justify-center gap-2">
              <button type="button" onclick="EventsUI.openPickGuestsModal('${this._esc(ev.event_id)}')"
                class="h-8 lg:h-9 px-3.5 rounded-xl text-xs font-medium bg-slate-900 text-white cursor-pointer">
                + Thêm khách mời
              </button>
            </div>` : ''}
        </div>`;
    }

    const statusTextClass = {
      CHUA_GOI: 'text-slate-500',
      HEN_GOI_LAI: 'text-amber-700',
      KHONG_NGHE_MAY: 'text-orange-600',
      CAN_NHAC: 'text-sky-700',
      THAM_GIA: 'text-emerald-700',
      TU_CHOI: 'text-rose-600'
    };

    const renderCallbackCell = (r) => {
      const cbMeta = (r.callback_at && r.rsvp_status !== 'THAM_GIA' && r.rsvp_status !== 'TU_CHOI')
        ? this._getCallbackCountdownMeta(r.callback_at)
        : null;
      if (cbMeta) {
        return `
          <div data-callback-countdown="${this._esc(r.callback_at)}" class="leading-tight">
            <div data-cd-label class="text-[13px] font-semibold tabular-nums ${cbMeta.textClass}">${this._esc(cbMeta.label)}</div>
            <div class="text-[11px] text-slate-400 font-mono tabular-nums mt-0.5">${this._esc(cbMeta.timeText)}</div>
          </div>`;
      }
      if (r.rsvp_status === 'HEN_GOI_LAI') {
        return `<span class="text-[11px] text-amber-700 font-medium">Chưa đặt giờ</span>`;
      }
      return `<span class="text-slate-300">—</span>`;
    };

    const renderRowNotes = (r, includeCallback = false) => {
      const compCount = parseInt(r.companion_count, 10) || 0;
      const hasDelegate = r.rsvp_status === 'THAM_GIA' && !!r.delegate_name;
      const hasCompanions = r.rsvp_status === 'THAM_GIA' && compCount > 0;
      const cbMeta = (includeCallback && r.callback_at && r.rsvp_status !== 'THAM_GIA' && r.rsvp_status !== 'TU_CHOI')
        ? this._getCallbackCountdownMeta(r.callback_at)
        : null;
      const hasTags = Array.isArray(r.special_tags) && r.special_tags.length > 0;

      if (!cbMeta && !hasDelegate && !hasCompanions && !r.decline_reason && !r.feedback_summary && !hasTags) {
        return `<span class="text-slate-300">—</span>`;
      }

      return `
        <div class="space-y-1">
          ${cbMeta ? `
            <div data-callback-countdown="${this._esc(r.callback_at)}" class="flex items-baseline gap-2">
              <span data-cd-label class="text-xs font-semibold tabular-nums ${cbMeta.textClass}">${this._esc(cbMeta.label)}</span>
              <span class="text-[11px] text-slate-400 font-mono tabular-nums">Hẹn ${this._esc(cbMeta.timeText)}</span>
            </div>` : ''}
          ${hasDelegate ? `<div class="text-slate-700"><span class="text-slate-400">Đi thay:</span> <span class="font-medium text-slate-900">${this._esc(r.delegate_name)}</span>${r.delegate_contact ? ` <span class="text-slate-500 font-mono text-[11px]">(${this._esc(r.delegate_contact)})</span>` : ''}</div>` : ''}
          ${hasCompanions ? `<div class="text-emerald-700 font-medium">+${compCount} người đi kèm</div>` : ''}
          ${r.decline_reason ? `<div class="text-rose-600 font-medium">${this._esc(r.decline_reason)}</div>` : ''}
          ${r.feedback_summary ? `<div class="text-slate-600 line-clamp-2">${this._esc(r.feedback_summary)}</div>` : ''}
          ${hasTags ? `<div class="text-[11px] text-slate-400">${r.special_tags.map(tg => this._esc(tg)).join(' • ')}</div>` : ''}
        </div>`;
    };

    // Mobile list (< 1024px)
    const mobileHtml = `
      <div class="lg:hidden divide-y divide-slate-100">
        ${rows.map(r => {
          const g = r.guest;
          const st = EventsData.RSVP_STATUSES[r.rsvp_status] || EventsData.RSVP_STATUSES.CHUA_GOI;
          const stTextCls = statusTextClass[r.rsvp_status] || 'text-slate-600';
          const grp = EventsData.getGuestGroupLabel(g);
          const sal = EventsData.getGuestSalutation(g);
          const btnMeta = this._getCallButtonMeta(r);
          const notesHtml = renderRowNotes(r, true);
          const hasNotes = notesHtml !== '<span class="text-slate-300">—</span>';
          return `
            <div onclick="EventsUI.openCallModal('${this._esc(r.id)}', false)" class="px-5 py-4 flex items-center justify-between gap-3 hover:bg-slate-50/70 active:bg-slate-100/70 transition-colors cursor-pointer">
              <div class="min-w-0 flex-1 space-y-1.5">
                <div class="min-w-0">
                  <div class="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                    <span class="text-[14px] font-semibold text-slate-900">${sal ? `<span class="font-normal text-slate-500">${this._esc(sal)}</span> ` : ''}${this._esc(g.full_name)}</span>
                    ${grp ? `<span class="text-[11px] text-slate-400">• ${this._esc(grp)}</span>` : ''}
                  </div>
                  <div class="text-xs text-slate-500 mt-0.5">${this._esc([g.job_title, g.company].filter(Boolean).join(' • ') || 'Chưa cập nhật đơn vị')}</div>
                </div>

                ${hasNotes ? `<div class="text-xs border-l-2 border-slate-200 pl-3 py-0.5">${notesHtml}</div>` : ''}

                <div class="flex items-center flex-wrap gap-x-3 gap-y-1 pt-0.5">
                  ${g.phone ? `
                    <a href="tel:${this._esc(g.phone)}" onclick="event.stopPropagation()" class="text-xs font-mono text-slate-600 hover:text-slate-900 inline-flex items-center gap-1">
                      <svg class="w-3.5 h-3.5 text-emerald-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                      <span>${this._esc(g.phone)}</span>
                    </a>` : ''}
                  <span class="inline-flex items-center gap-1.5 text-[11.5px] font-medium shrink-0 ${stTextCls}">
                    <span class="w-1.5 h-1.5 rounded-full ${st.dot}"></span>${this._esc(st.label)}
                  </span>
                </div>
              </div>
              <svg class="w-4 h-4 text-slate-300 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
            </div>`;
        }).join('')}
      </div>`;

    // Desktop table (>= 1024px — Exact #panel-my-bookings table styling)
    const desktopHtml = `
      <div class="hidden lg:block overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-slate-50/70 border-b border-slate-100 text-[11px] font-medium text-slate-500">
              <th class="py-2.5 pl-6 pr-3">Khách mời &amp; Đơn vị</th>
              <th class="py-2.5 px-3">Nhóm</th>
              <th class="py-2.5 px-3">Liên hệ</th>
              <th class="py-2.5 px-3">Trạng thái</th>
              <th class="py-2.5 px-3">Hẹn lại</th>
              <th class="py-2.5 px-3">Ý kiến &amp; Lưu ý</th>
              <th class="py-2.5 pl-3 pr-6 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 text-xs">
            ${rows.map(r => {
              const g = r.guest;
              const st = EventsData.RSVP_STATUSES[r.rsvp_status] || EventsData.RSVP_STATUSES.CHUA_GOI;
              const stTextCls = statusTextClass[r.rsvp_status] || 'text-slate-600';
              const grp = EventsData.getGuestGroupLabel(g);
              const sal = EventsData.getGuestSalutation(g);
              const btnMeta = this._getCallButtonMeta(r);
              return `
                <tr class="hover:bg-slate-50/70 transition-colors">
                  <td class="py-3 pl-6 pr-3">
                    <button type="button" onclick="EventsUI.openCallModal('${this._esc(r.id)}', false)" class="text-left group cursor-pointer">
                      <div class="font-semibold text-slate-900 group-hover:underline">${sal ? `<span class="font-normal text-slate-500">${this._esc(sal)}</span> ` : ''}${this._esc(g.full_name)}</div>
                      <div class="text-[11px] text-slate-500">${this._esc([g.job_title, g.company].filter(Boolean).join(' • ') || '—')}</div>
                    </button>
                  </td>
                  <td class="py-3 px-3 whitespace-nowrap text-slate-600">
                    ${grp ? this._esc(grp) : '<span class="text-slate-300">—</span>'}
                  </td>
                  <td class="py-3 px-3 whitespace-nowrap font-mono text-slate-700">
                    ${g.phone ? `<a href="tel:${this._esc(g.phone)}" class="hover:text-slate-950 underline decoration-slate-300">${this._esc(g.phone)}</a>` : '<span class="text-slate-300">—</span>'}
                  </td>
                  <td class="py-3 px-3 whitespace-nowrap">
                    <span class="inline-flex items-center gap-1.5 text-xs font-medium ${stTextCls}">
                      <span class="w-1.5 h-1.5 rounded-full ${st.dot}"></span>${this._esc(st.label)}
                    </span>
                  </td>
                  <td class="py-3 px-3 whitespace-nowrap">
                    ${renderCallbackCell(r)}
                  </td>
                  <td class="py-3 px-3 max-w-xs">
                    ${renderRowNotes(r, false)}
                  </td>
                  <td class="py-3 pl-3 pr-6 text-right whitespace-nowrap">
                    <div class="inline-flex items-center gap-1.5">
                      <button type="button" onclick="EventsUI.openCallModal('${this._esc(r.id)}', false)"
                        class="h-8 px-3 rounded-xl text-xs font-medium cursor-pointer transition-colors ${btnMeta.cls}">
                        ${this._esc(btnMeta.label)}
                      </button>
                      ${isAdmin ? `
                        <button type="button" onclick="EventsUI.removeGuestFromEvent('${this._esc(r.id)}')"
                          class="w-8 h-8 rounded-xl bg-rose-50/80 hover:bg-rose-100/80 text-rose-600 inline-flex items-center justify-center transition-colors cursor-pointer" title="Gỡ khỏi sự kiện" aria-label="Gỡ khỏi sự kiện">
                          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                        </button>` : ''}
                    </div>
                  </td>
                </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>`;

    return mobileHtml + desktopHtml;
  },

  // ---------------------------------------------------------------------------
  // SCREEN 4: DANH BẠ KHÁCH MỜI TỔNG (Exact #panel-my-bookings + #panel-technicians DNA)
  // ---------------------------------------------------------------------------
  _renderGuestsDirectoryPage() {
    const existingGroups = EventsData.getExistingGuestGroups();
    const filtered = this._getFilteredGuests();

    const dirActionsHtml = `
      <div class="flex items-center gap-2 w-full sm:w-auto">
        <button type="button" onclick="EventsUI.openGuestImportModal(null)"
          class="h-8 lg:h-9 px-3 rounded-xl bg-slate-100/80 hover:bg-slate-100 text-slate-700 hover:text-slate-900 font-medium text-xs inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap">
          <span>Nhập Excel</span>
        </button>
        <button type="button" onclick="EventsUI.openGuestFormModal(null, null)"
          class="hidden lg:inline-flex h-9 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white text-xs font-medium shadow-2xs items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap">
          <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>
          <span>Thêm khách mời</span>
        </button>
      </div>`;

    this._setPageHeader(
      `Danh bạ khách mời (${EventsData.guests.length})`,
      'Kho liên hệ dùng chung: Tên, Nhóm, SĐT/Email, Đơn vị/Chức vụ, Khu vực.',
      dirActionsHtml
    );

    const groupFilters = existingGroups.length > 0
      ? [{ key: 'ALL', label: 'Tất cả', count: EventsData.guests.length }].concat(
          existingGroups.map(item => ({ key: item.group, label: item.group, count: item.count }))
        )
      : [];

    return `
      <div class="-mx-4 sm:-mx-6 border-t border-slate-100 overflow-hidden">
        <!-- Underline Group Tabs + Compact Search -->
        <div class="px-5 sm:px-6 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-2">
          <div class="flex items-center gap-4 lg:gap-5 overflow-x-auto no-scrollbar pt-1 lg:pt-0">
            ${groupFilters.length ? groupFilters.map(gf => {
              const isActive = this.state.guestGroupFilter === gf.key;
              return `
                <button type="button" onclick="EventsUI.setGuestGroupFilter('${this._esc(gf.key)}')"
                  class="${isActive ? 'min-h-[44px] lg:min-h-0 py-2.5 lg:py-3.5 text-xs font-semibold text-slate-900 border-b-2 border-slate-900' : 'min-h-[44px] lg:min-h-0 py-2.5 lg:py-3.5 text-xs font-medium text-slate-500 hover:text-slate-900 border-b-2 border-transparent'} whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5 transition-colors">
                  <span>${this._esc(gf.label)}</span>
                  <span class="${isActive ? 'text-[11px] font-display font-semibold text-slate-900' : 'text-[11px] font-display text-slate-400'}">${gf.count}</span>
                </button>`;
            }).join('') : `<span class="py-2.5 lg:py-3.5 text-xs text-slate-400">Nhóm khách sẽ tự hiển thị theo dữ liệu bạn nhập</span>`}
          </div>

          <div class="relative pb-3 lg:py-2 w-full lg:w-64 shrink-0">
            <input id="events-guest-search" type="text" value="${this._esc(this.state.guestSearch)}" oninput="EventsUI.setGuestSearch(this.value)"
              placeholder="Tìm tên, SĐT, đơn vị, khu vực..."
              class="w-full h-9 text-sm sm:text-xs bg-slate-100/80 border border-transparent hover:bg-slate-100 rounded-xl pl-8 pr-3 text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10">
            <svg class="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-[11px] lg:top-1/2 lg:-translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          </div>
        </div>

        <div id="guests-directory-list-slot">
          ${this._renderGuestsDirectoryTable(filtered)}
        </div>
      </div>`;
  },

  _getFilteredGuests() {
    const qNorm = this._normSearch(this.state.guestSearch);
    return EventsData.guests.filter(g => {
      const grp = EventsData.getGuestGroupLabel(g);
      if (this.state.guestGroupFilter !== 'ALL' && grp !== this.state.guestGroupFilter) return false;
      if (!qNorm) return true;
      const areaCf = EventsData.normalizeCustomFields(g.custom_fields)
        .find(cf => cf.key.toLowerCase() === 'khu vực' || cf.key.toLowerCase() === 'khu vuc');
      const areaText = areaCf ? areaCf.value : '';
      return this._normSearch(`${g.full_name} ${g.phone} ${g.email} ${g.company} ${g.job_title} ${grp} ${areaText}`).includes(qNorm);
    });
  },

  _renderGuestsDirectoryTable(filtered) {
    if (!filtered.length) {
      return `
        <div class="py-14 sm:py-16 px-4 text-center max-w-sm mx-auto">
          <div class="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center mb-3">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
          </div>
          <h4 class="text-sm font-semibold text-slate-900">Chưa có khách nào khớp bộ lọc</h4>
          <p class="text-xs text-slate-500 mt-1 leading-relaxed">Thêm khách mời hoặc nhập trực tiếp từ bảng Excel của bạn.</p>
          <div class="mt-3.5 flex flex-wrap justify-center gap-2">
            <button type="button" onclick="EventsUI.openGuestFormModal(null, null)" class="h-9 px-3.5 rounded-xl text-xs font-medium bg-slate-900 text-white cursor-pointer">+ Thêm khách mới</button>
            <button type="button" onclick="EventsUI.openGuestImportModal(null)" class="h-9 px-3.5 rounded-xl text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-800 cursor-pointer">Dán từ Excel</button>
          </div>
        </div>`;
    }

    const getAreaValue = (cfs) => {
      const hit = cfs.find(cf => cf.key.toLowerCase() === 'khu vực' || cf.key.toLowerCase() === 'khu vuc');
      return hit ? hit.value : '';
    };

    return `
      <div class="lg:hidden divide-y divide-slate-100">
        ${filtered.map(g => {
          const grp = EventsData.getGuestGroupLabel(g);
          const cfs = EventsData.normalizeCustomFields(g.custom_fields);
          const areaVal = getAreaValue(cfs);
          const salutation = EventsData.getGuestSalutation(g);
          const metaText = [grp, areaVal].filter(Boolean).join(' • ');
          return `
            <div onclick="EventsUI.openGuestFormModal('${this._esc(g.guest_id)}', null)" class="px-5 py-4 flex items-center justify-between gap-3 hover:bg-slate-50/70 active:bg-slate-100/70 transition-colors cursor-pointer">
              <div class="min-w-0 flex-1">
                <div class="flex items-baseline gap-1.5 min-w-0">
                  <span class="text-[14px] font-semibold text-slate-900 truncate">${salutation ? `${this._esc(salutation)} ` : ''}${this._esc(g.full_name)}</span>
                  ${metaText ? `<span class="text-[11px] text-slate-400 truncate shrink-0 max-w-[48%]">${this._esc(metaText)}</span>` : ''}
                </div>
                <div class="text-xs text-slate-500 mt-0.5 truncate">${this._esc([g.job_title, g.company].filter(Boolean).join(' • ') || '—')}</div>
                ${g.phone || g.email ? `<div class="text-xs font-mono text-slate-700 mt-0.5 truncate">${this._esc([g.phone, g.email].filter(Boolean).join(' • '))}</div>` : ''}
              </div>
              <svg class="w-4 h-4 text-slate-300 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
            </div>`;
        }).join('')}
      </div>

      <div class="hidden lg:block overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-slate-50/70 border-b border-slate-100 text-[11px] font-medium text-slate-500">
              <th class="py-2.5 pl-6 pr-3">Tên</th>
              <th class="py-2.5 px-3">Nhóm</th>
              <th class="py-2.5 px-3">SĐT / Email</th>
              <th class="py-2.5 px-3">Đơn vị / Chức vụ</th>
              <th class="py-2.5 px-3">Khu vực</th>
              <th class="py-2.5 pl-3 pr-6 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 text-xs">
            ${filtered.map(g => {
              const grp = EventsData.getGuestGroupLabel(g);
              const cfs = EventsData.normalizeCustomFields(g.custom_fields);
              const areaVal = getAreaValue(cfs);
              const salutation = EventsData.getGuestSalutation(g);
              return `
                <tr class="hover:bg-slate-50/70 transition-colors">
                  <td class="py-3 pl-6 pr-3">
                    <button type="button" onclick="EventsUI.openGuestFormModal('${this._esc(g.guest_id)}', null)" class="font-semibold text-slate-900 hover:underline text-left cursor-pointer">
                      ${salutation ? `<span class="font-normal text-slate-500">${this._esc(salutation)}</span> ` : ''}${this._esc(g.full_name)}
                    </button>
                  </td>
                  <td class="py-3 px-3 whitespace-nowrap text-slate-600">
                    ${grp ? this._esc(grp) : '<span class="text-slate-300">—</span>'}
                  </td>
                  <td class="py-3 px-3 font-mono text-slate-700">${this._esc(g.phone || '—')}${g.email ? `<div class="text-[11px] font-sans text-slate-400">${this._esc(g.email)}</div>` : ''}</td>
                  <td class="py-3 px-3 text-slate-600">${this._esc([g.company, g.job_title].filter(Boolean).join(' • ') || '—')}</td>
                  <td class="py-3 px-3 text-slate-600 whitespace-nowrap">${this._esc(areaVal || '—')}</td>
                  <td class="py-3 pl-3 pr-6 text-right whitespace-nowrap">
                    <div class="inline-flex items-center gap-1.5">
                      <button type="button" onclick="EventsUI.openGuestFormModal('${this._esc(g.guest_id)}', null)" class="w-8 h-8 rounded-xl bg-slate-100/80 hover:bg-slate-200/70 text-slate-600 hover:text-slate-900 inline-flex items-center justify-center transition-colors cursor-pointer" title="Sửa thông tin" aria-label="Sửa thông tin">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                      </button>
                      <button type="button" onclick="EventsUI.confirmDeleteGuest('${this._esc(g.guest_id)}')" class="w-8 h-8 rounded-xl bg-rose-50/80 hover:bg-rose-100/80 text-rose-600 inline-flex items-center justify-center transition-colors cursor-pointer" title="Xóa khách mời" aria-label="Xóa khách mời">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                      </button>
                    </div>
                  </td>
                </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>`;
  },

  setGuestGroupFilter(groupKey) {
    this.state.guestGroupFilter = groupKey;
    this.render();
  },

  setGuestSearch(val) {
    this.state.guestSearch = val;
    const slot = document.getElementById('guests-directory-list-slot');
    if (slot) {
      slot.innerHTML = this._renderGuestsDirectoryTable(this._getFilteredGuests());
    } else {
      this.render();
    }
  },

  // ---------------------------------------------------------------------------
  // MODAL HELPERS & CALL FOCUS MODE
  // ---------------------------------------------------------------------------
  closeModal(modalId) {
    const el = document.getElementById(modalId);
    if (el && window.App) App.closeModalEl(el);
  },

  startCallQueue(eventId) {
    const queue = EventsData.getCallQueue(eventId);
    if (!queue.length) {
      if (window.Toast) Toast.show('Tất cả khách trong sự kiện đã có kết quả (Tham gia hoặc Từ chối).', 'info');
      return;
    }
    this.state.callQueue = queue.map(q => q.id);
    this.state.callQueueIndex = 0;
    this.openCallModal(this.state.callQueue[0], true);
  },

  openCallModal(eventGuestId, queueMode = false) {
    const eg = EventsData.eventGuests.find(item => item.id === eventGuestId);
    if (!eg) return;

    this.state.activeEventGuestId = eventGuestId;
    this.state.queueMode = queueMode;
    this.state.showScriptPreview = false;

    const initialStatus = eg.rsvp_status === 'CHUA_GOI' ? 'THAM_GIA' : eg.rsvp_status;
    this.state.callForm = {
      rsvp_status: initialStatus,
      companion_count: parseInt(eg.companion_count, 10) || 0,
      delegate_enabled: Boolean((eg.delegate_name || '').trim()),
      delegate_name: eg.delegate_name || '',
      delegate_contact: eg.delegate_contact || '',
      sentiment: eg.sentiment || 'neutral',
      decline_reason: eg.decline_reason || '',
      special_tags: Array.isArray(eg.special_tags) ? [...eg.special_tags] : [],
      feedback_summary: eg.feedback_summary || '',
      callback_at: this._toLocalDatetimeInput(eg.callback_at)
    };

    this._renderCallModalBody();
    const modal = document.getElementById('event-call-modal');
    if (modal && window.App) App.openModalEl(modal);
  },

  _renderCallModalBody() {
    const box = document.getElementById('event-call-modal-body');
    if (!box) return;

    const eg = EventsData.eventGuests.find(item => item.id === this.state.activeEventGuestId);
    if (!eg) return;
    const guest = EventsData.guests.find(g => g.guest_id === eg.guest_id) || { full_name: 'Khách mời', phone: '', company: '', job_title: '', tier: '' };
    const ev = EventsData.events.find(e => e.event_id === eg.event_id);
    const grp = EventsData.getGuestGroupLabel(guest);
    const logs = EventsData.callLogs.filter(l => l.event_guest_id === eg.id).slice(0, 5);
    const usedDeclineReasons = EventsData.getEventUsedDeclineReasons(eg.event_id);
    const sum = EventsData.getEventSummary(eg.event_id);
    const f = this.state.callForm;
    const isLastInQueue = this.state.queueMode && this.state.callQueue.length > 0 && (this.state.callQueueIndex + 1 >= this.state.callQueue.length);

    const progressBadge = sum.notCalled === 0
      ? `<span class="px-2 py-0.5 rounded-md bg-emerald-100/90 text-emerald-800 text-[10.5px] font-semibold">Đã xong vòng chưa gọi</span>`
      : `<span class="text-[11px] text-slate-600">Còn <b class="text-slate-900">${sum.notCalled}</b> chưa gọi</span>`;

    const roundPct = this.state.queueMode && this.state.callQueue.length > 0
      ? Math.round(((this.state.callQueueIndex + 1) / this.state.callQueue.length) * 100)
      : sum.contactRate;

    const queueHeader = this.state.queueMode && this.state.callQueue.length > 0 ? `
      <div class="space-y-1">
        <div class="flex items-center justify-between text-[11px] text-amber-800">
          <span class="font-medium">Vòng gọi ${this.state.callQueueIndex + 1}/${this.state.callQueue.length}</span>
          <span class="font-mono tabular-nums">${roundPct}%</span>
        </div>
        <div class="h-1 w-full bg-amber-100 rounded-full overflow-hidden">
          <div class="h-full bg-amber-500 rounded-full transition-colors duration-300" style="width:${roundPct}%"></div>
        </div>
      </div>` : `
      <div class="space-y-1">
        <div class="flex items-center justify-between text-[11px] text-slate-500">
          <span>Tiến độ <b class="text-slate-800">${sum.contacted}/${sum.totalInvited}</b> (${sum.contactRate}%)</span>
          ${progressBadge}
        </div>
        <div class="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
          <div class="h-full bg-emerald-500 rounded-full transition-colors duration-300" style="width:${sum.contactRate}%"></div>
        </div>
      </div>`;

    const rsvpRadios = ['THAM_GIA', 'CAN_NHAC', 'HEN_GOI_LAI', 'KHONG_NGHE_MAY', 'TU_CHOI'].map(key => {
      const cfg = EventsData.RSVP_STATUSES[key];
      const active = f.rsvp_status === key;
      return `
        <label class="h-8 px-3 rounded-xl transition-colors cursor-pointer inline-flex items-center gap-1.5 text-xs ${active ? 'bg-slate-900 text-white font-semibold shadow-2xs' : 'bg-slate-100/80 hover:bg-slate-200/70 text-slate-700 font-medium'}">
          <input type="radio" name="call_rsvp_status" value="${key}" ${active ? 'checked' : ''}
            onchange="EventsUI.updateCallFormField('rsvp_status', '${key}')" class="sr-only">
          <span class="w-1.5 h-1.5 rounded-full ${active ? 'bg-emerald-400' : cfg.dot} shrink-0"></span>
          <span>${this._esc(cfg.label)}</span>
        </label>`;
    }).join('');

    const callScript = EventsData.buildZaloInviteText(ev, guest);

    box.innerHTML = `
      <!-- Fixed Modal Header (Never clipped on scroll) -->
      <div class="px-5 pt-5 pb-3 border-b border-slate-100 shrink-0 space-y-2.5">
        <div class="flex items-start justify-between gap-3">
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <h3 class="text-base font-bold text-slate-900">${this._esc(EventsData.getGuestDisplayName(guest))}</h3>
              ${grp ? `<span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-medium">${this._esc(grp)}</span>` : ''}
            </div>
            <p class="text-xs text-slate-500 mt-0.5 truncate">${this._esc([guest.job_title, guest.company].filter(Boolean).join(' • ') || 'Chưa cập nhật đơn vị')}</p>
          </div>
          <button type="button" onclick="EventsUI.closeModal('event-call-modal')" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center shrink-0 cursor-pointer" aria-label="Đóng">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
        ${queueHeader}
      </div>

      <!-- Scrollable Body -->
      <div class="px-5 py-4 overflow-y-auto flex-1 space-y-3 text-xs">
        <!-- Call Actions Row -->
        <div class="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
          ${guest.phone ? `
            <a href="tel:${this._esc(guest.phone)}"
              class="h-10 sm:h-9 px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 shadow-2xs">
              <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              <span class="truncate">Gọi ${this._esc(guest.phone)}</span>
            </a>` : `<span class="h-10 sm:h-9 flex items-center text-xs text-slate-400">Chưa có SĐT</span>`}
          <button type="button" onclick="EventsUI.toggleScriptPreview()"
            class="h-10 sm:h-9 px-3.5 rounded-xl bg-slate-100/80 hover:bg-slate-200/70 text-xs font-medium text-slate-700 cursor-pointer">
            ${this.state.showScriptPreview ? 'Ẩn kịch bản gọi' : 'Xem kịch bản gọi'}
          </button>
        </div>

        ${this.state.showScriptPreview ? `
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-xs text-slate-700 whitespace-pre-line leading-relaxed">${this._esc(callScript)}</div>` : ''}

        <!-- Call Outcome Chips -->
        <div>
          <label class="block font-semibold text-slate-700 mb-1.5">Kết quả cuộc gọi *</label>
          <div class="flex flex-wrap gap-1.5">${rsvpRadios}</div>
        </div>

        ${f.rsvp_status === 'THAM_GIA' ? `
          <div class="space-y-2">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-emerald-50/60 border border-emerald-200/70">
                <div class="min-w-0">
                  <div class="font-semibold text-emerald-950 truncate">Số người đi kèm</div>
                  <div class="text-[11px] text-emerald-700">Tổng giữ chỗ: <b>${1 + (parseInt(f.companion_count, 10) || 0)}</b></div>
                </div>
                <div class="inline-flex items-center gap-1.5 shrink-0">
                  <button type="button" onclick="EventsUI.stepCompanion(-1)" class="w-9 h-9 sm:w-7 sm:h-7 rounded-lg bg-white border border-emerald-200 text-slate-800 font-bold cursor-pointer">−</button>
                  <span class="w-5 text-center font-bold text-sm text-emerald-950 tabular-nums">${f.companion_count}</span>
                  <button type="button" onclick="EventsUI.stepCompanion(1)" class="w-9 h-9 sm:w-7 sm:h-7 rounded-lg bg-white border border-emerald-200 text-slate-800 font-bold cursor-pointer">+</button>
                </div>
              </div>

              <label class="flex items-center gap-2.5 px-3 py-2 rounded-xl border transition-colors cursor-pointer ${f.delegate_enabled ? 'border-sky-300 bg-sky-50/50 text-sky-950' : 'border-slate-200/80 bg-slate-50/60 text-slate-700 hover:bg-slate-50'}">
                <input type="checkbox" ${f.delegate_enabled ? 'checked' : ''} onchange="EventsUI.updateCallFormField('delegate_enabled', this.checked)" class="w-4 h-4 rounded border-slate-300 text-slate-900 shrink-0 cursor-pointer">
                <div class="min-w-0">
                  <div class="font-semibold truncate">Cử người đi thay</div>
                  <div class="text-[11px] text-slate-500 truncate">Khách nhờ người khác dự hộ</div>
                </div>
              </label>
            </div>

            ${f.delegate_enabled ? `
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input type="text" value="${this._esc(f.delegate_name)}" oninput="EventsUI.state.callForm.delegate_name = this.value"
                  placeholder="Tên người đi thay *"
                  class="w-full min-h-[40px] sm:min-h-[36px] rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-sm sm:text-xs text-slate-900">
                <input type="text" value="${this._esc(f.delegate_contact)}" oninput="EventsUI.state.callForm.delegate_contact = this.value"
                  placeholder="SĐT / Chức vụ (nếu có)"
                  class="w-full min-h-[40px] sm:min-h-[36px] rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-sm sm:text-xs text-slate-900">
              </div>` : ''}
          </div>` : ''}

        ${f.rsvp_status === 'TU_CHOI' ? `
          <div class="space-y-1.5">
            <label class="block font-semibold text-slate-700">Lý do khách từ chối</label>
            <input type="text" value="${this._esc(f.decline_reason)}" oninput="EventsUI.state.callForm.decline_reason = this.value"
              placeholder="Nhập lý do khách chia sẻ (vd: đi công tác, trùng lịch...)"
              class="w-full min-h-[42px] sm:min-h-0 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white p-2.5 text-sm sm:text-xs text-slate-900">
            ${usedDeclineReasons.length ? `
              <div class="flex flex-wrap gap-1.5">
                ${usedDeclineReasons.map(reason => `
                  <button type="button" onclick="EventsUI.updateCallFormField('decline_reason', '${this._esc(reason)}')"
                    class="min-h-[34px] sm:min-h-[28px] px-2.5 rounded-full text-[11px] border cursor-pointer ${f.decline_reason === reason ? 'bg-rose-600 border-rose-600 text-white font-semibold' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}">
                    ${this._esc(reason)}
                  </button>`).join('')}
              </div>` : ''}
          </div>` : ''}

        ${(f.rsvp_status === 'HEN_GOI_LAI' || f.rsvp_status === 'CAN_NHAC' || f.rsvp_status === 'KHONG_NGHE_MAY') ? `
          <div class="p-2.5 rounded-xl bg-amber-50/50 border border-amber-200/70 space-y-2">
            <label class="block font-semibold text-amber-950">Nhắc lịch gọi lại</label>
            <div class="flex flex-wrap gap-1.5">
              <button type="button" onclick="EventsUI.setCallbackPreset('2h')" class="min-h-[34px] sm:min-h-0 px-2.5 py-1 rounded-lg bg-white border border-amber-200 text-[11px] font-medium text-amber-900 cursor-pointer">+2 tiếng nữa</button>
              <button type="button" onclick="EventsUI.setCallbackPreset('15h')" class="min-h-[34px] sm:min-h-0 px-2.5 py-1 rounded-lg bg-white border border-amber-200 text-[11px] font-medium text-amber-900 cursor-pointer">Chiều nay 15:00</button>
              <button type="button" onclick="EventsUI.setCallbackPreset('tomorrow9h')" class="min-h-[34px] sm:min-h-0 px-2.5 py-1 rounded-lg bg-white border border-amber-200 text-[11px] font-medium text-amber-900 cursor-pointer">Sáng mai 09:00</button>
            </div>
            <input type="datetime-local" value="${this._esc(f.callback_at)}" oninput="EventsUI.state.callForm.callback_at = this.value"
              class="w-full min-h-[42px] sm:min-h-0 rounded-lg border border-amber-200 bg-white px-3 py-1.5 text-sm sm:text-xs text-slate-800">
          </div>` : ''}

        <div>
          <label class="block font-semibold text-slate-700 mb-1">2. Ý kiến / Ghi chú từ khách</label>
          <textarea rows="2" oninput="EventsUI.state.callForm.feedback_summary = this.value"
            placeholder="Ghi lại ý kiến, góp ý hoặc yêu cầu cụ thể của khách trong cuộc gọi..."
            class="w-full rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white p-2.5 text-sm sm:text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900/10">${this._esc(f.feedback_summary)}</textarea>
        </div>

        ${logs.length ? `
          <div class="pt-2 border-t border-slate-100 space-y-1">
            <div class="text-[11px] font-semibold text-slate-400">Lịch sử gọi gần nhất (${logs.length})</div>
            ${logs.slice(0, 2).map(l => {
              const ost = EventsData.RSVP_STATUSES[l.outcome]?.label || l.outcome;
              return `<div class="text-[11px] text-slate-500 flex justify-between gap-2"><span class="truncate"><b>${this._esc(ost)}</b>${l.note ? ` — ${this._esc(l.note)}` : ''}</span><span class="shrink-0 text-slate-400">${this._fmtDateTimeVn(l.called_at)}</span></div>`;
            }).join('')}
          </div>` : ''}

        <div class="pt-3 border-t border-slate-100 space-y-2">
          <div class="grid grid-cols-2 sm:flex sm:items-center sm:justify-end gap-2">
            <button type="button" onclick="EventsUI.saveCallOutcome(false)"
              class="h-10 sm:h-9 px-4 rounded-xl bg-slate-100/80 hover:bg-slate-200/70 text-slate-700 text-xs font-medium cursor-pointer">
              Lưu &amp; Đóng
            </button>
            <button type="button" onclick="EventsUI.saveCallOutcome(true)"
              class="h-10 sm:h-9 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium cursor-pointer">
              ${isLastInQueue ? 'Lưu &amp; Hoàn tất vòng →' : 'Lưu &amp; Tiếp →'}
            </button>
          </div>
          ${this._isEventAdmin() ? `
            <div class="text-center sm:text-right">
              <button type="button" onclick="EventsUI.closeModal('event-call-modal'); EventsUI.removeGuestFromEvent('${this._esc(eg.id)}')"
                class="text-xs font-medium text-rose-600 hover:underline py-1 cursor-pointer">
                Gỡ khỏi sự kiện
              </button>
            </div>` : ''}
        </div>
      </div>`;
  },

  updateCallFormField(field, value) {
    this.state.callForm[field] = value;
    this._renderCallModalBody();
  },

  stepCompanion(delta) {
    const cur = parseInt(this.state.callForm.companion_count, 10) || 0;
    this.state.callForm.companion_count = Math.max(0, Math.min(20, cur + delta));
    this._renderCallModalBody();
  },

  toggleScriptPreview() {
    this.state.showScriptPreview = !this.state.showScriptPreview;
    this._renderCallModalBody();
  },

  setCallbackPreset(preset) {
    const d = new Date();
    if (preset === '2h') d.setHours(d.getHours() + 2);
    else if (preset === '15h') d.setHours(15, 0, 0, 0);
    else if (preset === 'tomorrow9h') {
      d.setDate(d.getDate() + 1);
      d.setHours(9, 0, 0, 0);
    }
    this.state.callForm.callback_at = this._toLocalDatetimeInput(d.toISOString());
    this._renderCallModalBody();
  },

  stepCallQueue(delta) {
    const nextIdx = this.state.callQueueIndex + delta;
    if (nextIdx < 0 || nextIdx >= this.state.callQueue.length) return;
    this.state.callQueueIndex = nextIdx;
    this.openCallModal(this.state.callQueue[nextIdx], true);
  },

  async saveCallOutcome(goNext = false) {
    const egId = this.state.activeEventGuestId;
    if (!egId) return;
    const res = await EventsData.logCallOutcome(egId, this.state.callForm);
    if (!res.success) {
      if (window.Toast) Toast.show(res.error || 'Không lưu được kết quả gọi.', 'error');
      return;
    }

    this.render();
    if (window.Toast) Toast.show('Đã lưu kết quả gọi điện.', 'success');

    if (goNext) {
      const eventId = res.eventGuest.event_id;
      if (this.state.queueMode) {
        if (this.state.callQueueIndex + 1 < this.state.callQueue.length) {
          this.state.callQueueIndex += 1;
          this.openCallModal(this.state.callQueue[this.state.callQueueIndex], true);
          return;
        }
        this._renderRoundCompleteModalBody(eventId);
        return;
      }

      const nextQueue = EventsData.getCallQueue(eventId).filter(q => q.id !== egId);
      if (nextQueue.length) {
        this.state.callQueue = nextQueue.map(q => q.id);
        this.state.callQueueIndex = 0;
        this.openCallModal(this.state.callQueue[0], true);
        return;
      }
      this._renderRoundCompleteModalBody(eventId);
      return;
    }

    this.closeModal('event-call-modal');
  },

  _renderRoundCompleteModalBody(eventId) {
    const box = document.getElementById('event-call-modal-body');
    if (!box) return;
    const sum = EventsData.getEventSummary(eventId);
    const pendingRetry = EventsData.getCallQueue(eventId);
    const roundSize = this.state.callQueue?.length || sum.totalInvited;

    box.innerHTML = `
      <div class="text-center py-4 space-y-4">
        <div class="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200/80 text-emerald-600 mx-auto flex items-center justify-center">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M5 13l4 4L19 7"/></svg>
        </div>
        <div>
          <h3 class="text-base font-bold text-slate-900">
            ${pendingRetry.length === 0 ? 'Đã hoàn tất toàn bộ danh sách!' : `Đã gọi xong 1 vòng (${roundSize} khách)!`}
          </h3>
          <p class="text-xs text-slate-500 mt-1 leading-relaxed max-w-sm mx-auto">
            ${pendingRetry.length === 0
              ? 'Tất cả khách mời trong sự kiện đã có kết quả chốt (Tham gia hoặc Từ chối).'
              : `Bạn đã đi hết lượt gọi hiện tại. Còn ${pendingRetry.length} khách đang Hẹn gọi lại / Cân nhắc / Không nghe máy.`}
          </p>
        </div>

        <div class="grid grid-cols-3 gap-2 text-xs bg-slate-50 rounded-2xl p-3 border border-slate-100">
          <div>
            <div class="text-[11px] text-slate-500">Tham gia</div>
            <div class="text-base font-bold text-emerald-700 font-display">${sum.confirmedCount}</div>
          </div>
          <div>
            <div class="text-[11px] text-slate-500">Chờ gọi lại</div>
            <div class="text-base font-bold text-amber-700 font-display">${pendingRetry.length}</div>
          </div>
          <div>
            <div class="text-[11px] text-slate-500">Từ chối</div>
            <div class="text-base font-bold text-rose-700 font-display">${sum.declinedCount}</div>
          </div>
        </div>

        <div class="grid ${pendingRetry.length > 0 ? 'grid-cols-2' : 'grid-cols-1'} gap-2 pt-2">
          <button type="button" onclick="EventsUI.closeModal('event-call-modal')"
            class="h-10 sm:h-9 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-medium cursor-pointer">
            Đóng
          </button>
          ${pendingRetry.length > 0 ? `
            <button type="button" onclick="EventsUI.startCallQueue('${this._esc(eventId)}')"
              class="h-10 sm:h-9 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium cursor-pointer">
              Gọi vòng tiếp (${pendingRetry.length}) →
            </button>` : ''}
        </div>
      </div>`;
  },

  async removeGuestFromEvent(eventGuestId) {
    if (!this._isEventAdmin()) return;
    if (!confirm('Gỡ khách mời này khỏi sự kiện? (Khách vẫn được giữ trong Danh bạ tổng)')) return;
    await EventsData.removeGuestFromEvent(eventGuestId);
    this.render();
    if (window.Toast) Toast.show('Đã gỡ khách khỏi sự kiện.', 'info');
  },

  async confirmDeleteGuest(guestId) {
    if (!this._isEventAdmin()) return;
    if (!confirm('Xóa vĩnh viễn khách này khỏi Danh bạ tổng và mọi sự kiện?')) return;
    await EventsData.deleteGuest(guestId);
    this.render();
    if (window.Toast) Toast.show('Đã xóa khách mời.', 'info');
  },

  // ---------------------------------------------------------------------------
  // MODAL: TẠO / SỬA SỰ KIỆN
  // ---------------------------------------------------------------------------
  openEventFormModal(editEventId = null) {
    if (!this._isEventAdmin()) return;
    const box = document.getElementById('event-form-modal-body');
    if (!box) return;
    const ev = editEventId ? EventsData.events.find(e => e.event_id === editEventId) : null;
    const todayIso = new Date().toISOString().slice(0, 10);

    box.innerHTML = `
      <div class="px-5 pt-5 pb-3 border-b border-slate-100 flex items-center justify-between shrink-0">
        <h3 class="text-sm font-bold text-slate-900">${ev ? 'Cập nhật sự kiện' : 'Tạo sự kiện mới'}</h3>
        <button type="button" onclick="EventsUI.closeModal('event-form-modal')" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center cursor-pointer" aria-label="Đóng">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>

      <form onsubmit="EventsUI.submitEventForm(event, ${ev ? `'${this._esc(ev.event_id)}'` : 'null'})" class="px-5 py-4 overflow-y-auto flex-1 space-y-3.5 text-xs">
        <div>
          <label class="block font-medium text-slate-700 mb-1">Tên sự kiện *</label>
          <input name="title" type="text" required value="${this._esc(ev?.title || '')}" placeholder="Ví dụ: Hội nghị Khách hàng Q4"
            class="w-full rounded-xl border border-slate-200 bg-slate-50/80 focus:bg-white p-2.5 text-sm sm:text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10">
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div>
            <label class="block font-medium text-slate-700 mb-1">Ngày tổ chức *</label>
            <input name="event_date" type="date" required value="${this._esc(ev?.event_date || todayIso)}"
              class="w-full rounded-xl border border-slate-200 bg-slate-50/80 p-2.5 text-sm sm:text-xs text-slate-900">
          </div>
          <div>
            <label class="block font-medium text-slate-700 mb-1">Giờ bắt đầu</label>
            <input name="start_time" type="time" value="${this._esc((ev?.start_time || '08:30').slice(0, 5))}"
              class="w-full rounded-xl border border-slate-200 bg-slate-50/80 p-2.5 text-sm sm:text-xs text-slate-900">
          </div>
          <div>
            <label class="block font-medium text-slate-700 mb-1">Giờ kết thúc</label>
            <input name="end_time" type="time" value="${this._esc((ev?.end_time || '11:30').slice(0, 5))}"
              class="w-full rounded-xl border border-slate-200 bg-slate-50/80 p-2.5 text-sm sm:text-xs text-slate-900">
          </div>
        </div>

        <div>
          <label class="block font-medium text-slate-700 mb-1">Địa điểm</label>
          <input name="location" type="text" value="${this._esc(ev?.location || '')}" placeholder="Địa điểm tổ chức..."
            class="w-full min-h-[44px] sm:min-h-[40px] rounded-xl border border-slate-200 bg-slate-50/80 focus:bg-white p-2.5 text-sm sm:text-xs text-slate-900">
        </div>

        <div>
          <label class="block font-medium text-slate-700 mb-1">Kịch bản gọi điện <span class="text-slate-400 font-normal">(hỗ trợ {ten_khach}, {cong_ty})</span></label>
          <textarea name="invite_script" rows="3" placeholder="Để trống nếu dùng mẫu mặc định tự động điền ngày giờ & địa điểm..."
            class="w-full rounded-xl border border-slate-200 bg-slate-50/80 focus:bg-white p-2.5 text-slate-900">${this._esc(ev?.invite_script || '')}</textarea>
        </div>

        <div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          ${ev ? `<button type="button" onclick="EventsUI.confirmDeleteEvent('${this._esc(ev.event_id)}')" class="min-h-[38px] px-3 rounded-xl text-rose-600 hover:bg-rose-50 font-medium cursor-pointer">Xóa sự kiện</button>` : '<span></span>'}
          <div class="flex items-center gap-2">
            <button type="button" onclick="EventsUI.closeModal('event-form-modal')" class="min-h-[40px] px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium cursor-pointer">Hủy</button>
            <button type="submit" class="min-h-[40px] px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold cursor-pointer">${ev ? 'Cập nhật' : 'Tạo sự kiện'}</button>
          </div>
        </div>
      </form>`;

    const modal = document.getElementById('event-form-modal');
    if (modal && window.App) App.openModalEl(modal);
  },

  async submitEventForm(e, editEventId = null) {
    e.preventDefault();
    const fd = new FormData(e.target);
    const existingEv = editEventId ? EventsData.events.find(item => item.event_id === editEventId) : null;
    const res = await EventsData.saveEvent({
      title: fd.get('title'),
      event_date: fd.get('event_date'),
      start_time: fd.get('start_time'),
      end_time: fd.get('end_time'),
      location: fd.get('location'),
      target_capacity: existingEv?.target_capacity || 50,
      status: existingEv?.status || 'INVITING',
      invite_script: fd.get('invite_script')
    }, editEventId);

    if (!res.success) {
      if (window.Toast) Toast.show(res.error || 'Không thể lưu sự kiện.', 'error');
      return;
    }

    this.closeModal('event-form-modal');
    if (!editEventId) {
      this.state.selectedEventId = res.event.event_id;
      if (window.BookingUI) BookingUI.switchTab('event-calls');
    } else {
      this.render();
    }
    if (window.Toast) Toast.show(editEventId ? 'Đã cập nhật sự kiện.' : 'Đã tạo sự kiện mới!', 'success');
  },

  async confirmDeleteEvent(eventId) {
    if (!confirm('Xóa sự kiện này và toàn bộ kết quả mời của sự kiện? (Danh bạ khách tổng vẫn được giữ)')) return;
    await EventsData.deleteEvent(eventId);
    this.closeModal('event-form-modal');
    this.state.selectedEventId = this._getLatestEventId();
    if (window.BookingUI) BookingUI.switchTab('event-list');
    else this.render('event-list');
    if (window.Toast) Toast.show('Đã xóa sự kiện.', 'info');
  },

  // ---------------------------------------------------------------------------
  // MODAL: CHI TIẾT / THÊM / SỬA KHÁCH MỜI
  // ---------------------------------------------------------------------------
  openGuestFormModal(editGuestId = null, attachEventId = null) {
    if (!this._isEventAdmin()) return;
    const g = editGuestId ? EventsData.guests.find(item => item.guest_id === editGuestId) : null;
    const allCfs = g ? EventsData.normalizeCustomFields(g.custom_fields) : [];
    const areaCf = allCfs.find(cf => cf.key.toLowerCase() === 'khu vực' || cf.key.toLowerCase() === 'khu vuc');
    const areaVal = areaCf ? areaCf.value : '';
    const salutationVal = g ? EventsData.getGuestSalutation(g) : '';

    const box = document.getElementById('guest-form-modal-body');
    if (!box) return;

    const existingGroups = EventsData.getExistingGuestGroups().map(x => x.group);

    box.innerHTML = `
      <div class="px-5 pt-5 pb-3 border-b border-slate-100 flex items-center justify-between shrink-0">
        <div>
          <h3 class="text-sm font-bold text-slate-900">${g ? 'Sửa thông tin khách mời' : 'Thêm khách mời mới'}</h3>
          <p class="text-[11px] text-slate-500">Thông tin liên hệ dùng chung cho các sự kiện</p>
        </div>
        <button type="button" onclick="EventsUI.closeModal('guest-form-modal')" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center shrink-0 cursor-pointer" aria-label="Đóng">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>

      <form onsubmit="EventsUI.submitGuestForm(event, ${g ? `'${this._esc(g.guest_id)}'` : 'null'}, ${attachEventId ? `'${this._esc(attachEventId)}'` : 'null'})" class="px-5 py-4 overflow-y-auto flex-1 space-y-3 text-xs">
        <div class="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-2.5">
          <div class="sm:col-span-3">
            <label class="block font-medium text-slate-700 mb-1">Danh xưng</label>
            <select name="salutation" class="w-full min-h-[44px] sm:min-h-[40px] rounded-xl border border-slate-200 bg-slate-50/80 focus:bg-white px-3 py-2 text-sm sm:text-xs text-slate-900">
              <option value="" ${!salutationVal ? 'selected' : ''}>—</option>
              <option value="Ông" ${salutationVal === 'Ông' ? 'selected' : ''}>Ông</option>
              <option value="Bà" ${salutationVal === 'Bà' ? 'selected' : ''}>Bà</option>
              <option value="Mr." ${salutationVal === 'Mr.' ? 'selected' : ''}>Mr.</option>
              <option value="Ms." ${salutationVal === 'Ms.' ? 'selected' : ''}>Ms.</option>
            </select>
          </div>
          <div class="sm:col-span-5">
            <label class="block font-medium text-slate-700 mb-1">Họ và tên *</label>
            <input name="full_name" type="text" required value="${this._esc(g?.full_name || '')}" placeholder="Nguyễn Văn A"
              class="w-full min-h-[44px] sm:min-h-[40px] rounded-xl border border-slate-200 bg-slate-50/80 focus:bg-white px-3 py-2.5 text-sm sm:text-xs text-slate-900">
          </div>
          <div class="sm:col-span-4">
            <label class="block font-medium text-slate-700 mb-1">Số điện thoại</label>
            <input name="phone" type="tel" value="${this._esc(g?.phone || '')}" placeholder="0901234567"
              class="w-full min-h-[44px] sm:min-h-[40px] rounded-xl border border-slate-200 bg-slate-50/80 focus:bg-white px-3 py-2.5 text-sm sm:text-xs font-mono text-slate-900">
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-2.5">
          <div>
            <label class="block font-medium text-slate-700 mb-1">Đơn vị / Công ty</label>
            <input name="company" type="text" value="${this._esc(g?.company || '')}" placeholder="Công ty / Tổ chức"
              class="w-full min-h-[44px] sm:min-h-[40px] rounded-xl border border-slate-200 bg-slate-50/80 focus:bg-white px-3 py-2.5 text-sm sm:text-xs text-slate-900">
          </div>
          <div>
            <label class="block font-medium text-slate-700 mb-1">Chức vụ</label>
            <input name="job_title" type="text" value="${this._esc(g?.job_title || '')}" placeholder="Giám đốc / Trưởng phòng..."
              class="w-full min-h-[44px] sm:min-h-[40px] rounded-xl border border-slate-200 bg-slate-50/80 focus:bg-white px-3 py-2.5 text-sm sm:text-xs text-slate-900">
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-2.5">
          <div>
            <label class="block font-medium text-slate-700 mb-1">Nhóm khách <span class="text-slate-400 font-normal">(tự nhập hoặc chọn)</span></label>
            <input name="tier" type="text" list="guest-groups-datalist" value="${this._esc(g?.tier || '')}" placeholder="VIP, Đối tác, Báo chí..."
              class="w-full min-h-[44px] sm:min-h-[40px] rounded-xl border border-slate-200 bg-slate-50/80 focus:bg-white px-3 py-2.5 text-sm sm:text-xs text-slate-900">
            <datalist id="guest-groups-datalist">
              ${existingGroups.map(grp => `<option value="${this._esc(grp)}"></option>`).join('')}
            </datalist>
          </div>
          <div>
            <label class="block font-medium text-slate-700 mb-1">Email (nếu có)</label>
            <input name="email" type="email" value="${this._esc(g?.email || '')}" placeholder="khach@congty.vn"
              class="w-full min-h-[44px] sm:min-h-[40px] rounded-xl border border-slate-200 bg-slate-50/80 focus:bg-white px-3 py-2.5 text-sm sm:text-xs text-slate-900">
          </div>
        </div>

        <div>
          <label class="block font-medium text-slate-700 mb-1">Khu vực</label>
          <input name="area" type="text" value="${this._esc(areaVal)}" placeholder="TP.HCM, Hà Nội, Miền Tây..."
            class="w-full min-h-[44px] sm:min-h-[40px] rounded-xl border border-slate-200 bg-slate-50/80 focus:bg-white px-3 py-2.5 text-sm sm:text-xs text-slate-900">
        </div>

        <div class="pt-3 border-t border-slate-100 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2">
          ${g ? `
            <button type="button" onclick="EventsUI.closeModal('guest-form-modal'); EventsUI.confirmDeleteGuest('${this._esc(g.guest_id)}')" class="h-10 sm:h-9 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-medium cursor-pointer transition-colors">Xóa khách mời</button>
          ` : '<span></span>'}
          <div class="grid grid-cols-2 sm:flex sm:items-center gap-2">
            <button type="button" onclick="EventsUI.closeModal('guest-form-modal')" class="h-10 sm:h-9 px-4 rounded-xl bg-slate-100/80 hover:bg-slate-200/70 text-slate-700 text-xs font-medium cursor-pointer transition-colors">Hủy</button>
            <button type="submit" class="h-10 sm:h-9 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium cursor-pointer transition-colors shadow-2xs">${g ? 'Lưu thay đổi' : 'Lưu khách mời'}</button>
          </div>
        </div>
      </form>`;

    const modal = document.getElementById('guest-form-modal');
    if (modal && window.App) App.openModalEl(modal);
  },

  async submitGuestForm(e, editGuestId = null, attachEventId = null) {
    e.preventDefault();
    const fd = new FormData(e.target);
    const areaVal = (fd.get('area') || '').toString().trim();
    const salutationVal = (fd.get('salutation') || '').toString().trim();
    const existingGuest = editGuestId ? EventsData.guests.find(item => item.guest_id === editGuestId) : null;
    const otherFields = existingGuest
      ? EventsData.normalizeCustomFields(existingGuest.custom_fields).filter(cf => {
          const k = (cf.key || '').trim().toLowerCase();
          return k && k !== 'khu vực' && k !== 'khu vuc' && k !== 'danh xưng' && k !== 'danh xung' && k !== 'xưng hô' && k !== 'xung ho';
        })
      : [];
    const customFields = [
      ...(salutationVal ? [{ key: 'Danh xưng', value: salutationVal }] : []),
      ...(areaVal ? [{ key: 'Khu vực', value: areaVal }] : []),
      ...otherFields
    ];

    const res = await EventsData.saveGuest({
      full_name: fd.get('full_name'),
      phone: fd.get('phone'),
      company: fd.get('company'),
      job_title: fd.get('job_title'),
      tier: fd.get('tier'),
      email: fd.get('email'),
      static_notes: '',
      custom_fields: customFields
    }, editGuestId);

    if (!res.success) {
      if (window.Toast) Toast.show(res.error || 'Không thể lưu khách mời.', 'error');
      return;
    }

    if (attachEventId && res.guest?.guest_id) {
      await EventsData.addGuestsToEvent(attachEventId, [res.guest.guest_id]);
    }

    this.closeModal('guest-form-modal');
    this.render();
    if (window.Toast) Toast.show(editGuestId ? 'Đã cập nhật thông tin khách.' : 'Đã thêm khách mời!', 'success');
  },

  // ---------------------------------------------------------------------------
  // MODAL: KÉO KHÁCH TỪ DANH BẠ TỔNG VÀO SỰ KIỆN
  // ---------------------------------------------------------------------------
  openPickGuestsModal(eventId) {
    if (!this._isEventAdmin()) return;
    this.state.pickEventId = eventId;
    this.state.pickSearch = '';
    this.state.pickGroupFilter = 'ALL';
    this.state.pickSelectedIds = new Set();
    this._renderPickGuestsBody();
    const modal = document.getElementById('event-pick-guests-modal');
    if (modal && window.App) App.openModalEl(modal);
  },

  _renderPickGuestsBody() {
    const box = document.getElementById('event-pick-guests-modal-body');
    if (!box) return;
    const eventId = this.state.pickEventId;
    const alreadyIds = new Set(EventsData.eventGuests.filter(eg => eg.event_id === eventId).map(eg => eg.guest_id));
    const qNorm = this._normSearch(this.state.pickSearch);
    const existingGroups = EventsData.getExistingGuestGroups();

    const available = EventsData.guests.filter(g => {
      if (alreadyIds.has(g.guest_id)) return false;
      const grp = EventsData.getGuestGroupLabel(g);
      if (this.state.pickGroupFilter !== 'ALL' && grp !== this.state.pickGroupFilter) return false;
      if (!qNorm) return true;
      return this._normSearch(`${g.full_name} ${g.phone} ${g.company} ${grp}`).includes(qNorm);
    });

    box.innerHTML = `
      <div class="px-5 pt-5 pb-3 border-b border-slate-100 flex items-center justify-between shrink-0">
        <div>
          <h3 class="text-sm font-bold text-slate-900">Chọn khách từ Danh bạ tổng</h3>
          <p class="text-[11px] text-slate-500">Chỉ hiện các khách chưa nằm trong sự kiện này</p>
        </div>
        <button type="button" onclick="EventsUI.closeModal('event-pick-guests-modal')" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center shrink-0 cursor-pointer" aria-label="Đóng">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>

      <div class="px-5 py-4 overflow-y-auto flex-1">

      <div class="flex flex-col sm:flex-row gap-2 mb-3 text-xs">
        <input type="text" value="${this._esc(this.state.pickSearch)}" oninput="EventsUI.setPickSearch(this.value)" placeholder="Tìm tên, SĐT, công ty..."
          class="flex-1 min-h-[44px] sm:min-h-[38px] rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm sm:text-xs text-slate-800">
        ${existingGroups.length ? `
          <select onchange="EventsUI.setPickGroup(this.value)" class="min-h-[44px] sm:min-h-[38px] rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm sm:text-xs text-slate-800">
            <option value="ALL">Tất cả nhóm</option>
            ${existingGroups.map(item => `<option value="${this._esc(item.group)}" ${this.state.pickGroupFilter === item.group ? 'selected' : ''}>${this._esc(item.group)} (${item.count})</option>`).join('')}
          </select>` : ''}
        ${available.length ? `
          <button type="button" onclick="EventsUI.toggleSelectAllFilteredPick()" class="min-h-[44px] sm:min-h-[38px] px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 font-medium text-slate-700 cursor-pointer whitespace-nowrap">
            Chọn tất cả (${available.length})
          </button>` : ''}
      </div>

      <div class="max-h-72 overflow-y-auto divide-y divide-slate-100 border border-slate-100 rounded-xl px-3">
        ${available.length ? available.map(g => {
          const checked = this.state.pickSelectedIds.has(g.guest_id);
          const grp = EventsData.getGuestGroupLabel(g);
          return `
            <label class="min-h-[52px] py-2.5 flex items-center justify-between gap-3 cursor-pointer text-xs">
              <div class="flex items-center gap-3 min-w-0">
                <input type="checkbox" ${checked ? 'checked' : ''} onchange="EventsUI.togglePickGuest('${this._esc(g.guest_id)}')" class="w-5 h-5 sm:w-4 sm:h-4 rounded border-slate-300 text-slate-900">
                <div class="min-w-0">
                  <div class="font-semibold text-slate-900 truncate">${this._esc(EventsData.getGuestDisplayName(g))}</div>
                  <div class="text-[11px] text-slate-500 truncate">${this._esc([g.company, g.phone].filter(Boolean).join(' • ') || '—')}</div>
                </div>
              </div>
              ${grp ? `<span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-medium shrink-0">${this._esc(grp)}</span>` : ''}
            </label>`;
        }).join('') : `<div class="py-10 text-center text-xs text-slate-400">Không còn khách khả dụng trong danh bạ.</div>`}
      </div>

      <div class="pt-3 mt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-slate-500">Đã chọn: <b class="text-slate-900">${this.state.pickSelectedIds.size}</b> khách</span>
          <button type="button" onclick="EventsUI.closeModal('event-pick-guests-modal'); EventsUI.openGuestFormModal(null, '${this._esc(eventId)}')"
            class="h-8 px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium cursor-pointer">
            + Tạo khách mới
          </button>
          <button type="button" onclick="EventsUI.closeModal('event-pick-guests-modal'); EventsUI.openGuestImportModal('${this._esc(eventId)}')"
            class="h-8 px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium cursor-pointer">
            Nhập Excel vào sự kiện
          </button>
        </div>
        <div class="grid grid-cols-2 sm:flex items-center gap-2">
          <button type="button" onclick="EventsUI.closeModal('event-pick-guests-modal')" class="h-10 sm:h-9 px-4 rounded-xl bg-slate-100 text-slate-700 text-xs font-medium cursor-pointer">Đóng</button>
          <button type="button" onclick="EventsUI.confirmPickGuests()" ${this.state.pickSelectedIds.size === 0 ? 'disabled' : ''} class="h-10 sm:h-9 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white text-xs font-medium cursor-pointer">
            Thêm vào sự kiện
          </button>
        </div>
      </div>
      </div>`;
  },

  setPickSearch(v) { this.state.pickSearch = v; this._renderPickGuestsBody(); },
  setPickGroup(v) { this.state.pickGroupFilter = v; this._renderPickGuestsBody(); },

  togglePickGuest(guestId) {
    if (this.state.pickSelectedIds.has(guestId)) this.state.pickSelectedIds.delete(guestId);
    else this.state.pickSelectedIds.add(guestId);
    this._renderPickGuestsBody();
  },

  toggleSelectAllFilteredPick() {
    const alreadyIds = new Set(EventsData.eventGuests.filter(eg => eg.event_id === this.state.pickEventId).map(eg => eg.guest_id));
    const qNorm = this._normSearch(this.state.pickSearch);
    const available = EventsData.guests.filter(g => {
      if (alreadyIds.has(g.guest_id)) return false;
      const grp = EventsData.getGuestGroupLabel(g);
      if (this.state.pickGroupFilter !== 'ALL' && grp !== this.state.pickGroupFilter) return false;
      if (!qNorm) return true;
      return this._normSearch(`${g.full_name} ${g.phone} ${g.company} ${grp}`).includes(qNorm);
    });
    available.forEach(g => this.state.pickSelectedIds.add(g.guest_id));
    this._renderPickGuestsBody();
  },

  async confirmPickGuests() {
    const ids = Array.from(this.state.pickSelectedIds);
    if (!ids.length || !this.state.pickEventId) return;
    const res = await EventsData.addGuestsToEvent(this.state.pickEventId, ids);
    this.closeModal('event-pick-guests-modal');
    this.render();
    if (window.Toast) Toast.show(`Đã thêm ${res.addedCount} khách vào sự kiện!`, 'success');
  },

  // ---------------------------------------------------------------------------
  // MODAL: NHẬP EXCEL / CSV VỚI MAPPING CỘT TÙY CHỈNH
  // ---------------------------------------------------------------------------
  openGuestImportModal(attachEventId = null) {
    if (!this._isEventAdmin()) return;
    this.state.importAttachEventId = attachEventId;
    this.state.importRawText = '';
    this.state.importParsed = { headers: [], rows: [], mappings: [], hasHeaderRow: false };
    this._renderGuestImportBody();
    const modal = document.getElementById('guest-import-modal');
    if (modal && window.App) App.openModalEl(modal);
  },

  _renderGuestImportBody() {
    const box = document.getElementById('guest-import-modal-body');
    if (!box) return;
    const ev = this.state.importAttachEventId ? EventsData.events.find(e => e.event_id === this.state.importAttachEventId) : null;

    box.innerHTML = `
      <div class="px-5 pt-5 pb-3 border-b border-slate-100 flex items-center justify-between shrink-0">
        <div>
          <h3 class="text-sm font-bold text-slate-900">Nhập danh sách khách từ Excel / CSV</h3>
          <p class="text-[11px] text-slate-500">Hỗ trợ cấu trúc cột bất kỳ — tự nhận diện dòng tiêu đề để bạn chọn ghép hoặc giữ làm cột riêng</p>
        </div>
        <button type="button" onclick="EventsUI.closeModal('guest-import-modal')" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center shrink-0 cursor-pointer" aria-label="Đóng">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>

      <div class="px-5 py-4 overflow-y-auto flex-1 space-y-3 text-xs">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <label class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-medium cursor-pointer">
            <span>Chọn file .CSV / .TXT</span>
            <input type="file" accept=".csv,.txt,.tsv" class="hidden" onchange="EventsUI.handleImportFile(this.files[0])">
          </label>
          <span class="text-[11px] text-slate-400">Hoặc copy cả vùng bảng (kể cả dòng tiêu đề) trên Excel → Dán vào ô dưới</span>
        </div>

        <textarea id="guest-import-textarea" rows="4" oninput="EventsUI.previewImportText(this.value)"
          placeholder="Dán dữ liệu từ Excel / Google Sheets (có thể có bất kỳ cột nào như Họ tên, SĐT, Công ty, Người phụ trách, Khu vực...)"
          class="w-full rounded-xl border border-slate-200 bg-slate-50/80 focus:bg-white p-2.5 font-mono text-[11px] text-slate-800">${this._esc(this.state.importRawText)}</textarea>

        <div id="guest-import-preview-area">
          ${this._renderImportMappingPreviewHtml()}
        </div>

        ${ev ? `
          <label class="flex items-center gap-2 text-xs text-slate-700">
            <input id="guest-import-attach-chk" type="checkbox" checked class="w-4 h-4 rounded border-slate-300">
            <span>Tự động gắn khách vào sự kiện: <b>${this._esc(ev.title)}</b></span>
          </label>` : ''}

        <div class="pt-3 border-t border-slate-100 flex justify-end gap-2">
          <button type="button" onclick="EventsUI.closeModal('guest-import-modal')" class="h-10 sm:h-9 px-4 rounded-xl bg-slate-100 text-slate-700 text-xs font-medium cursor-pointer">Hủy</button>
          <button type="button" id="btn-confirm-import-guests" onclick="EventsUI.confirmBulkImport()" ${this.state.importParsed.rows.length ? '' : 'disabled'}
            class="h-10 sm:h-9 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white text-xs font-medium cursor-pointer">
            Nhập ${this.state.importParsed.rows.length} dòng
          </button>
        </div>
      </div>`;
  },

  _renderImportMappingPreviewHtml() {
    const { rows, mappings } = this.state.importParsed;
    if (!rows.length || !mappings.length) {
      return `<div class="text-[11px] text-slate-400">Dán dữ liệu hoặc tải file lên để chọn cấu hình cột.</div>`;
    }

    const targetOptions = [
      { value: 'salutation', label: 'Danh xưng (Ông/Bà/Mr./Ms.)' },
      { value: 'full_name', label: 'Họ tên *' },
      { value: 'phone', label: 'Số điện thoại' },
      { value: 'company', label: 'Đơn vị / Công ty' },
      { value: 'job_title', label: 'Chức vụ' },
      { value: 'tier', label: 'Nhóm khách' },
      { value: 'email', label: 'Email' },
      { value: 'custom', label: '+ Cột riêng tùy chỉnh' },
      { value: 'skip', label: '— Bỏ qua cột này —' }
    ];

    return `
      <div class="border border-slate-200/80 rounded-xl overflow-hidden">
        <div class="bg-slate-50 px-3 py-2 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70">
          <span class="text-[11px] font-semibold text-slate-700">Cấu hình cột (${mappings.length} cột • ${rows.length} dòng dữ liệu)</span>
          <span class="text-[11px] text-slate-400">Những cột ngoài danh sách chuẩn mặc định giữ làm Cột riêng</span>
        </div>

        <div class="overflow-x-auto max-h-60">
          <table class="w-full text-left border-collapse text-[11px]">
            <thead class="bg-slate-50/70 border-b border-slate-200/70">
              <tr>
                ${mappings.map((m, i) => `
                  <th class="p-2 align-top min-w-[140px]">
                    <div class="font-semibold text-slate-800 truncate mb-1" title="${this._esc(m.sourceHeader)}">${this._esc(m.sourceHeader)}</div>
                    <select onchange="EventsUI.updateImportColumnMapping(${i}, this.value)"
                      class="w-full rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-700">
                      ${targetOptions.map(opt => `<option value="${opt.value}" ${m.target === opt.value ? 'selected' : ''}>${opt.label}</option>`).join('')}
                    </select>
                    ${m.target === 'custom' ? `
                      <input type="text" value="${this._esc(m.customKey)}" oninput="EventsUI.updateImportCustomKey(${i}, this.value)"
                        placeholder="Tên cột lưu..."
                        class="w-full mt-1 rounded border border-amber-300 bg-amber-50/50 px-2 py-0.5 text-[10px] text-slate-800">` : ''}
                  </th>`).join('')}
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${rows.slice(0, 4).map(cols => `
                <tr>
                  ${mappings.map(m => `<td class="px-2 py-1.5 text-slate-600 truncate max-w-[160px] ${m.target === 'skip' ? 'opacity-35 line-through' : ''}">${this._esc(cols[m.colIndex] || '—')}</td>`).join('')}
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`;
  },

  updateImportColumnMapping(colIdx, targetValue) {
    if (!this.state.importParsed.mappings[colIdx]) return;
    this.state.importParsed.mappings[colIdx].target = targetValue;
    const area = document.getElementById('guest-import-preview-area');
    if (area) area.innerHTML = this._renderImportMappingPreviewHtml();
  },

  updateImportCustomKey(colIdx, customKey) {
    if (!this.state.importParsed.mappings[colIdx]) return;
    this.state.importParsed.mappings[colIdx].customKey = customKey;
  },

  previewImportText(rawText) {
    this.state.importRawText = rawText;
    this.state.importParsed = EventsData.parseRawImportTable(rawText);
    const area = document.getElementById('guest-import-preview-area');
    if (area) area.innerHTML = this._renderImportMappingPreviewHtml();
    const btn = document.getElementById('btn-confirm-import-guests');
    if (btn) {
      btn.disabled = !this.state.importParsed.rows.length;
      btn.textContent = `Nhập ${this.state.importParsed.rows.length} dòng`;
    }
  },

  handleImportFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const content = String(ev.target?.result || '');
      const ta = document.getElementById('guest-import-textarea');
      if (ta) ta.value = content;
      this.previewImportText(content);
    };
    reader.readAsText(file, 'UTF-8');
  },

  async confirmBulkImport() {
    const { rows, mappings } = this.state.importParsed;
    if (!rows.length) return;
    const chk = document.getElementById('guest-import-attach-chk');
    const attachId = (chk && chk.checked) ? this.state.importAttachEventId : null;
    const res = await EventsData.bulkImportMappedGuests(rows, mappings, attachId);
    if (!res.success) {
      if (window.Toast) Toast.show(res.error || 'Nhập danh sách thất bại.', 'error');
      return;
    }
    this.closeModal('guest-import-modal');
    this.render();
    const parts = [`Đã thêm ${res.insertedCount} khách mới`];
    if (res.updatedCount) parts.push(`cập nhật ${res.updatedCount} khách cũ`);
    if (res.skippedDuplicates) parts.push(`trùng SĐT ${res.skippedDuplicates} khách`);
    if (res.attachedCount) parts.push(`gắn ${res.attachedCount} khách vào sự kiện`);
    if (window.Toast) Toast.show(parts.join(' • '), 'success');
  }
};

window.EventsUI = EventsUI;
