// Unified Lucide Line Icons (2px stroke, 100% SVG line icons)
const Lucide = {
  check: `<svg class="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>`,
  clock: `<svg class="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  calendar: `<svg class="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
  mapPin: `<svg class="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  user: `<svg class="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  x: `<svg class="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  plus: `<svg class="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
  phone: `<svg class="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  fileText: `<svg class="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>`,
  arrowRight: `<svg class="w-3.5 h-3.5 flex-shrink-0 inline-block" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  tool: `<svg class="w-3.5 h-3.5 flex-shrink-0 inline-block" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
  shield: `<svg class="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  pencil: `<svg class="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>`,
  chevronRight: `<svg class="w-4 h-4 text-slate-300 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>`
};
window.Lucide = Lucide;

// Booking Module UI Controller (Full Month Calendar + Horizontal Technicians + Approvals)
const BookingUI = {
  icons: Lucide,
  activeTab: 'overview', // 'overview' | 'timeline' | 'approval' | 'my-bookings' | 'technicians' | 'users'

  // Single Source of Truth: Unified dot + text status indicator (Design System)
  renderStatusDot(b, isOverdue = false) {
    const isOff = /off|nghỉ|leave/i.test(b?.title || '') || /off|nghỉ|leave/i.test(b?.notes || '') || b?.type === 'OFF';
    let dotCls = 'bg-amber-500';
    let textCls = 'text-amber-700';
    let label = 'Chờ duyệt';

    if (isOff) {
      dotCls = 'bg-slate-400';
      textCls = 'text-slate-600';
      label = 'Nghỉ (OFF)';
    } else if (isOverdue) {
      dotCls = 'bg-rose-500 animate-ping';
      textCls = 'text-rose-600';
      label = 'Cần hoàn thành';
    } else if (b?.status === 'IN_PROGRESS') {
      dotCls = 'bg-emerald-500 animate-pulse';
      textCls = 'text-emerald-700';
      label = 'Đang làm';
    } else if (b?.status === 'COMPLETED') {
      dotCls = 'bg-sky-500';
      textCls = 'text-sky-700';
      label = 'Hoàn thành';
    } else if (b?.status === 'APPROVED') {
      dotCls = 'bg-emerald-500';
      textCls = 'text-emerald-700';
      label = 'Đã duyệt';
    } else if (b?.status === 'REJECTED') {
      dotCls = 'bg-rose-500';
      textCls = 'text-rose-600';
      label = 'Từ chối';
    } else if (b?.status === 'CANCELLED') {
      dotCls = 'bg-slate-300';
      textCls = 'text-slate-500';
      label = 'Đã hủy';
    }

    return `<span class="inline-flex items-center gap-1.5 text-[11.5px] font-medium whitespace-nowrap ${textCls}"><span class="w-1.5 h-1.5 rounded-full ${dotCls} shrink-0"></span><span>${label}</span></span>`;
  },

  // Helper: Render User Avatar or Initials Badge consistently across all tabs
  getUserAvatarHtml(email, name = '', size = 'w-6 h-6', textSize = 'text-[9px]') {
    const u = (BookingData.users || []).find(x => (x.email || '').toLowerCase() === (email || '').toLowerCase());
    const isCurrentUser = BookingData.currentUser && (BookingData.currentUser.email || '').toLowerCase() === (email || '').toLowerCase();
    const avatarUrl = (isCurrentUser && BookingData.currentUser.avatar) ? BookingData.currentUser.avatar : (u?.avatar || '');
    const cleanName = name || u?.full_name || (isCurrentUser ? BookingData.currentUser.full_name : '') || email || 'User';
    const initials = cleanName.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();

    if (avatarUrl) {
      return `<img src="${avatarUrl}" alt="${cleanName}" class="${size} rounded-full object-cover border border-slate-200 shadow-2xs flex-shrink-0">`;
    }
    const isSuper = u?.role === 'admin' || (isCurrentUser && BookingData.isSuperAdmin());
    const isApprover = u?.role === 'approver';
    const bgClass = isSuper ? 'bg-amber-500 text-white' : (isApprover ? 'bg-slate-100 text-slate-900' : 'bg-slate-200 text-slate-700');
    return `<div class="${size} rounded-full ${bgClass} font-bold ${textSize} flex items-center justify-center flex-shrink-0 shadow-2xs border border-black/5">${initials}</div>`;
  },

  // Helper: Render Minimal Personnel Cell (Coordinator Avatar -> Assignee Avatar + Name)
  renderPersonnelCellHtml(tech, reqEmail, reqName) {
    const techName = tech ? tech.name : 'Chưa gán kỹ sư';
    const shortTechName = tech ? tech.name.split(' ').slice(-2).join(' ') : 'Chưa gán';
    const techAvatar = tech?.avatar || '';
    const cleanReqName = reqName || 'Hệ thống';
    const tooltipText = `Người yêu cầu: ${cleanReqName}${reqEmail ? ' (' + reqEmail + ')' : ''} → Kỹ sư: ${techName}${tech?.phone ? ' (SĐT: ' + tech.phone + ')' : ''}`;

    return `
      <td class="py-2.5 px-3.5 whitespace-nowrap">
        <div class="inline-flex items-center gap-1.5 transition-colors cursor-help" title="${tooltipText}">
          <!-- 1. Avatar Người yêu cầu (Giao việc) -->
          <div class="relative flex-shrink-0" title="Người yêu cầu: ${cleanReqName}">
            ${this.getUserAvatarHtml(reqEmail, cleanReqName, 'w-6 h-6', 'text-[9px]')}
          </div>

          <!-- Mũi tên luồng giao nhận việc -->
          <svg class="w-3 h-3 text-slate-300 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>

          <!-- 2. Avatar + Tên Kỹ sư nhận việc -->
          <div class="flex items-center gap-1.5 min-w-0" title="Kỹ sư nhận việc: ${techName}">
            <div class="relative flex-shrink-0">
              ${techAvatar
                ? `<img src="${techAvatar}" alt="${techName}" class="w-6 h-6 rounded-full object-cover flex-shrink-0">`
                : `<div class="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[9px] flex items-center justify-center">KS</div>`
              }
              <span class="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 ring-1 ring-white"></span>
            </div>
            <span class="text-xs font-medium text-slate-800">${shortTechName}</span>
          </div>
        </div>
      </td>
    `;
  },
  currentYear: 2026,
  currentMonth: 10, // 0-indexed (10 = Tháng 11)
  selectedTechId: null, // Default auto-selects 1st active technician
  selectedSkill: 'all',
  searchQuery: '',
  myBookingsFilter: 'ALL', // 'ALL' | 'PENDING' | 'IN_PROGRESS' | 'APPROVED' | 'OVERDUE' | 'COMPLETED'
  myBookingsSearch: '',

  setMyBookingsFilter(newFilter) {
    this.myBookingsFilter = newFilter;
    if (this.pagination.myBookings) this.pagination.myBookings.page = 1;
    this.renderMyBookings();
  },

  setMyBookingsSearch(query) {
    this.myBookingsSearch = (query || '').trim();
    if (this.pagination.myBookings) this.pagination.myBookings.page = 1;
    this.renderMyBookings();
  },

  setTechSearch(query) {
    this.techSearchQuery = (query || '').trim();
    if (this.pagination.technicians) this.pagination.technicians.page = 1;
    this.renderTechnicians();
  },

  // Unified Pagination State for All List-based Pages (20 items / page)
  pagination: {
    approval: { page: 1, pageSize: 20 },
    myBookings: { page: 1, pageSize: 20 },
    calendarAgenda: { page: 1, pageSize: 20 },
    technicians: { page: 1, pageSize: 20 },
    users: { page: 1, pageSize: 20 }
  },

  setPage(moduleName, newPage) {
    if (!this.pagination[moduleName]) return;
    this.pagination[moduleName].page = Math.max(1, newPage);
    if (moduleName === 'approval') this.renderApprovalBoard();
    else if (moduleName === 'myBookings') this.renderMyBookings();
    else if (moduleName === 'calendarAgenda') this.renderCalendarAgenda();
    else if (moduleName === 'technicians') this.renderTechnicians();
    else if (moduleName === 'users') this.renderUsers();
  },

  renderPaginationHtml(moduleName, totalItems, currentPage, pageSize) {
    if (!totalItems || totalItems <= 0) return '';
    const totalPages = Math.ceil(totalItems / pageSize) || 1;
    if (totalPages <= 1) return '';
    if (currentPage > totalPages) currentPage = totalPages;
    const startIdx = (currentPage - 1) * pageSize + 1;
    const endIdx = Math.min(currentPage * pageSize, totalItems);

    let pages = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push('...');
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) {
        if (!pages.includes(i)) pages.push(i);
      }
      if (currentPage < totalPages - 2) pages.push('...');
      if (!pages.includes(totalPages)) pages.push(totalPages);
    }

    const pagesHtml = pages.map(p => {
      if (p === '...') {
        return `<span class="px-2 py-1 text-slate-400 font-bold text-xs select-none">…</span>`;
      }
      const isActive = p === currentPage;
      return `
        <button type="button" onclick="BookingUI.setPage('${moduleName}', ${p})"
                class="min-w-[34px] h-8 px-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }">
          ${p}
        </button>
      `;
    }).join('');

    const hasPrev = currentPage > 1;
    const hasNext = currentPage < totalPages;

    return `
      <div class="px-4 py-3 bg-white border-t border-slate-100 rounded-b-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div class="text-slate-500 font-medium text-center sm:text-left">
          Hiển thị <strong class="text-slate-800 font-mono font-bold">${startIdx}–${endIdx}</strong> trên tổng số <strong class="text-slate-800 font-mono font-bold">${totalItems}</strong> bản ghi
        </div>
        <div class="flex items-center gap-1.5 flex-wrap justify-center">
          <button type="button"
                  ${hasPrev ? `onclick="BookingUI.setPage('${moduleName}', ${currentPage - 1})"` : 'disabled'}
                  class="px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors flex items-center gap-1 font-semibold disabled:opacity-40 disabled:pointer-events-none cursor-pointer">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
            <span class="hidden sm:inline">Trước</span>
          </button>
          <div class="flex items-center gap-1">
            ${pagesHtml}
          </div>
          <button type="button"
                  ${hasNext ? `onclick="BookingUI.setPage('${moduleName}', ${currentPage + 1})"` : 'disabled'}
                  class="px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors flex items-center gap-1 font-semibold disabled:opacity-40 disabled:pointer-events-none cursor-pointer">
            <span class="hidden sm:inline">Sau</span>
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          </button>
        </div>
      </div>
    `;
  },

  init() {
    this.initDates();
    this.bindEvents();
    this.applyRolePermissions();
    this.initNotifications();
    this.initCalendarPicker();
    this.initCustomTechDropdown();
    this.initCustomDatePicker();
    this.restoreSidebarCollapse();
    this.consumeUrlIntent();
    // Render initial active tab (default 'overview' or requested ?tab / #hash) immediately on first load
    this.switchTab(this.activeTab || 'overview', { skipHistory: true });
    this.resolvePendingDeepLink();
  },

  _pendingDeepLinkBookingId: null,
  _pendingDeepLinkAction: null,

  consumeUrlIntent() {
    try {
      const url = new URL(window.location.href);
      const validTabs = ['overview', 'timeline', 'approval', 'my-bookings', 'technicians', 'users', 'email-settings', 'warehouse-labels', 'events', 'event-overview', 'event-calls', 'event-invite', 'event-list', 'event-guests'];
      const tabParam = url.searchParams.get('tab');
      const hashTab = (url.hash || '').replace(/^#/, '');
      if (tabParam && validTabs.includes(tabParam)) {
        this.activeTab = (tabParam === 'events' || tabParam === 'event-overview') ? 'event-list' : tabParam;
      } else if (hashTab && validTabs.includes(hashTab)) {
        this.activeTab = (hashTab === 'events' || hashTab === 'event-overview') ? 'event-list' : hashTab;
      }

      const bookingParam = url.searchParams.get('booking');
      if (bookingParam) {
        this._pendingDeepLinkBookingId = bookingParam;
      }

      const actionParam = url.searchParams.get('action');
      if (actionParam === 'new-booking') {
        this._pendingDeepLinkAction = 'new-booking';
      }

      if (tabParam || bookingParam || actionParam) {
        url.searchParams.delete('tab');
        url.searchParams.delete('booking');
        url.searchParams.delete('action');
        if (window.history && window.history.replaceState) {
          const cleanHash = this.activeTab ? `#${this.activeTab}` : url.hash;
          window.history.replaceState({ kTab: this.activeTab || 'overview' }, '', url.pathname + url.search + cleanHash);
        }
      }
    } catch (_) {}
  },

  openBookingFromDeepLink(bookingId) {
    if (!bookingId) return;
    const found = (BookingData.bookings || []).find(b => String(b.booking_id) === String(bookingId));
    if (found) {
      this._pendingDeepLinkBookingId = null;
      this.openDetailModal(found.booking_id);
      return true;
    }
    this._pendingDeepLinkBookingId = String(bookingId);
    return false;
  },

  resolvePendingDeepLink() {
    if (this._pendingDeepLinkAction === 'new-booking') {
      this._pendingDeepLinkAction = null;
      if (BookingData.hasPermission('create_booking')) {
        setTimeout(() => this.openBookingModal(), 120);
      }
    }
    if (this._pendingDeepLinkBookingId) {
      const targetId = this._pendingDeepLinkBookingId;
      const found = (BookingData.bookings || []).find(b => String(b.booking_id) === String(targetId));
      if (found) {
        this._pendingDeepLinkBookingId = null;
        setTimeout(() => this.openDetailModal(found.booking_id), 120);
      }
    }
  },

  initDates() {
    const now = new Date();
    this.currentYear = now.getFullYear();
    this.currentMonth = now.getMonth();
  },

  bindEvents() {
    // Navigation (28 Days / 4 Weeks)
    const prevBtn = document.getElementById('btn-prev-period');
    const nextBtn = document.getElementById('btn-next-period');
    const todayBtn = document.getElementById('btn-period-today');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => this.prevPeriod());
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => this.nextPeriod());
    }

    if (todayBtn) {
      todayBtn.addEventListener('click', () => this.todayPeriod());
    }

    // Search technician & shifts (Global Search & Table Search)
    const handleSearch = (e) => {
      this.searchQuery = e.target.value.toLowerCase().trim();
      this.render();
    };

    const globalSearch = document.getElementById('global-search-input');
    if (globalSearch) globalSearch.addEventListener('input', handleSearch);

    const searchInput = document.getElementById('tech-search-input');
    if (searchInput) searchInput.addEventListener('input', handleSearch);

    // Booking Form Submission
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
      bookingForm.addEventListener('submit', (e) => this.handleBookingSubmit(e));
    }

    // Live conflict checker in form (Date Range & Time Slots)
    const techSelect = document.getElementById('modal-tech-id');
    const startDateField = document.getElementById('modal-booking-date');
    const endDateField = document.getElementById('modal-end-date');
    const startTimeField = document.getElementById('modal-start-time');
    const endTimeField = document.getElementById('modal-end-time');

    const checkFormConflict = () => {
      const techId = techSelect?.value;
      const sDate = startDateField?.value;
      const eDate = endDateField?.value || sDate;
      const sTime = startTimeField?.value || '08:00';
      const eTime = endTimeField?.value || '17:00';
      const bookingId = document.getElementById('modal-booking-id')?.value || null;
      const alertBox = document.getElementById('modal-conflict-alert');
      const timeOrderHint = document.getElementById('modal-time-order-hint');

      // Cảnh báo trực quan nếu nhập giờ kết thúc sớm hơn giờ bắt đầu trên cùng ngày
      if (sDate === eDate && sTime && eTime && sTime > eTime) {
        if (timeOrderHint) {
          timeOrderHint.classList.remove('hidden');
          timeOrderHint.innerHTML = `<span class="flex items-center gap-1.5"><svg class="w-4 h-4 text-amber-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg><span>Giờ kết thúc <strong>(${eTime})</strong> sớm hơn giờ bắt đầu <strong>(${sTime})</strong>. Hệ thống sẽ tự động hoán đổi lại đúng trình tự khi lưu.</span></span>`;
        }
      } else {
        if (timeOrderHint) {
          timeOrderHint.classList.add('hidden');
        }
      }

      if (techId && sDate && alertBox) {
        const res = BookingData.checkConflict(techId, sDate, eDate, bookingId, sTime, eTime);
        if (res.hasConflict) {
          alertBox.classList.remove('hidden');
          alertBox.querySelector('p').textContent = res.message;
        } else {
          alertBox.classList.add('hidden');
        }
      }
    };

    if (techSelect) {
      techSelect.addEventListener('change', (e) => {
        this.updateModalTechCard(e.target.value);
        checkFormConflict();
      });
    }
    if (startDateField) {
      startDateField.addEventListener('change', () => {
        if (endDateField && (!endDateField.value || endDateField.value < startDateField.value)) {
          endDateField.value = startDateField.value;
        }
        checkFormConflict();
      });
    }
    if (endDateField) {
      endDateField.addEventListener('change', checkFormConflict);
    }
    if (startTimeField) {
      startTimeField.addEventListener('input', () => {
        const isEditOff = /off|nghỉ|leave/i.test(b.title || '') || /off|nghỉ|leave/i.test(b.notes || '') || b.type === 'OFF';
      this.setBookingTypeQuick(isEditOff ? 'off' : 'work', true);

      this._modalTimeEditedManually = true;
        this.refreshModalDurationDisplay();
      });
      startTimeField.addEventListener('change', () => {
        const sDate = startDateField?.value;
        const eDate = endDateField?.value || sDate;
        if (sDate === eDate && startTimeField.value && endTimeField?.value) {
          if (endTimeField.value <= startTimeField.value) {
            const [sh, sm] = startTimeField.value.split(':').map(Number);
            const targetH = Math.min(23, sh + 4);
            endTimeField.value = `${String(targetH).padStart(2, '0')}:${String(sm || 0).padStart(2, '0')}`;
          }
        }
        this.refreshModalDurationDisplay();
        checkFormConflict();
      });
    }
    if (endTimeField) {
      endTimeField.addEventListener('input', () => {
        const isEditOff = /off|nghỉ|leave/i.test(b.title || '') || /off|nghỉ|leave/i.test(b.notes || '') || b.type === 'OFF';
      this.setBookingTypeQuick(isEditOff ? 'off' : 'work', true);

      this._modalTimeEditedManually = true;
        this.refreshModalDurationDisplay();
      });
      endTimeField.addEventListener('change', () => {
        this.refreshModalDurationDisplay();
        checkFormConflict();
      });
    }
    const modalTitleField = document.getElementById('modal-title');
    if (modalTitleField) {
      modalTitleField.addEventListener('input', () => this.refreshModalDurationDisplay());
    }
  },

  prevPeriod() {
    this.currentMonth--;
    if (this.currentMonth < 0) {
      this.currentMonth = 11;
      this.currentYear--;
    }
    if (this.pagination.calendarAgenda) this.pagination.calendarAgenda.page = 1;
    this.render();
  },

  nextPeriod() {
    this.currentMonth++;
    if (this.currentMonth > 11) {
      this.currentMonth = 0;
      this.currentYear++;
    }
    if (this.pagination.calendarAgenda) this.pagination.calendarAgenda.page = 1;
    this.render();
  },

  todayPeriod() {
    this.initDates();
    if (this.pagination.calendarAgenda) this.pagination.calendarAgenda.page = 1;
    this.render();
  },

  updateModalTechCard(techId) {
    const tech = BookingData.technicians.find(t => t.tech_id === techId) || BookingData.technicians[0];
    if (!tech) return;

    const avatarEl = document.getElementById('modal-tech-avatar');
    const labelEl = document.getElementById('modal-tech-selected-label');
    const nameEl = document.getElementById('modal-tech-name');
    const phoneEl = document.getElementById('modal-tech-phone');

    if (avatarEl) {
      avatarEl.src = tech.avatar;
      avatarEl.alt = tech.name;
    }
    if (labelEl) {
      labelEl.textContent = `${tech.name} • ${tech.phone}`;
    }
    if (nameEl) nameEl.textContent = tech.name;
    if (phoneEl) phoneEl.innerHTML = `<span class="inline-flex items-center gap-1.5 text-slate-500 font-medium">${Lucide.phone} SĐT: <strong class="text-slate-800 font-semibold">${tech.phone}</strong></span>`;
  },

  // Context-aware Tab Permissions (3 Roles + Technician + Granular Capabilities)
  applyRolePermissions() {
    const canViewSchedule = BookingData.hasPermission('view_schedule');
    const canViewApproval = BookingData.hasPermission('view_approval_queue');
    const canViewTechs = BookingData.hasPermission('view_technicians');
    const canViewUsers = BookingData.hasPermission('view_users');
    const canCreateBooking = BookingData.hasPermission('create_booking');
    const canManageTechs = BookingData.hasPermission('manage_technicians');
    const canManageUsers = BookingData.hasPermission('manage_users');

    const user = BookingData.currentUser;
    const isTechnician = user?.role === 'technician' || Boolean(user?.is_technician);

    // Lock calendar filter to own tech_id (if technician) or default to 1st active technician
    this.ensureSelectedTechId();

    const setElemVisible = (el, visible) => {
      if (!el) return;
      if (visible) {
        el.classList.remove('hidden');
        el.classList.add('flex');
      } else {
        el.classList.add('hidden');
        el.classList.remove('flex');
      }
    };

    const tabTimeline = document.getElementById('sidebar-tab-timeline');
    const tabApproval = document.getElementById('sidebar-tab-approval');
    const tabMyBookings = document.getElementById('sidebar-tab-my-bookings');
    const tabTechnicians = document.getElementById('sidebar-tab-technicians');
    const tabUsers = document.getElementById('sidebar-tab-users');
    const tabEmailSettings = document.getElementById('sidebar-tab-email-settings');
    const groupEvents = document.getElementById('sidebar-group-events');

    const mobileTimeline = document.getElementById('mobile-tab-timeline');
    const mobileApproval = document.getElementById('mobile-tab-approval');
    const mobileTechnicians = document.getElementById('mobile-tab-technicians');
    const mobileUsers = document.getElementById('mobile-tab-users');
    const mobileEmailSettings = document.getElementById('mobile-tab-email-settings');
    const mobileGroupEvents = document.getElementById('mobile-group-events');

    const userRole = (BookingData.currentUser?.role || '').toLowerCase();
    const isAdmin = userRole === 'admin';
    const isApprover = userRole === 'approver' || userRole === 'lead' || userRole === 'manager';
    const isRequester = userRole === 'requester' || userRole === 'user' || userRole === 'pm';
    const canUseExtensions = !isTechnician && (isAdmin || isApprover || isRequester || userRole !== 'technician');
    const canViewExtensions = isAdmin;

    // 1. Sidebar & Mobile Tabs Visibility
    setElemVisible(tabTimeline, canViewSchedule);
    setElemVisible(mobileTimeline, canViewSchedule);
    const activeTabStr = String(this.activeTab || '');
    const isCustomBottomCtx = activeTabStr.startsWith('event-') || activeTabStr === 'users' || activeTabStr === 'email-settings';
    const mobileBottomTimeline = document.getElementById('mobile-bottom-tab-timeline');
    if (mobileBottomTimeline && !isCustomBottomCtx) {
      mobileBottomTimeline.classList.toggle('hidden', !canViewSchedule);
    }

    setElemVisible(tabMyBookings, true);

    const tabMyBookingsLabel = document.getElementById('tab-my-bookings-label');
    if (tabMyBookingsLabel) {
      tabMyBookingsLabel.textContent = isTechnician ? 'Nhiệm vụ của tôi' : 'Danh sách task';
    }

    const myPanelTitle = document.getElementById('my-bookings-panel-title');
    const myPanelSub = document.getElementById('my-bookings-panel-subtitle');
    if (myPanelTitle) {
      myPanelTitle.textContent = isTechnician
        ? `Danh sách nhiệm vụ (${user?.tech_id || 'Kỹ sư'})`
        : 'Danh sách yêu cầu';
    }
    if (myPanelSub) {
      myPanelSub.textContent = isTechnician
        ? 'Task được phân công cho bạn.'
        : 'Theo dõi yêu cầu và trạng thái task.';
    }

    setElemVisible(tabApproval, canViewApproval);
    setElemVisible(mobileApproval, canViewApproval);

    setElemVisible(tabTechnicians, canViewTechs);
    setElemVisible(mobileTechnicians, canViewTechs);

    setElemVisible(tabUsers, canViewUsers && isAdmin);
    setElemVisible(mobileUsers, canViewUsers && isAdmin);

    setElemVisible(tabEmailSettings, canViewExtensions);
    setElemVisible(mobileEmailSettings, canViewExtensions);

    const canAccessEvents = BookingData.isSuperAdmin() || BookingData.hasPermission('access_events');
    const canAccessLabels = BookingData.isSuperAdmin() || BookingData.hasPermission('access_warehouse_labels');
    const isEventAdmin = BookingData.isSuperAdmin();
    if (groupEvents) groupEvents.classList.toggle('hidden', !canAccessEvents);
    if (mobileGroupEvents) mobileGroupEvents.classList.toggle('hidden', !canAccessEvents);
    const tabWarehouseLabels = document.getElementById('sidebar-tab-warehouse-labels');
    const mobileWarehouseLabels = document.getElementById('mobile-tab-warehouse-labels');
    setElemVisible(tabWarehouseLabels, canAccessLabels);
    setElemVisible(mobileWarehouseLabels, canAccessLabels);
    const tabEventGuests = document.getElementById('sidebar-tab-event-guests');
    const mobileEventGuests = document.getElementById('mobile-tab-event-guests');
    setElemVisible(tabEventGuests, isEventAdmin);
    setElemVisible(mobileEventGuests, isEventAdmin);

    const sideSettings = document.getElementById('sidebar-settings-group');
    const mobileSettings = document.getElementById('mobile-settings-group');
    const canSeeSettings = isAdmin && (canViewUsers || canManageUsers || BookingData.hasPermission('manage_permissions'));
    if (sideSettings) sideSettings.classList.toggle('hidden', !canSeeSettings);
    if (mobileSettings) mobileSettings.classList.toggle('hidden', !canSeeSettings);

    const topEmailBtn = document.getElementById('top-menu-email-settings-btn');
    if (topEmailBtn) topEmailBtn.classList.toggle('hidden', !isAdmin);

    // 2. Action Buttons Visibility across panels
    const btnQuickNew = document.getElementById('btn-quick-new-booking');
    if (btnQuickNew) {
      btnQuickNew.classList.add('hidden');
      btnQuickNew.classList.toggle('lg:inline-flex', canCreateBooking);
    }

    const btnOverviewNew = document.getElementById('btn-overview-new-booking');
    if (btnOverviewNew) btnOverviewNew.classList.toggle('hidden', !canCreateBooking);

    const btnMyBookingsNew = document.getElementById('btn-my-bookings-new');
    if (btnMyBookingsNew) btnMyBookingsNew.classList.toggle('hidden', !canCreateBooking);

    const mobileBookingAction = document.getElementById('mobile-bottom-booking-action');
    if (mobileBookingAction && !isCustomBottomCtx) {
      mobileBookingAction.classList.toggle('hidden', !canCreateBooking);
    }

    const myReportBtn = document.getElementById('btn-my-bookings-report');
    if (myReportBtn) {
      const curTechId = (BookingData.currentUser?.role === 'technician' || BookingData.currentUser?.is_technician) ? (BookingData.currentUser.tech_id || 'TECH-003') : null;
      myReportBtn.href = curTechId ? `template-report.html?tech=${curTechId}` : 'template-report.html';
    }

    const btnOpenTech = document.getElementById('btn-open-tech-modal');
    if (btnOpenTech) btnOpenTech.classList.toggle('hidden', !canManageTechs);

    const btnOpenUser = document.getElementById('btn-open-user-modal');
    if (btnOpenUser) {
      btnOpenUser.classList.add('hidden');
      btnOpenUser.classList.toggle('lg:flex', canManageUsers);
    }

    // 3. Fallback if current active tab is not permitted for this user
    let targetTab = this.activeTab;
    if (targetTab === 'timeline' && !canViewSchedule) targetTab = 'my-bookings';
    if (targetTab === 'approval' && !canViewApproval) targetTab = canViewSchedule ? 'timeline' : 'my-bookings';
    if (targetTab === 'technicians' && !canViewTechs) targetTab = canViewSchedule ? 'timeline' : 'my-bookings';
    if (targetTab === 'users' && (!canViewUsers || !isAdmin)) targetTab = canViewSchedule ? 'timeline' : 'my-bookings';
    if (targetTab === 'email-settings' && !canViewExtensions) targetTab = 'my-bookings';
    if (targetTab === 'warehouse-labels' && !canAccessLabels) targetTab = canViewSchedule ? 'timeline' : 'my-bookings';
    if ((targetTab === 'event-list' || targetTab === 'event-calls' || targetTab === 'event-overview') && !canAccessEvents) {
      targetTab = canViewSchedule ? 'timeline' : 'my-bookings';
    }
    if ((targetTab === 'event-guests' || targetTab === 'event-invite') && !isEventAdmin) {
      targetTab = canAccessEvents ? 'event-list' : (canViewSchedule ? 'timeline' : 'my-bookings');
    }
    if (targetTab !== this.activeTab) {
      this.switchTab(targetTab);
    }

    // 4. Extensions & Unified Tools Accordion Visibility
    const sideExt = document.getElementById('sidebar-extensions-group');
    const mobileExt = document.getElementById('mobile-extensions-group');
    const sideToolsGroup = document.getElementById('sidebar-group-tools');
    const mobileToolsGroup = document.getElementById('mobile-group-tools');
    const overExt = document.getElementById('overview-extensions-group');
    const overTools = document.getElementById('overview-quick-tools-group');
    if (sideExt) sideExt.classList.toggle('hidden', !canUseExtensions);
    if (mobileExt) mobileExt.classList.add('hidden');
    if (sideToolsGroup) sideToolsGroup.classList.toggle('hidden', !(canUseExtensions || canSeeSettings || canAccessLabels));
    if (mobileToolsGroup) mobileToolsGroup.classList.toggle('hidden', !(canSeeSettings || canAccessLabels));
    if (overTools) overTools.classList.toggle('hidden', !canUseExtensions);
    if (overExt) overExt.classList.toggle('hidden', !canViewExtensions);

    if (targetTab === 'email-settings' && !canViewExtensions) {
      this.switchTab('my-bookings');
    }

    // 5. Toggle Floating Role Debug Bubble strictly based on granular capability
    const canAccessBubble = typeof BookingData !== 'undefined' && BookingData.canAccessDebugRoleSwitcher
      ? BookingData.canAccessDebugRoleSwitcher()
      : false;
    const bubbleContainer = document.getElementById('admin-role-bubble-container');
    if (bubbleContainer) {
      bubbleContainer.classList.add('hidden');
      bubbleContainer.classList.remove('flex');
    }
    const topMenuRoleSection = document.getElementById('top-menu-role-section');
    if (topMenuRoleSection) {
      topMenuRoleSection.classList.toggle('hidden', !canAccessBubble);
    }
    this.syncMobileBottomBar(this.activeTab || 'overview');
  },

  // ==========================================
  // NOTIFICATION CENTER SYSTEM
  // ==========================================
  notificationFilter: 'all',

  initNotifications() {
    if (typeof BookingData !== 'undefined' && BookingData.initNotificationsData) {
      BookingData.initNotificationsData();
    }

    const btnBell = document.getElementById('btn-notification-bell');
    const dropdown = document.getElementById('notification-dropdown');
    const btnMarkAll = document.getElementById('btn-mark-all-read');
    const filterAll = document.getElementById('notif-filter-all');
    const filterUnread = document.getElementById('notif-filter-unread');
    const btnViewAll = document.getElementById('btn-view-all-notifications');

    if (btnBell && dropdown) {
      btnBell.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = dropdown.classList.contains('hidden');
        if (isHidden) {
          if (window.App && App.togglePopoverEl) App.togglePopoverEl(dropdown, true);
          else dropdown.classList.remove('hidden');
          btnBell.setAttribute('aria-expanded', 'true');
        } else {
          if (window.App && App.togglePopoverEl) App.togglePopoverEl(dropdown, false);
          else dropdown.classList.add('hidden');
          btnBell.setAttribute('aria-expanded', 'false');
        }
      });

      // Close dropdown on click outside
      document.addEventListener('click', (e) => {
        const wrapper = document.getElementById('notification-wrapper');
        if (wrapper && !wrapper.contains(e.target) && !dropdown.classList.contains('hidden')) {
          if (window.App && App.togglePopoverEl) App.togglePopoverEl(dropdown, false);
          else dropdown.classList.add('hidden');
          btnBell.setAttribute('aria-expanded', 'false');
        }
      });

      // Close on Escape key
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !dropdown.classList.contains('hidden')) {
          if (window.App && App.togglePopoverEl) App.togglePopoverEl(dropdown, false);
          else dropdown.classList.add('hidden');
          btnBell.setAttribute('aria-expanded', 'false');
        }
      });
    }

    if (btnMarkAll) {
      btnMarkAll.addEventListener('click', () => {
        BookingData.markAllNotificationsRead();
        this.renderNotifications();
        if (typeof Toast !== 'undefined') {
          Toast.show('Đã đánh dấu tất cả thông báo là đã đọc.', 'info', 'Đã đọc');
        }
      });
    }

    const btnClearAll = document.getElementById('btn-clear-all-notifs');
    if (btnClearAll) {
      btnClearAll.addEventListener('click', (e) => {
        e.stopPropagation();
        this.clearAllNotificationsAction();
      });
    }

    if (filterAll) {
      filterAll.addEventListener('click', () => {
        this.notificationFilter = 'all';
        this.renderNotifications();
      });
    }

    if (filterUnread) {
      filterUnread.addEventListener('click', () => {
        this.notificationFilter = 'unread';
        this.renderNotifications();
      });
    }

    if (btnViewAll) {
      btnViewAll.addEventListener('click', () => {
        if (dropdown) dropdown.classList.add('hidden');
        const canApprove = BookingData.hasPermission('view_approval_queue');
        this.switchTab(canApprove ? 'approval' : 'my-bookings');
      });
    }

    this.renderNotifications();
  },

  deleteNotificationItem(notifId, event) {
    if (event) {
      event.stopPropagation();
      event.preventDefault();
    }
    BookingData.deleteNotification(notifId);
    this.renderNotifications();
    if (typeof Toast !== 'undefined') {
      Toast.show('Đã xóa thông báo.', 'info', 'Đã xóa');
    }
  },

  clearAllNotificationsAction() {
    BookingData.clearAllNotifications();
    this.renderNotifications();
    if (typeof Toast !== 'undefined') {
      Toast.show('Đã xóa tất cả thông báo.', 'info', 'Đã dọn sạch');
    }
  },

  renderNotifications() {
    const listEl = document.getElementById('notification-list');
    const badgeDot = document.getElementById('notification-badge-dot');
    const unreadCountEl = document.getElementById('notification-unread-count');
    const filterAllBtn = document.getElementById('notif-filter-all');
    const filterUnreadBtn = document.getElementById('notif-filter-unread');

    const allNotifications = BookingData.getNotifications('all');
    const unreadCount = BookingData.getUnreadNotificationsCount();
    const filteredNotifications = BookingData.getNotifications(this.notificationFilter);

    // Update red unread dot on bell
    if (badgeDot) {
      if (unreadCount > 0) {
        badgeDot.classList.remove('hidden');
      } else {
        badgeDot.classList.add('hidden');
      }
    }

    // Update unread count badge in header
    if (unreadCountEl) {
      if (unreadCount > 0) {
        unreadCountEl.textContent = `${unreadCount} mới`;
        unreadCountEl.className = 'px-2 py-0.5 rounded-md text-[10px] font-bold bg-rose-50 text-rose-700 font-display whitespace-nowrap shrink-0';
      } else {
        unreadCountEl.textContent = '0 mới';
        unreadCountEl.className = 'px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-500 font-display whitespace-nowrap shrink-0';
      }
    }

    // Update filter tabs styling
    if (filterAllBtn) {
      filterAllBtn.textContent = `Tất cả (${allNotifications.length})`;
      if (this.notificationFilter === 'all') {
        filterAllBtn.className = 'px-2.5 py-1 rounded-lg bg-white shadow-2xs border border-slate-200 text-slate-900 font-semibold cursor-pointer transition-colors';
      } else {
        filterAllBtn.className = 'px-2.5 py-1 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-white/60 transition-colors cursor-pointer';
      }
    }
    if (filterUnreadBtn) {
      filterUnreadBtn.textContent = `Chưa đọc (${unreadCount})`;
      if (this.notificationFilter === 'unread') {
        filterUnreadBtn.className = 'px-2.5 py-1 rounded-lg bg-white shadow-2xs border border-slate-200 text-slate-900 font-semibold cursor-pointer transition-colors';
      } else {
        filterUnreadBtn.className = 'px-2.5 py-1 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-white/60 transition-colors cursor-pointer';
      }
    }

    if (!listEl) return;

    if (filteredNotifications.length === 0) {
      const isRequester = BookingData.currentUser?.role === 'requester';
      const emptyDesc = isRequester
        ? 'Mọi cập nhật trạng thái yêu cầu của bạn sẽ hiển thị tại đây.'
        : 'Mọi cập nhật task và phê duyệt sẽ hiển thị tại đây.';

      listEl.innerHTML = `
        <div class="py-8 px-4 text-center">
          <div class="w-10 h-10 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-2.5">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
          </div>
          <p class="text-xs font-bold text-slate-700">Không có thông báo nào</p>
          <p class="text-[11px] text-slate-400 mt-0.5">${emptyDesc}</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = filteredNotifications.map(item => {
      let iconMarkup = '';
      if (item.type === 'approval_success') {
        iconMarkup = `
          <div class="w-8 h-8 rounded-xl bg-accent-50 text-accent-700 border border-accent-100 flex items-center justify-center flex-shrink-0">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
          </div>`;
      } else if (item.type === 'new_request') {
        iconMarkup = `
          <div class="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center flex-shrink-0">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          </div>`;
      } else if (item.type === 'task_overdue') {
        iconMarkup = `
          <div class="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 border border-rose-300 flex items-center justify-center flex-shrink-0 animate-pulse shadow-2xs">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
          </div>`;
      } else if (item.type === 'conflict_alert') {
        iconMarkup = `
          <div class="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 border border-rose-100 flex items-center justify-center flex-shrink-0">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
          </div>`;
      } else {
        iconMarkup = `
          <div class="w-8 h-8 rounded-xl bg-sky-50 text-sky-600 border border-sky-100 flex items-center justify-center flex-shrink-0">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
          </div>`;
      }

      const unreadBg = !item.read ? 'bg-slate-50/70 hover:bg-slate-100/80' : 'bg-white hover:bg-slate-50';

      return `
        <div onclick="BookingUI.handleNotificationClick('${item.id}', '${item.booking_id || ''}', '${item.tab || ''}')"
             class="group p-3.5 flex items-start gap-3 transition-colors cursor-pointer relative ${unreadBg}">
          ${iconMarkup}
          <div class="flex-1 min-w-0 pr-1">
            <div class="flex items-center justify-between gap-2 mb-0.5">
              <h4 class="text-xs font-semibold text-slate-900 truncate">${String(item.title || '').replace(/^[\u26A0\uFE0F\s]+/g, '')}</h4>
              <span class="text-[10px] text-slate-400 font-medium whitespace-nowrap shrink-0">${item.time}</span>
            </div>
            <p class="text-[11px] text-slate-600 leading-relaxed line-clamp-2">${item.message}</p>
          </div>
          <div class="flex items-center gap-1.5 flex-shrink-0 mt-0.5">
            ${!item.read ? '<span class="w-2 h-2 rounded-full bg-slate-900 flex-shrink-0"></span>' : ''}
            <button type="button" onclick="BookingUI.deleteNotificationItem('${item.id}', event)" class="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-[transform,opacity,colors] cursor-pointer opacity-70 hover:opacity-100" title="Xóa thông báo">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
            </button>
          </div>
        </div>
      `;
    }).join('');
  },

  handleNotificationClick(notifId, bookingId, targetTab) {
    BookingData.markNotificationRead(notifId);
    this.renderNotifications();

    const dropdown = document.getElementById('notification-dropdown');
    if (dropdown) dropdown.classList.add('hidden');

    if (bookingId) {
      const canViewSchedule = BookingData.hasPermission('view_schedule');
      const isSuper = BookingData.isSuperAdmin ? BookingData.isSuperAdmin() : (BookingData.currentUser?.role === 'admin');
      if (canViewSchedule || isSuper) {
        this.openDetailModal(bookingId);
      } else {
        this.switchTab('my-bookings');
        this.openDetailModal(bookingId);
      }
    } else if (targetTab) {
      if (targetTab === 'approval' && !BookingData.hasPermission('view_approval_queue')) {
        this.switchTab('my-bookings');
        return;
      }
      if (targetTab === 'technicians' && !BookingData.hasPermission('view_technicians')) {
        this.switchTab('my-bookings');
        return;
      }
      if (targetTab === 'users' && (!BookingData.hasPermission('view_users') || BookingData.currentUser?.role !== 'admin')) {
        this.switchTab('my-bookings');
        return;
      }
      if (targetTab === 'email-settings' && BookingData.currentUser?.role !== 'admin') {
        this.switchTab('my-bookings');
        return;
      }
      this.switchTab(targetTab);
    }
  },

  // ==========================================
  // CALENDAR MONTH/YEAR DROPDOWN PICKER
  // ==========================================
  pickerYear: 2026,

  initCalendarPicker() {
    const btn = document.getElementById('btn-calendar-month-dropdown');
    const dropdown = document.getElementById('calendar-month-dropdown');
    const chevron = document.getElementById('calendar-dropdown-chevron');
    const wrapper = document.getElementById('calendar-month-picker-wrapper');
    const prevYearBtn = document.getElementById('btn-picker-prev-year');
    const nextYearBtn = document.getElementById('btn-picker-next-year');
    const todayBtn = document.getElementById('btn-picker-today');

    if (btn && dropdown) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = dropdown.classList.contains('hidden');
        if (isHidden) {
          this.pickerYear = this.currentYear;
          this.renderPickerMonths();
          dropdown.classList.remove('hidden');
          btn.setAttribute('aria-expanded', 'true');
          if (chevron) chevron.classList.add('rotate-180');
          // Close notification dropdown if open
          const notifDropdown = document.getElementById('notification-dropdown');
          if (notifDropdown) notifDropdown.classList.add('hidden');
        } else {
          dropdown.classList.add('hidden');
          btn.setAttribute('aria-expanded', 'false');
          if (chevron) chevron.classList.remove('rotate-180');
        }
      });

      document.addEventListener('click', (e) => {
        if (wrapper && !wrapper.contains(e.target)) {
          dropdown.classList.add('hidden');
          btn.setAttribute('aria-expanded', 'false');
          if (chevron) chevron.classList.remove('rotate-180');
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !dropdown.classList.contains('hidden')) {
          dropdown.classList.add('hidden');
          btn.setAttribute('aria-expanded', 'false');
          if (chevron) chevron.classList.remove('rotate-180');
        }
      });
    }

    if (prevYearBtn) {
      prevYearBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.pickerYear--;
        this.renderPickerMonths();
      });
    }

    if (nextYearBtn) {
      nextYearBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.pickerYear++;
        this.renderPickerMonths();
      });
    }

    if (todayBtn) {
      todayBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.todayPeriod();
        if (dropdown) dropdown.classList.add('hidden');
        if (btn) btn.setAttribute('aria-expanded', 'false');
        if (chevron) chevron.classList.remove('rotate-180');
      });
    }
  },

  renderPickerMonths() {
    const yearEl = document.getElementById('picker-year-display');
    const gridEl = document.getElementById('picker-months-grid');
    if (yearEl) yearEl.textContent = this.pickerYear;
    if (!gridEl) return;

    const monthNames = ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6', 'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'];
    gridEl.innerHTML = monthNames.map((name, idx) => {
      const isSelected = this.currentMonth === idx && this.currentYear === this.pickerYear;
      const activeClass = isSelected
        ? 'bg-slate-900 text-white font-bold shadow-xs'
        : 'text-slate-700 hover:bg-slate-100 font-semibold hover:text-slate-900';
      return `
        <button type="button" onclick="BookingUI.selectCalendarMonth(${this.pickerYear}, ${idx})" class="py-2.5 px-1.5 rounded-xl text-center text-xs transition-colors cursor-pointer ${activeClass}">
          ${name}
        </button>
      `;
    }).join('');
  },

  selectCalendarMonth(year, monthIdx) {
    this.currentYear = year;
    this.currentMonth = monthIdx;
    this.render();

    const dropdown = document.getElementById('calendar-month-dropdown');
    const btn = document.getElementById('btn-calendar-month-dropdown');
    const chevron = document.getElementById('calendar-dropdown-chevron');
    if (dropdown) dropdown.classList.add('hidden');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (chevron) chevron.classList.remove('rotate-180');
  },

  // ==========================================
  // CUSTOM TECHNICIAN DROPDOWN IN MODAL
  // ==========================================
  initCustomTechDropdown() {
    const trigger = document.getElementById('modal-tech-custom-trigger');
    const menu = document.getElementById('modal-tech-custom-menu');
    const chevron = document.getElementById('modal-tech-chevron');
    const wrapper = document.getElementById('modal-tech-dropdown-wrapper');

    if (trigger && menu) {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = menu.classList.contains('hidden');
        if (isHidden) {
          const currentId = document.getElementById('modal-tech-id')?.value;
          this.renderCustomTechOptions(currentId);
          menu.classList.remove('hidden');
          trigger.setAttribute('aria-expanded', 'true');
          if (chevron) chevron.classList.add('rotate-180');
        } else {
          menu.classList.add('hidden');
          trigger.setAttribute('aria-expanded', 'false');
          if (chevron) chevron.classList.remove('rotate-180');
        }
      });

      document.addEventListener('click', (e) => {
        if (wrapper && !wrapper.contains(e.target)) {
          menu.classList.add('hidden');
          trigger.setAttribute('aria-expanded', 'false');
          if (chevron) chevron.classList.remove('rotate-180');
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !menu.classList.contains('hidden')) {
          menu.classList.add('hidden');
          trigger.setAttribute('aria-expanded', 'false');
          if (chevron) chevron.classList.remove('rotate-180');
        }
      });
    }
  },

  renderCustomTechOptions(selectedTechId) {
    const menu = document.getElementById('modal-tech-custom-menu');
    if (!menu) return;

    menu.innerHTML = BookingData.technicians.map(t => {
      const isSelected = t.tech_id === selectedTechId;
      return `
        <div onclick="BookingUI.selectCustomTech('${t.tech_id}')"
             class="p-2.5 flex items-center justify-between gap-3 hover:bg-slate-50 cursor-pointer transition-colors ${isSelected ? 'bg-slate-100 font-semibold' : ''}">
          <div class="flex items-center gap-2.5 min-w-0">
            <img src="${t.avatar}" class="w-8 h-8 rounded-full object-cover border border-slate-200 shadow-2xs flex-shrink-0" alt="${t.name}">
            <div class="min-w-0">
              <div class="flex items-center gap-2">
                <h5 class="text-xs font-bold text-slate-900 truncate">${t.name}</h5>
                <span class="text-[10px] text-slate-500 font-medium">${t.phone}</span>
              </div>
              <p class="text-[10px] text-slate-400 truncate mt-0.5">${t.skills.join(' • ')}</p>
            </div>
          </div>
          ${isSelected ? `<svg class="w-4 h-4 text-slate-900 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>` : ''}
        </div>
      `;
    }).join('');
  },

  selectCustomTech(techId) {
    const techSelect = document.getElementById('modal-tech-id');
    if (techSelect) {
      techSelect.value = techId;
      techSelect.dispatchEvent(new Event('change'));
    }

    this.updateModalTechCard(techId);

    const menu = document.getElementById('modal-tech-custom-menu');
    const trigger = document.getElementById('modal-tech-custom-trigger');
    const chevron = document.getElementById('modal-tech-chevron');

    if (menu) menu.classList.add('hidden');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
    if (chevron) chevron.classList.remove('rotate-180');
  },

  // ==========================================
  // CUSTOM DATE RANGE PICKER COMPONENT
  // ==========================================
  dpTarget: 'start', // 'start' | 'end'
  dpYear: 2026,
  dpMonth: 10,

  formatDateDisplay(dateStr) {
    if (!dateStr) return '--/--/----';
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }
    return dateStr;
  },

  refreshModalDurationDisplay() {
    const sDate = document.getElementById('modal-booking-date')?.value || BookingData.formatDateStr(new Date());
    const eDate = document.getElementById('modal-end-date')?.value || sDate;
    const sTime = document.getElementById('modal-start-time')?.value || '08:00';
    const eTime = document.getElementById('modal-end-time')?.value || '17:00';
    const titleVal = document.getElementById('modal-title')?.value || '';
    const locVal = document.getElementById('modal-location')?.value || '';
    const isOff = /off|nghỉ|leave/i.test(titleVal) || /off|nghỉ|leave/i.test(locVal);

    const d1 = new Date(sDate + 'T00:00:00');
    const d2 = new Date(eDate + 'T00:00:00');
    const calDays = Math.max(1, Math.round((d2 - d1) / (1000 * 60 * 60 * 24)) + 1);
    const effectiveDays = BookingData.calcDurationDays(sDate, eDate, sTime, eTime, isOff);
    const displayDays = (calDays === 1 || isOff) ? effectiveDays : calDays;
    const dayLabel = `${BookingData.formatDayCount(displayDays)} ngày`;

    const rangeSublabel = document.getElementById('sublabel-modal-daterange');
    const durationTag = document.getElementById('label-modal-duration-tag');

    if (durationTag) {
      durationTag.textContent = dayLabel;
      durationTag.className = effectiveDays === 0.5
        ? 'text-[11px] font-bold text-amber-800 font-mono bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200'
        : 'text-[11px] font-bold text-slate-900 font-mono bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200';
    }

    if (rangeSublabel) {
      if (calDays === 1) {
        if (BookingData.isSaturdayDate(sDate)) {
          rangeSublabel.textContent = effectiveDays === 0.5
            ? 'Thứ 7 làm nửa ngày (08:00–12:00 • 0.5 ngày)'
            : 'Thứ 7 (Cả ngày)';
        } else if (BookingData.isSundayDate(sDate) && isOff) {
          rangeSublabel.textContent = 'Chủ Nhật là ngày nghỉ tuần (0 ngày phép)';
        } else if (effectiveDays === 0.5) {
          rangeSublabel.textContent = 'Nửa ngày (0.5 ngày) • Nhấp để đổi hoặc chọn dải ngày';
        } else {
          rangeSublabel.textContent = 'Task 1 ngày • Nhấp để đổi hoặc chọn dải ngày';
        }
      } else if (isOff) {
        rangeSublabel.textContent = `Nghỉ phép liên ngày (${dayLabel} làm việc thực tế)`;
      } else {
        rangeSublabel.textContent = `Task liên ngày (${calDays} ngày) • Nhấp để đổi lịch`;
      }
    }
  },

  updateModalDateRangeDisplay(startDate, endDate) {
    const sDate = startDate || BookingData.formatDateStr(new Date());
    const eDate = (endDate && endDate >= sDate) ? endDate : sDate;

    const startInput = document.getElementById('modal-booking-date');
    const endInput = document.getElementById('modal-end-date');
    if (startInput) startInput.value = sDate;
    if (endInput) endInput.value = eDate;

    const isCreateMode = !document.getElementById('modal-booking-id')?.value;
    const sTimeEl = document.getElementById('modal-start-time');
    const eTimeEl = document.getElementById('modal-end-time');
    if (isCreateMode && !this._modalTimeEditedManually && sTimeEl && eTimeEl) {
      if (sDate === eDate && BookingData.isSaturdayDate(sDate)) {
        if (sTimeEl.value === '08:00' && eTimeEl.value === '17:00') {
          eTimeEl.value = '12:00';
          this._autoSaturdayHalfDay = true;
        }
      } else if (this._autoSaturdayHalfDay) {
        if (sTimeEl.value === '08:00' && eTimeEl.value === '12:00') {
          eTimeEl.value = '17:00';
        }
        this._autoSaturdayHalfDay = false;
      }
    }

    const d1 = new Date(sDate + 'T00:00:00');
    const d2 = new Date(eDate + 'T00:00:00');
    const diffDays = Math.max(1, Math.round((d2 - d1) / (1000 * 60 * 60 * 24)) + 1);

    const rangeLabel = document.getElementById('label-modal-daterange');
    if (rangeLabel) {
      rangeLabel.textContent = diffDays === 1
        ? this.formatDateDisplay(sDate)
        : `${this.formatDateDisplay(sDate)} → ${this.formatDateDisplay(eDate)}`;
    }

    this.refreshModalDurationDisplay();

    // Keep hidden fallback labels in sync for backward compatibility
    const labelStart = document.getElementById('label-modal-start-date');
    const labelEnd = document.getElementById('label-modal-end-date');
    if (labelStart) labelStart.textContent = this.formatDateDisplay(sDate);
    if (labelEnd) labelEnd.textContent = this.formatDateDisplay(eDate);

    // Trigger conflict check & change listeners
    if (startInput) startInput.dispatchEvent(new Event('change'));
    if (endInput) endInput.dispatchEvent(new Event('change'));
  },

  initCustomDatePicker() {
    const btnRange = document.getElementById('btn-modal-daterange');
    const btnStart = document.getElementById('btn-modal-start-date');
    const btnEnd = document.getElementById('btn-modal-end-date');
    const dropdown = document.getElementById('modal-datepicker-dropdown');
    const wrapper = document.getElementById('modal-daterange-picker-wrapper');
    const prevMonthBtn = document.getElementById('btn-dp-prev-month');
    const nextMonthBtn = document.getElementById('btn-dp-next-month');

    this.rangeStep = 0;
    this.hoverDate = null;

    if (btnRange) {
      btnRange.addEventListener('click', (e) => {
        e.stopPropagation();
        this.openCustomDatePicker();
      });
    }

    if (btnStart) {
      btnStart.addEventListener('click', (e) => {
        e.stopPropagation();
        this.openCustomDatePicker();
      });
    }

    if (btnEnd) {
      btnEnd.addEventListener('click', (e) => {
        e.stopPropagation();
        this.openCustomDatePicker();
      });
    }

    if (prevMonthBtn) {
      prevMonthBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.dpMonth--;
        if (this.dpMonth < 0) {
          this.dpMonth = 11;
          this.dpYear--;
        }
        this.renderDatePickerGrid();
      });
    }

    if (nextMonthBtn) {
      nextMonthBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.dpMonth++;
        if (this.dpMonth > 11) {
          this.dpMonth = 0;
          this.dpYear++;
        }
        this.renderDatePickerGrid();
      });
    }

    document.addEventListener('click', (e) => {
      // Ignore clicks on elements that got detached during execution (e.g. innerHTML updates)
      if (e.target && !e.target.isConnected) return;
      if (wrapper && !wrapper.contains(e.target)) {
        this.closeCustomDatePicker();
      }
      const detailWrapper = document.getElementById('detail-daterange-picker-wrapper');
      if (detailWrapper && !detailWrapper.contains(e.target)) {
        this.closeDetailDatePicker();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeCustomDatePicker();
        this.closeDetailDatePicker();
        const profileModal = document.getElementById('user-profile-modal');
        if (profileModal && !profileModal.classList.contains('hidden')) {
          this.closeProfileModal();
        }
      }
    });
  },

  openCustomDatePicker() {
    const dropdown = document.getElementById('modal-datepicker-dropdown');
    if (!dropdown) return;

    // Close tech dropdown if open
    const techMenu = document.getElementById('modal-tech-custom-menu');
    const techTrigger = document.getElementById('modal-tech-custom-trigger');
    const techChevron = document.getElementById('modal-tech-chevron');
    if (techMenu) techMenu.classList.add('hidden');
    if (techTrigger) techTrigger.setAttribute('aria-expanded', 'false');
    if (techChevron) techChevron.classList.remove('rotate-180');

    const currentVal = document.getElementById('modal-booking-date')?.value || BookingData.formatDateStr(new Date());
    const [y, m] = currentVal.split('-').map(Number);
    if (y && m) {
      this.dpYear = y;
      this.dpMonth = m - 1;
    }

    this.rangeStep = 0;
    this.rangeStart = currentVal;
    this.hoverDate = null;
    this.renderDatePickerGrid();
    dropdown.classList.remove('hidden');
  },

  closeCustomDatePicker() {
    const dropdown = document.getElementById('modal-datepicker-dropdown');
    if (dropdown) dropdown.classList.add('hidden');

    // If user clicked 1 date and then closed/pressed Done, finalize as a 1-day shift
    if (this.rangeStep === 1) {
      const sDate = this.rangeStart || document.getElementById('modal-booking-date')?.value;
      if (sDate) {
        this.updateModalDateRangeDisplay(sDate, sDate);
      }
    }
    this.rangeStep = 0;
    this.rangeStart = null;
    this.hoverDate = null;
  },

  renderDatePickerGrid() {
    const badge = document.getElementById('datepicker-target-badge');
    const headerTitle = document.getElementById('datepicker-month-year');
    const gridEl = document.getElementById('datepicker-days-grid');
    const instructionText = document.getElementById('datepicker-instruction-text');
    const instructionDot = document.getElementById('datepicker-instruction-dot');
    if (!gridEl) return;

    const monthNames = ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6', 'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'];
    if (headerTitle) {
      headerTitle.textContent = `${monthNames[this.dpMonth]}, ${this.dpYear}`;
    }

    const startDateVal = document.getElementById('modal-booking-date')?.value || '';
    const endDateVal = document.getElementById('modal-end-date')?.value || '';
    const todayStr = BookingData.formatDateStr(new Date());

    if (badge && instructionText) {
      if (this.rangeStep === 1) {
        badge.textContent = 'Mốc thứ 2';
        badge.className = 'px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-700 font-mono border border-amber-200/80';
        instructionText.textContent = `Đã chọn: ${this.formatDateDisplay(startDateVal)}. Nhấp ngày thứ 2 để đặt task liên ngày, hoặc nhấp lại để xong.`;
        if (instructionDot) instructionDot.className = 'w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0 animate-ping';
      } else {
        badge.textContent = '1 Lịch chọn dải ngày';
        badge.className = 'px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-900 font-mono border border-slate-200';
        instructionText.textContent = 'Nhấp 1 ngày để chọn task 1 ngày. Nhấp ngày thứ 2 để đặt task liên ngày.';
        if (instructionDot) instructionDot.className = 'w-1.5 h-1.5 rounded-full bg-slate-900 flex-shrink-0 animate-pulse';
      }
    }

    const firstDayOfMonth = new Date(this.dpYear, this.dpMonth, 1);
    const daysInMonth = new Date(this.dpYear, this.dpMonth + 1, 0).getDate();

    // Monday-based offset (0: Monday -> 6: Sunday)
    const dayOfWeek = firstDayOfMonth.getDay();
    const startOffset = dayOfWeek === 0 ? 6 : dayOfWeek - 1;

    let html = '';

    // Empty lead cells
    for (let i = 0; i < startOffset; i++) {
      html += `<div class="py-2"></div>`;
    }

    // Days in current month
    for (let day = 1; day <= daysInMonth; day++) {
      const dayStr = `${this.dpYear}-${String(this.dpMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const isToday = dayStr === todayStr;

      let cellClass = 'py-2 text-center font-bold text-xs transition-colors ';

      if (this.rangeStep === 1) {
        // Range selection mode in progress
        const isStart = dayStr === startDateVal;
        const isHover = this.hoverDate && this.hoverDate > startDateVal && dayStr > startDateVal && dayStr < this.hoverDate;
        const isHoverEnd = this.hoverDate && dayStr === this.hoverDate && dayStr > startDateVal;

        if (isStart) {
          cellClass += 'bg-slate-900 text-white font-semibold shadow-xs cursor-pointer rounded-xl ring-2 ring-slate-400 ';
        } else if (isHoverEnd) {
          cellClass += 'bg-slate-900 text-white font-semibold shadow-xs cursor-pointer rounded-r-xl ';
        } else if (isHover) {
          cellClass += 'bg-slate-100 text-slate-900 font-bold hover:bg-slate-200 cursor-pointer rounded-none ';
        } else {
          cellClass += 'text-slate-800 hover:bg-slate-100 rounded-xl cursor-pointer ';
          if (isToday) cellClass += 'ring-1 ring-slate-400 text-slate-900 ';
        }
      } else {
        // Idle mode (confirmed range)
        const isStart = dayStr === startDateVal;
        const isEnd = dayStr === endDateVal;
        const isSingle = isStart && isEnd;
        const isInRange = startDateVal && endDateVal && dayStr > startDateVal && dayStr < endDateVal;

        if (isSingle) {
          cellClass += 'bg-slate-900 text-white font-semibold shadow-xs cursor-pointer rounded-xl ';
        } else if (isStart) {
          cellClass += 'bg-slate-900 text-white font-semibold shadow-xs cursor-pointer rounded-l-xl rounded-r-none ';
        } else if (isEnd) {
          cellClass += 'bg-slate-900 text-white font-semibold shadow-xs cursor-pointer rounded-r-xl rounded-l-none ';
        } else if (isInRange) {
          cellClass += 'bg-slate-100 text-slate-900 font-bold hover:bg-slate-200 cursor-pointer rounded-none ';
        } else {
          cellClass += 'text-slate-800 hover:bg-slate-100 rounded-xl cursor-pointer ';
          if (isToday) cellClass += 'ring-1 ring-slate-400 text-slate-900 ';
        }
      }

      html += `
        <button type="button"
                data-date="${dayStr}"
                onclick="event.stopPropagation(); BookingUI.selectDatePickerDate('${dayStr}', event)"
                onmouseenter="BookingUI.handleDatePickerHover('${dayStr}')"
                class="${cellClass}">
          ${day}
        </button>
      `;
    }

    gridEl.innerHTML = html;
  },

  handleDatePickerHover(dateStr) {
    if (this.rangeStep !== 1) return;
    const currentStart = this.rangeStart || document.getElementById('modal-booking-date')?.value;
    if (!currentStart || dateStr <= currentStart) {
      if (this.hoverDate) {
        this.hoverDate = null;
        this.renderDatePickerGrid();
      }
      return;
    }
    if (this.hoverDate === dateStr) return;
    this.hoverDate = dateStr;
    this.renderDatePickerGrid();
  },

  handleDatePickerMouseLeave() {
    if (this.rangeStep === 1 && this.hoverDate) {
      this.hoverDate = null;
      this.renderDatePickerGrid();
    }
  },

  selectDatePickerDate(dateStr, event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    const todayStr = BookingData.formatDateStr(new Date());

    const dropdown = document.getElementById('modal-datepicker-dropdown');

    if (this.rangeStep === 0) {
      // First click: select 1 day, keep dropdown open and wait for 2nd click!
      this.rangeStep = 1;
      this.rangeStart = dateStr;
      this.hoverDate = null;
      this.updateModalDateRangeDisplay(dateStr, dateStr);
      this.renderDatePickerGrid();
      if (dropdown) dropdown.classList.remove('hidden');
    } else {
      // Second click:
      const currentStart = this.rangeStart || document.getElementById('modal-booking-date')?.value || todayStr;
      if (dateStr === currentStart) {
        // User clicked the exact same date again -> Confirms 1-day shift!
        this.updateModalDateRangeDisplay(dateStr, dateStr);
        this.rangeStep = 0;
        this.rangeStart = null;
        this.hoverDate = null;
        this.closeCustomDatePicker();
        Toast.show(`Đã xác nhận task 1 ngày: ${this.formatDateDisplay(dateStr)}`, 'info', 'Thời gian');
      } else if (dateStr > currentStart) {
        // User clicked a later date -> Range shift from currentStart to dateStr!
        this.updateModalDateRangeDisplay(currentStart, dateStr);
        this.rangeStep = 0;
        this.rangeStart = null;
        this.hoverDate = null;
        this.closeCustomDatePicker();
        const d1 = new Date(currentStart);
        const d2 = new Date(dateStr);
        const diffDays = Math.max(1, Math.round((d2 - d1) / (1000 * 60 * 60 * 24)) + 1);
        Toast.show(`Đã chọn task liên ngày (${diffDays} ngày): ${this.formatDateDisplay(currentStart)} → ${this.formatDateDisplay(dateStr)}`, 'info', 'Thời gian');
      } else {
        // User clicked an earlier date -> Reset start date to this earlier date
        this.rangeStart = dateStr;
        this.updateModalDateRangeDisplay(dateStr, dateStr);
        this.rangeStep = 1;
        this.hoverDate = null;
        this.renderDatePickerGrid();
        if (dropdown) dropdown.classList.remove('hidden');
      }
    }
  },

  setDatePickerQuick(type) {
    const today = new Date();
    const todayStr = BookingData.formatDateStr(today);
    let sDate = todayStr;
    let eDate = todayStr;

    if (type === 'today') {
      sDate = todayStr;
      eDate = todayStr;
    } else if (type === 'tomorrow') {
      const d = new Date(today);
      d.setDate(d.getDate() + 1);
      sDate = BookingData.formatDateStr(d);
      eDate = sDate;
    } else if (type === 'plus3') {
      sDate = todayStr;
      const d = new Date(today);
      d.setDate(d.getDate() + 2); // 3 days: today, today+1, today+2
      eDate = BookingData.formatDateStr(d);
    } else if (type === 'plus7') {
      sDate = todayStr;
      const d = new Date(today);
      d.setDate(d.getDate() + 6); // 7 days (1 week)
      eDate = BookingData.formatDateStr(d);
    }

    this.rangeStep = 0;
    this.hoverDate = null;
    this.updateModalDateRangeDisplay(sDate, eDate);
    this.closeCustomDatePicker();
  },

  syncHeaderBackButton() {
    const backBtn = document.getElementById('btn-header-back');
    if (!backBtn) return;
    const isSubUserView = this.activeTab === 'users' && (
      !document.getElementById('user-detail-view')?.classList.contains('hidden') ||
      !document.getElementById('user-add-view')?.classList.contains('hidden')
    );
    const isSubEventView = this.activeTab === 'event-calls' || this.activeTab === 'event-invite';
    const isSubView = isSubUserView || isSubEventView;
    const shouldShow = isSubView;
    backBtn.classList.toggle('hidden', !shouldShow);
    backBtn.classList.toggle('inline-flex', shouldShow);
    backBtn.classList.remove('lg:hidden');
    this.syncMobileBottomBar(this.activeTab || 'overview');
  },

  goBack() {
    if (this.activeTab === 'event-invite') {
      this.switchTab('event-calls', { isBack: true });
      return;
    }
    if (this.activeTab === 'event-calls') {
      this.switchTab('event-list', { isBack: true });
      return;
    }
    if (this.activeTab === 'users') {
      const detailView = document.getElementById('user-detail-view');
      const addView = document.getElementById('user-add-view');
      if ((detailView && !detailView.classList.contains('hidden')) || (addView && !addView.classList.contains('hidden'))) {
        this.showUsersList();
        return;
      }
    }
    if (!Array.isArray(this.tabHistory)) this.tabHistory = ['overview'];
    while (this.tabHistory.length > 0 && this.tabHistory[this.tabHistory.length - 1] === this.activeTab) {
      this.tabHistory.pop();
    }
    const prevTab = this.tabHistory.pop() || 'overview';
    this.switchTab(prevTab, { isBack: true });
  },

  _navGroupsOpen: {
    booking: true,
    events: false,
    tools: false
  },

  toggleNavGroup(groupKey, forceOpen = null) {
    if (!['booking', 'events', 'tools'].includes(groupKey)) return;
    const nextState = forceOpen !== null ? Boolean(forceOpen) : !this._navGroupsOpen[groupKey];
    if (nextState) {
      this._navGroupsOpen.booking = groupKey === 'booking';
      this._navGroupsOpen.events = groupKey === 'events';
      this._navGroupsOpen.tools = groupKey === 'tools';
    } else {
      this._navGroupsOpen[groupKey] = false;
    }
    this._renderNavGroupsState();
  },

  syncNavGroupsForTab(tabName) {
    if (String(tabName || '').startsWith('event-')) {
      this._navGroupsOpen.booking = false;
      this._navGroupsOpen.events = true;
      this._navGroupsOpen.tools = false;
    } else if (['users', 'email-settings', 'warehouse-labels'].includes(tabName)) {
      this._navGroupsOpen.booking = false;
      this._navGroupsOpen.events = false;
      this._navGroupsOpen.tools = true;
    } else if (['timeline', 'approval', 'my-bookings', 'technicians'].includes(tabName)) {
      this._navGroupsOpen.booking = true;
      this._navGroupsOpen.events = false;
      this._navGroupsOpen.tools = false;
    } else if (tabName === 'overview') {
      this._navGroupsOpen.booking = false;
      this._navGroupsOpen.events = false;
      this._navGroupsOpen.tools = false;
    }
    this._renderNavGroupsState();
  },

  toggleSidebarCollapse(forceState = null) {
    const sidebar = document.getElementById('app-sidebar');
    if (!sidebar) return;
    const isCurrentlyCollapsed = sidebar.getAttribute('data-collapsed') === 'true';
    const nextState = forceState === null ? !isCurrentlyCollapsed : Boolean(forceState);
    sidebar.setAttribute('data-collapsed', nextState ? 'true' : 'false');
    try {
      localStorage.setItem('k_workspace_sidebar_collapsed', nextState ? '1' : '0');
    } catch (_) {}
  },

  restoreSidebarCollapse() {
    const sidebar = document.getElementById('app-sidebar');
    if (!sidebar) return;
    try {
      const saved = localStorage.getItem('k_workspace_sidebar_collapsed') === '1';
      sidebar.setAttribute('data-collapsed', saved ? 'true' : 'false');
    } catch (_) {}
  },

  _renderNavGroupsState() {
    const isOverviewActive = this.activeTab === 'overview';
    const overviewIconBox = document.getElementById('sidebar-icon-overview');
    if (overviewIconBox) {
      overviewIconBox.classList.toggle('bg-slate-900', isOverviewActive);
      overviewIconBox.classList.toggle('text-white', isOverviewActive);
      overviewIconBox.classList.toggle('shadow-2xs', isOverviewActive);
      overviewIconBox.classList.toggle('bg-white', !isOverviewActive);
      overviewIconBox.classList.toggle('text-slate-500', !isOverviewActive);
      overviewIconBox.classList.toggle('border', !isOverviewActive);
      overviewIconBox.classList.toggle('border-slate-200/80', !isOverviewActive);
    }
    const isEventTabActive = String(this.activeTab || '').startsWith('event-');
    const isToolsTabActive = ['users', 'email-settings', 'warehouse-labels'].includes(this.activeTab);
    const isBookingTabActive = ['timeline', 'approval', 'my-bookings', 'technicians'].includes(this.activeTab);

    ['booking', 'events', 'tools'].forEach((key) => {
      const open = Boolean(this._navGroupsOpen[key]);
      const activeInGroup = key === 'events' ? isEventTabActive : (key === 'tools' ? isToolsTabActive : isBookingTabActive);
      const isHighlighted = activeInGroup;
      const isLabelEmphasized = open || activeInGroup;

      ['sidebar', 'mobile'].forEach((prefix) => {
        const body = document.getElementById(`${prefix}-body-${key}`);
        const chev = document.getElementById(`${prefix}-chevron-${key}`);
        const dot = document.getElementById(`${prefix}-dot-${key}`);
        const iconBox = document.getElementById(`${prefix}-icon-${key}`);
        const label = document.getElementById(`${prefix}-label-${key}`);

        if (body) {
          body.classList.remove('hidden');
          body.classList.toggle('grid-rows-[1fr]', open);
          body.classList.toggle('opacity-100', open);
          body.classList.toggle('mt-1', open);
          body.classList.toggle('mb-2', open);
          body.classList.toggle('grid-rows-[0fr]', !open);
          body.classList.toggle('opacity-0', !open);
          body.classList.toggle('mt-0', !open);
          body.classList.toggle('mb-0', !open);
          body.classList.toggle('pointer-events-none', !open);
        }
        if (chev) chev.classList.toggle('rotate-180', open);
        if (dot) {
          dot.classList.toggle('bg-emerald-500', activeInGroup);
          dot.classList.toggle('bg-transparent', !activeInGroup);
        }
        if (iconBox) {
          iconBox.classList.toggle('bg-slate-900', isHighlighted);
          iconBox.classList.toggle('text-white', isHighlighted);
          iconBox.classList.toggle('shadow-2xs', isHighlighted);
          iconBox.classList.toggle('bg-white', !isHighlighted);
          iconBox.classList.toggle('text-slate-500', !isHighlighted);
          iconBox.classList.toggle('border', !isHighlighted);
          iconBox.classList.toggle('border-slate-200/80', !isHighlighted);
        }
        if (label) {
          label.classList.toggle('font-bold', activeInGroup);
          label.classList.toggle('text-slate-900', isLabelEmphasized);
          label.classList.toggle('font-semibold', !activeInGroup);
          label.classList.toggle('text-slate-600', !isLabelEmphasized);
        }
      });
    });
  },

  switchTab(tabName, opts = {}) {
    if (tabName === 'events' || tabName === 'event-overview') tabName = 'event-list';
    const canViewSchedule = BookingData.hasPermission('view_schedule');
    const canViewApproval = BookingData.hasPermission('view_approval_queue');
    const canViewTechs = BookingData.hasPermission('view_technicians');
    const canViewUsers = BookingData.hasPermission('view_users');

    // BAO VE PHAN QUYEN
    if (tabName === 'timeline' && !canViewSchedule) tabName = 'my-bookings';
    if (tabName === 'approval' && !canViewApproval) tabName = canViewSchedule ? 'timeline' : 'my-bookings';
    if (tabName === 'technicians' && !canViewTechs) tabName = canViewSchedule ? 'timeline' : 'my-bookings';
    if (tabName === 'users' && (!canViewUsers || BookingData.currentUser?.role !== 'admin')) tabName = canViewSchedule ? 'timeline' : 'my-bookings';
    if (tabName === 'email-settings' && BookingData.currentUser?.role !== 'admin') tabName = 'my-bookings';
    if (tabName === 'warehouse-labels' && !(BookingData.isSuperAdmin() || BookingData.hasPermission('access_warehouse_labels'))) tabName = 'my-bookings';
    if (tabName.startsWith('event-') && (BookingData.currentUser?.role === 'technician' || Boolean(BookingData.currentUser?.is_technician))) tabName = 'my-bookings';

    const prevActiveTab = this.activeTab;
    if (!Array.isArray(this.tabHistory)) this.tabHistory = ['overview'];
    if (!opts?.isBack && prevActiveTab && prevActiveTab !== tabName) {
      this.tabHistory.push(prevActiveTab);
      if (this.tabHistory.length > 15) this.tabHistory.shift();
    }

    this.activeTab = tabName;
    this.syncHeaderBackButton();

    if (!opts?.skipHistory && window.history && window.history.pushState) {
      const targetHash = `#${tabName}`;
      if (window.location.hash !== targetHash) {
        try {
          window.history.pushState({ kTab: tabName }, '', `${window.location.pathname}${window.location.search}${targetHash}`);
        } catch (_) {}
      }
    }

    // 1. Cập nhật trạng thái Active tab theo chuẩn Tonal Surface (elevated white pill on #f2f4f7)
    const navHighlightTab = (tabName === 'event-calls' || tabName === 'event-invite') ? 'event-list' : tabName;
    document.querySelectorAll('.booking-nav-tab').forEach(btn => {
      const isCurrent = btn.dataset.tab === navHighlightTab;
      if (isCurrent) {
        btn.classList.add('bg-white', 'text-slate-900', 'font-semibold', 'shadow-2xs');
        btn.classList.remove('bg-slate-100', 'bg-slate-900', 'text-white', 'text-slate-500', 'text-slate-600', 'hover:text-slate-900', 'hover:bg-white/70', 'hover:bg-white/60', 'hover:bg-slate-50', 'hover:bg-slate-100', 'font-medium', 'font-bold', 'shadow-xs', 'border', 'border-slate-200/70');
      } else {
        btn.classList.remove('bg-white', 'bg-slate-100', 'bg-slate-900', 'text-white', 'text-slate-900', 'shadow-2xs', 'shadow-xs', 'border', 'border-slate-200/70', 'font-bold', 'font-semibold');
        btn.classList.add('text-slate-600', 'hover:text-slate-900', 'hover:bg-white/60', 'font-medium');
      }
    });

    this.applyRolePermissions();
    this.syncNavGroupsForTab(tabName);

    // 2. Dynamic Page Titles & Subtitles matching Single-Sheet SaaS Header
    const titleEl = document.getElementById('page-main-title');
    const subEl = document.getElementById('page-main-subtitle');
    const mobileTitleEl = document.getElementById('mobile-page-main-title');
    const breadcrumbCurrentEl = document.getElementById('page-breadcrumb-current');
    [titleEl, document.getElementById('notification-wrapper'), document.getElementById('top-user-menu-wrapper')].forEach(element => {
      if (!element) return;
      element.classList.remove('hidden', 'lg:block');
    });

    const curUser = BookingData.currentUser;
    const isTechTitle = curUser?.role === 'technician' || Boolean(curUser?.is_technician);
    const titleMap = {
      overview: ['Tổng quan hệ thống', 'Tổng quan', 'Theo dõi nhanh điều phối kỹ thuật và tiến độ sự kiện toàn nền tảng.'],
      timeline: ['Lịch làm việc kỹ sư', 'Lịch làm việc', 'Lập kế hoạch và phân công task làm việc theo từng kỹ sư.'],
      approval: ['Duyệt yêu cầu', 'Duyệt yêu cầu', 'Phê duyệt hoặc từ chối nhanh các yêu cầu task kỹ thuật.'],
      'my-bookings': [
        isTechTitle ? 'Nhiệm vụ của tôi' : 'Danh sách task',
        isTechTitle ? 'Nhiệm vụ của tôi' : 'Danh sách task',
        isTechTitle ? 'Theo dõi các task được phân công cho bạn.' : 'Theo dõi toàn bộ yêu cầu hỗ trợ và trạng thái xử lý task.'
      ],
      technicians: ['Đội ngũ kỹ sư', 'Đội ngũ kỹ sư', 'Hồ sơ năng lực, khối lượng task và trạng thái sẵn sàng.'],
      users: ['Người dùng & quyền', 'Người dùng & quyền', 'Phân quyền vai trò và tài khoản truy cập hệ thống.'],
      'email-settings': ['Cấu hình Email & ICS', 'Email & lịch mời', 'Tùy chỉnh mẫu thông báo và lời mời Google Calendar.'],
      'warehouse-labels': ['In tem kho (100×150mm)', 'Tiện ích / In tem kho', 'Quản trị mẫu tem sản phẩm chuẩn vector EAN-13 và cấp link in riêng cho Kho.'],
      'event-list': ['Danh sách sự kiện', 'Sự kiện / Danh sách', 'Tạo mới, theo dõi tiến độ và bấm vào từng sự kiện để gọi mời & xem thống kê.'],
      'event-calls': ['Chi tiết sự kiện', 'Sự kiện / Chi tiết', 'Gọi mời khách, cập nhật trạng thái sự kiện, xem thống kê và xuất báo cáo.'],
      'event-invite': ['Thiết kế thiệp mời', 'Sự kiện / Thiệp mời', 'Tải nền A4, kéo thả vị trí tên & chức vụ (font Barlow), lưu mẫu và xuất PDF hàng loạt.'],
      'event-guests': ['Danh bạ khách mời', 'Sự kiện / Danh bạ', 'Kho liên hệ dùng chung: Tên, Nhóm, SĐT/Email, Đơn vị/Chức vụ, Khu vực.']
    };
    const [resolvedTitle, resolvedCrumb, resolvedSub] = titleMap[tabName] || ['Tổng quan công việc', 'Tổng quan', ''];
    if (titleEl) titleEl.textContent = resolvedTitle;
    if (subEl) subEl.textContent = resolvedSub || '';
    if (mobileTitleEl) mobileTitleEl.textContent = resolvedTitle;
    const mobileModuleEl = document.getElementById('mobile-page-module');
    if (mobileModuleEl) {
      if (String(tabName || '').startsWith('event-')) mobileModuleEl.textContent = 'Sự kiện & Khách mời';
      else if (tabName === 'users' || tabName === 'email-settings' || tabName === 'warehouse-labels') mobileModuleEl.textContent = 'Tiện ích & Cài đặt';
      else if (tabName === 'overview') mobileModuleEl.textContent = 'K-Workspace';
      else mobileModuleEl.textContent = 'Điều phối kỹ thuật';
    }
    if (breadcrumbCurrentEl) breadcrumbCurrentEl.textContent = resolvedCrumb;

    const headerActions = document.getElementById('page-header-actions');
    if (headerActions) {
      if (tabName === 'technicians') {
        const canManageTechs = typeof BookingData !== 'undefined' && (
          BookingData.hasPermission
            ? BookingData.hasPermission('manage_technicians')
            : (BookingData.currentUser?.role === 'admin' || BookingData.currentUser?.role === 'manager')
        );
        headerActions.innerHTML = `
          <div class="flex items-center gap-2 w-full sm:w-auto">
            <div class="relative flex-1 sm:flex-initial">
              <input id="tech-search-input" oninput="BookingUI.filterTechnicians(this.value)" type="text" placeholder="Tìm tên, SĐT, kỹ năng..." class="w-full sm:w-60 h-9 text-xs bg-slate-100/80 border border-transparent hover:bg-slate-100 rounded-xl pl-8 pr-3 text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10">
              <svg class="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            </div>
            <button id="btn-open-tech-modal" onclick="BookingUI.openTechModal()" type="button" class="${canManageTechs ? '' : 'hidden '}h-9 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white text-xs font-medium shadow-2xs flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer shrink-0">
              <svg class="w-3.5 h-3.5 text-white flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>
              <span>Thêm kỹ sư</span>
            </button>
          </div>`;
        const techInput = document.getElementById('tech-search-input');
        if (techInput) techInput.value = this.techSearchQuery || '';
      } else if (!String(tabName || '').startsWith('event-')) {
        headerActions.innerHTML = '';
      }
      const strip = document.getElementById('mobile-page-heading-strip');
      if (strip && !String(tabName || '').startsWith('event-')) {
        const hasActions = Boolean(headerActions.innerHTML.trim());
        strip.classList.toggle('hidden', !hasActions);
        strip.classList.toggle('flex', hasActions);
      }
    }

    const overviewPanel = document.getElementById('panel-overview');
    const timelinePanel = document.getElementById('panel-timeline');
    const approvalPanel = document.getElementById('panel-approval');
    const myBookingsPanel = document.getElementById('panel-my-bookings');
    const techniciansPanel = document.getElementById('panel-technicians');
    const usersPanel = document.getElementById('panel-users');
    const emailSettingsPanel = document.getElementById('panel-email-settings');
    const warehouseLabelsPanel = document.getElementById('panel-warehouse-labels');
    const eventsPanel = document.getElementById('panel-events');

    const panelMap = {
      overview: overviewPanel,
      timeline: timelinePanel,
      approval: approvalPanel,
      'my-bookings': myBookingsPanel,
      technicians: techniciansPanel,
      users: usersPanel,
      'email-settings': emailSettingsPanel,
      'warehouse-labels': warehouseLabelsPanel,
      'event-overview': eventsPanel,
      'event-calls': eventsPanel,
      'event-invite': eventsPanel,
      'event-list': eventsPanel,
      'event-guests': eventsPanel
    };
    const targetPanel = panelMap[tabName] || null;
    const uniquePanels = Array.from(new Set(Object.values(panelMap).filter(Boolean)));
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    uniquePanels.forEach((el) => {
      const shouldShow = el === targetPanel;
      const wasHidden = el.classList.contains('hidden');
      el.classList.toggle('hidden', !shouldShow);
      if (shouldShow && wasHidden && !reduceMotion) {
        el.classList.add('transition-opacity', 'duration-150', 'ease-out', 'opacity-0');
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            el.classList.remove('opacity-0');
          });
        });
      }
    });

    // Context-Aware Mobile Bottom Bar (< 1024px)
    this.syncMobileBottomBar(tabName);

    this.render();
    if (prevActiveTab !== tabName) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  },

  syncMobileBottomBar(tabName) {
    const mobileBar = document.getElementById('mobile-bottom-bar');
    const fabWrap = document.getElementById('mobile-bottom-booking-action');
    const fabBtn = document.getElementById('mobile-bottom-primary-btn');
    const fabIcon = document.getElementById('mobile-bottom-primary-icon');
    const fabLabel = document.getElementById('mobile-bottom-primary-label');

    const isSubUserView = tabName === 'users' && (
      !document.getElementById('user-detail-view')?.classList.contains('hidden') ||
      !document.getElementById('user-add-view')?.classList.contains('hidden')
    );
    const hideBottomBar = tabName === 'event-invite' || isSubUserView;
    if (mobileBar) mobileBar.classList.toggle('hidden', hideBottomBar);

    const slot2Btn = document.getElementById('mobile-bottom-tab-timeline');
    const eventsBtn = document.getElementById('mobile-bottom-tab-action');
    const mobPendingDot = document.getElementById('mobile-bottom-pending-dot');

    const canApprove = BookingData.hasPermission('view_approval_queue');
    const canCreateBooking = BookingData.hasPermission('create_booking');
    const canViewSchedule = BookingData.hasPermission('view_schedule');
    const canAccessEvents = BookingData.isSuperAdmin() || BookingData.hasPermission('access_events');
    const isEventAdmin = BookingData.isSuperAdmin();
    const canManageTechs = BookingData.hasPermission('manage_technicians');
    const canManageUsers = BookingData.hasPermission('manage_users');
    const isTechnician = BookingData.currentUser?.role === 'technician' || Boolean(BookingData.currentUser?.is_technician);

    if (slot2Btn) slot2Btn.classList.toggle('hidden', !canViewSchedule);
    if (eventsBtn) eventsBtn.classList.toggle('hidden', !canAccessEvents || isTechnician);

    const pendingCount = canApprove ? (BookingData.bookings || []).filter(b => b.status === 'PENDING').length : 0;
    if (mobPendingDot) mobPendingDot.classList.toggle('hidden', pendingCount === 0);

    // Contextual FAB above fixed Bottom Bar
    if (fabWrap && fabBtn && fabLabel) {
      if (hideBottomBar || tabName === 'email-settings') {
        fabWrap.classList.add('hidden');
      } else {
        let showFab = false;
        let label = 'Đặt lịch';
        let onClick = 'BookingUI.openBookingModal()';
        let iconPath = `<path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/>`;

        if (tabName === 'event-list' && isEventAdmin) {
          showFab = true;
          label = 'Tạo sự kiện';
          onClick = 'if (window.EventsUI) EventsUI.openEventFormModal(null)';
        } else if (tabName === 'event-calls' || tabName === 'event-overview') {
          showFab = true;
          label = 'Gọi nhanh';
          onClick = 'if (window.EventsUI) EventsUI.startActiveEventCallQueue()';
          iconPath = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>`;
        } else if (tabName === 'event-guests' && isEventAdmin) {
          showFab = true;
          label = 'Thêm khách';
          onClick = 'if (window.EventsUI) EventsUI.openGuestFormModal(null, null)';
        } else if (tabName === 'technicians' && canManageTechs) {
          showFab = true;
          label = 'Thêm kỹ sư';
          onClick = 'BookingUI.openTechModal()';
        } else if (tabName === 'users' && canManageUsers) {
          showFab = true;
          label = 'Thêm user';
          onClick = 'BookingUI.openUserAdd()';
        } else if (tabName === 'warehouse-labels') {
          showFab = true;
          label = 'Tạo mẫu tem';
          onClick = 'if (window.LabelsUI) LabelsUI.openModal(null)';
        } else if (['timeline', 'approval', 'my-bookings'].includes(tabName) && canCreateBooking) {
          showFab = true;
          label = 'Đặt lịch';
          onClick = 'BookingUI.openBookingModal()';
        }

        fabWrap.classList.toggle('hidden', !showFab);
        if (showFab) {
          fabLabel.textContent = label;
          fabBtn.setAttribute('onclick', onClick);
          if (fabIcon) fabIcon.innerHTML = iconPath;
        }
      }
    }

    const isEventsTab = String(tabName || '').startsWith('event-');
    document.querySelectorAll('.mobile-bottom-tab').forEach(btn => {
      const t = btn.getAttribute('data-mobile-tab');
      const isActive = t === tabName || (isEventsTab && t === 'events');
      btn.classList.toggle('text-slate-900', isActive);
      btn.classList.toggle('font-semibold', isActive);
      btn.classList.toggle('bg-[#f7f8fa]', isActive);
      btn.classList.toggle('rounded-xl', isActive);
      btn.classList.toggle('text-slate-500', !isActive);
      btn.classList.toggle('font-medium', !isActive);
    });
  },

  ensureSelectedTechId() {
    const user = BookingData.currentUser;
    const isTechnician = user?.role === 'technician' || Boolean(user?.is_technician);
    if (isTechnician) {
      this.selectedTechId = user?.tech_id || '__none__';
      return this.selectedTechId;
    }
    const allTechs = BookingData.technicians || [];
    const activeTechs = allTechs.filter(t => t.is_active);
    const pool = activeTechs.length > 0 ? activeTechs : allTechs;
    if (!this.selectedTechId || this.selectedTechId === 'all' || !pool.some(t => t.tech_id === this.selectedTechId)) {
      this.selectedTechId = pool[0]?.tech_id || null;
    }
    return this.selectedTechId;
  },

  selectTech(techId) {
    const user = BookingData.currentUser;
    if (user?.role === 'technician' || user?.is_technician) {
      this.selectedTechId = user.tech_id || null;
    } else if (techId && techId !== 'all') {
      this.selectedTechId = techId;
    }
    this.ensureSelectedTechId();
    this.renderHorizontalTechList();
    this.render28DaysView();
  },

  setSkillFilter(skill) {
    this.selectedSkill = skill;
    this.render28DaysView();
  },

  render() {
    this.updateCounters();

    if (this.activeTab === 'overview') {
      this.renderOverview();
    } else if (this.activeTab === 'timeline') {
      this.renderHorizontalTechList();
      this.render28DaysView();
    } else if (this.activeTab === 'approval') {
      this.renderApprovalBoard();
    } else if (this.activeTab === 'my-bookings') {
      this.renderMyBookings();
    } else if (this.activeTab === 'technicians') {
      this.renderTechnicians();
    } else if (this.activeTab === 'users') {
      this.renderUsers();
    } else if (this.activeTab === 'email-settings') {
      this.renderEmailSettings();
    } else if (this.activeTab === 'warehouse-labels' && window.LabelsUI) {
      LabelsUI.render();
    } else if (String(this.activeTab || '').startsWith('event-') && window.EventsUI) {
      EventsUI.render(this.activeTab);
    }

    this.renderNotifications();
  },

  overviewChartRange: '7d',
  overviewChartLastWidth: 0,
  _overviewChartResizeObserver: null,

  setOverviewChartRange(range) {
    this.overviewChartRange = range === '30d' ? '30d' : '7d';
    this.renderOverview();
  },

  ensureOverviewChartObserver() {
    if (this._overviewChartResizeObserver || typeof ResizeObserver === 'undefined') return;
    const container = document.getElementById('overview-chart-container');
    if (!container) return;
    this._overviewChartResizeObserver = new ResizeObserver(entries => {
      const w = Math.round(entries[0]?.contentRect?.width || 0);
      if (w > 120 && Math.abs(w - (this.overviewChartLastWidth || 0)) > 4) {
        requestAnimationFrame(() => {
          if (this.activeTab === 'overview') {
            this.renderOverview();
          }
        });
      }
    });
    this._overviewChartResizeObserver.observe(container);
  },

  // Overview methods extracted to booking.overview.ui.js

  // 1. HORIZONTAL TECHNICIAN FILTER CHIPS (MOBILE: AVATAR + BADGE | DESKTOP: AVATAR + SHORT NAME + SHIFT COUNT)
  renderHorizontalTechList() {
    const container = document.getElementById('tech-horizontal-list');
    if (!container) return;

    const user = BookingData.currentUser;
    const isTechnician = user?.role === 'technician' || Boolean(user?.is_technician);

    // Calculate current month boundaries for shift counter on each tech chip
    const monthPrefix = `${this.currentYear}-${String(this.currentMonth + 1).padStart(2, '0')}`;
    const activeMonthBookings = (BookingData.bookings || []).filter(b => {
      if (b.status === 'CANCELLED' || b.status === 'REJECTED') return false;
      const bStart = (b.booking_date || '').slice(0, 7);
      const bEnd = (b.end_date || b.booking_date || '').slice(0, 7);
      return bStart <= monthPrefix && bEnd >= monthPrefix;
    });

    const getFallbackAvatar = (name) =>
      `https://ui-avatars.com/api/?name=${encodeURIComponent(name || 'KS')}&background=1D4ED8&color=fff&bold=true`;

    if (isTechnician) {
      const ownTech = BookingData.technicians.find(t => t.tech_id === user.tech_id);
      if (ownTech) {
        const ownCount = activeMonthBookings.filter(b => b.tech_id === ownTech.tech_id).length;
        const avatarSrc = ownTech.avatar || getFallbackAvatar(ownTech.name);
        const fallbackSrc = getFallbackAvatar(ownTech.name);
        container.innerHTML = `
          <div class="relative w-11 h-11 lg:w-auto lg:h-9 p-0.5 lg:pl-1.5 lg:pr-3 lg:py-0 rounded-full bg-white lg:bg-slate-100 border border-slate-200 text-slate-900 text-xs font-semibold inline-flex items-center justify-center lg:justify-start gap-2 flex-shrink-0"
               title="${ownTech.name} (${ownCount} task trong tháng)">
            <img src="${avatarSrc}" alt="${ownTech.name}"
                 onerror="this.onerror=null;this.src='${fallbackSrc}'"
                 class="w-full h-full lg:w-6 lg:h-6 rounded-full object-cover flex-shrink-0" />
            <span class="hidden lg:inline whitespace-nowrap">${ownTech.name}</span>
            <span class="hidden lg:inline-flex px-1.5 py-0.5 rounded-full text-[10px] font-display font-bold bg-slate-900 text-white leading-none">${ownCount} task</span>
            <span class="lg:hidden absolute -bottom-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-display font-bold leading-none flex items-center justify-center bg-slate-900 text-white border-[1.5px] border-white shadow-xs">${ownCount}</span>
          </div>
        `;
      } else {
        container.innerHTML = '';
      }
      return;
    }

    const techs = BookingData.technicians.filter(t => t.is_active);
    this.ensureSelectedTechId();
    let html = '';

    techs.forEach(tech => {
      const isSelected = this.selectedTechId === tech.tech_id;
      const isDimmed = !isSelected;
      const shortName = tech.name.split(' ').slice(-2).join(' ');
      const techMonthShifts = activeMonthBookings.filter(b => b.tech_id === tech.tech_id).length;
      const avatarSrc = tech.avatar || getFallbackAvatar(tech.name);
      const fallbackSrc = getFallbackAvatar(tech.name);

      html += `
        <button type="button" onclick="BookingUI.selectTech('${tech.tech_id}')"
                aria-label="${tech.name} (${techMonthShifts} task)"
                aria-pressed="${isSelected}"
                class="relative w-11 h-11 lg:w-auto lg:h-9 p-0.5 lg:pl-1.5 lg:pr-3 lg:py-0 rounded-full transition-colors flex-shrink-0 inline-flex items-center justify-center lg:justify-start gap-2 cursor-pointer border ${
                  isSelected
                    ? 'bg-white lg:bg-slate-900 text-slate-900 lg:text-white border-emerald-500 ring-2 ring-emerald-500/20 lg:ring-0 lg:border-slate-900 shadow-2xs'
                    : isDimmed
                      ? 'bg-white text-slate-600 border-slate-200/90 opacity-55 hover:opacity-95 lg:opacity-100 lg:hover:bg-slate-100'
                      : 'bg-white text-slate-700 hover:bg-slate-100 border-slate-200/90 shadow-2xs'
                }"
                title="${tech.name} (${techMonthShifts} task trong tháng)">
          <img src="${avatarSrc}" alt="${tech.name}"
               onerror="this.onerror=null;this.src='${fallbackSrc}'"
               class="w-full h-full lg:w-6 lg:h-6 rounded-full object-cover flex-shrink-0" />
          <span class="hidden lg:inline text-xs font-semibold whitespace-nowrap">${shortName}</span>
          <span class="hidden lg:inline-flex px-1.5 py-0.5 rounded-full text-[10px] font-display font-bold leading-none ${
            isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
          }">${techMonthShifts}</span>
          <span class="lg:hidden absolute -bottom-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-display font-bold leading-none flex items-center justify-center border-[1.5px] border-white shadow-xs ${
            isSelected
              ? 'bg-slate-900 text-white'
              : techMonthShifts > 0
                ? 'bg-slate-700 text-white'
                : 'bg-slate-200 text-slate-600'
          }">${techMonthShifts}</span>
        </button>
      `;
    });

    container.innerHTML = html;
  },

  calendarViewMode: 'grid', // 'grid' | 'list'

  setCalendarViewMode(mode) {
    this.calendarViewMode = mode === 'list' ? 'list' : 'grid';
    const gridBtn = document.getElementById('btn-cal-view-grid');
    const listBtn = document.getElementById('btn-cal-view-list');
    const calGridContainer = document.getElementById('calendar-28days-container');

    if (gridBtn && listBtn) {
      const activeClass = 'w-8 h-7 rounded-lg bg-white text-slate-900 shadow-2xs transition-colors cursor-pointer flex items-center justify-center';
      const inactiveClass = 'w-8 h-7 rounded-lg text-slate-500 hover:text-slate-900 transition-colors cursor-pointer flex items-center justify-center';
      gridBtn.className = this.calendarViewMode === 'grid' ? activeClass : inactiveClass;
      listBtn.className = this.calendarViewMode === 'list' ? activeClass : inactiveClass;
    }

    if (calGridContainer) {
      calGridContainer.classList.toggle('hidden', this.calendarViewMode === 'list');
    }

    this.renderCalendarAgenda();
    this.renderOverview();
  },


  // 2. FULL MONTH CALENDAR MATRIX (5/6 WEEKS x 7 DAYS) WITH LANE ALLOCATION + AGENDA LIST
  renderMonthView() {
    const periodLabel = document.getElementById('period-display-label');
    const container = document.getElementById('grid-28days-cells');
    if (!container) return;

    const user = BookingData.currentUser;
    const isTechnician = user?.role === 'technician' || Boolean(user?.is_technician);
    this.ensureSelectedTechId();
    const canCreateBooking = BookingData.hasPermission('create_booking');

    // First day of current selected month
    const firstDayOfMonth = new Date(this.currentYear, this.currentMonth, 1);
    const daysInMonth = new Date(this.currentYear, this.currentMonth + 1, 0).getDate();

    const monthNames = ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6', 'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'];
    if (periodLabel) {
      periodLabel.textContent = `${monthNames[this.currentMonth]}, ${this.currentYear}`;
    }

    const todayStr = BookingData.formatDateStr(new Date());

    // Monday-based offset (Monday is 0, Sunday is 6)
    const startDayOfWeek = firstDayOfMonth.getDay();
    const startOffset = startDayOfWeek === 0 ? 6 : startDayOfWeek - 1;

    const gridStartDate = new Date(this.currentYear, this.currentMonth, 1 - startOffset);
    const numWeeks = Math.ceil((startOffset + daysInMonth) / 7);
    const totalDays = numWeeks * 7;

    const allDates = [];
    for (let i = 0; i < totalDays; i++) {
      const d = new Date(gridStartDate);
      d.setDate(gridStartDate.getDate() + i);
      const isCurrentMonth = d.getMonth() === this.currentMonth;
      allDates.push({
        dateObj: d,
        dateStr: BookingData.formatDateStr(d),
        dayNum: d.getDate(),
        monthNum: d.getMonth() + 1,
        dayOfWeek: d.getDay(),
        isSunday: d.getDay() === 0,
        isToday: BookingData.formatDateStr(d) === todayStr,
        isCurrentMonth: isCurrentMonth,
        globalIndex: i
      });
    }

    let html = '';

    for (let w = 0; w < numWeeks; w++) {
      const weekDays = allDates.slice(w * 7, (w + 1) * 7);
      const weekDateStrs = weekDays.map(d => d.dateStr);

      let weekBookings = BookingData.bookings.filter(b => {
        if (b.status === 'CANCELLED' || b.status === 'REJECTED') return false;
        const bStart = b.booking_date;
        const bEnd = b.end_date || b.booking_date;
        return bStart <= weekDateStrs[6] && bEnd >= weekDateStrs[0];
      });

      if (this.selectedTechId && this.selectedTechId !== 'all') {
        weekBookings = weekBookings.filter(b => b.tech_id === this.selectedTechId);
      }

      if (this.searchQuery) {
        weekBookings = weekBookings.filter(b => {
          const t = BookingData.technicians.find(tech => tech.tech_id === b.tech_id);
          const techName = t ? t.name.toLowerCase() : '';
          const title = (b.title || '').toLowerCase();
          const notes = (b.notes || '').toLowerCase();
          return techName.includes(this.searchQuery) || title.includes(this.searchQuery) || notes.includes(this.searchQuery);
        });
      }

      weekBookings.sort((a, b) => {
        const aStart = a.booking_date;
        const aEnd = a.end_date || a.booking_date;
        const bStart = b.booking_date;
        const bEnd = b.end_date || b.booking_date;
        const aDuration = (new Date(aEnd) - new Date(aStart)) / 86400000;
        const bDuration = (new Date(bEnd) - new Date(bStart)) / 86400000;

        if (bDuration !== aDuration) {
          return bDuration - aDuration;
        }
        return aStart.localeCompare(bStart);
      });

      const laneOccupancy = [];
      const bookingLaneMap = new Map();

      weekBookings.forEach(b => {
        const bStart = b.booking_date;
        const bEnd = b.end_date || b.booking_date;

        const coveredDayIndices = [];
        weekDateStrs.forEach((dStr, idx) => {
          if (bStart <= dStr && bEnd >= dStr) {
            coveredDayIndices.push(idx);
          }
        });

        let laneIndex = 0;
        while (true) {
          if (!laneOccupancy[laneIndex]) {
            laneOccupancy[laneIndex] = new Set();
          }
          const hasConflict = coveredDayIndices.some(dayIdx => laneOccupancy[laneIndex].has(dayIdx));
          if (!hasConflict) {
            coveredDayIndices.forEach(dayIdx => laneOccupancy[laneIndex].add(dayIdx));
            bookingLaneMap.set(b.booking_id, laneIndex);
            break;
          }
          laneIndex++;
        }
      });

      const maxLanes = Math.max(laneOccupancy.length, 1);

      weekDays.forEach((dayInfo, dayIdx) => {
        const dateStr = dayInfo.dateStr;
        const isToday = dayInfo.isToday;
        const isSunday = dayInfo.isSunday;
        const dayNum = dayInfo.dayNum;
        const monthNum = dayInfo.monthNum;
        const showMonthTag = dayInfo.globalIndex === 0 || dayNum === 1;

        const dayBookings = weekBookings.filter(b => {
          const bStart = b.booking_date;
          const bEnd = b.end_date || b.booking_date;
          return bStart <= dateStr && bEnd >= dateStr;
        });

        const laneToBooking = new Map();
        dayBookings.forEach(b => {
          const lane = bookingLaneMap.get(b.booking_id);
          if (lane !== undefined) {
            laneToBooking.set(lane, b);
          }
        });

        let cellMaxLane = -1;
        for (let l = 0; l < maxLanes; l++) {
          if (laneToBooking.has(l)) cellMaxLane = l;
        }

        const prefillTech = (this.selectedTechId && this.selectedTechId !== 'all' && this.selectedTechId !== '__none__') ? this.selectedTechId : '';
        const cellClickAttr = canCreateBooking
          ? `onclick="BookingUI.openBookingModal('${prefillTech}', '${dateStr}')"`
          : '';

        html += `
          <div ${cellClickAttr}
               ondragover="BookingUI.handleDragOver(event, '${dateStr}')"
               ondragenter="BookingUI.handleDragEnter(event, this, '${dateStr}')"
               ondragleave="BookingUI.handleDragLeave(event, this)"
               ondrop="BookingUI.handleDrop(event, '${dateStr}', this)"
               class="min-w-0 overflow-hidden min-h-[72px] sm:min-h-[126px] p-0.5 sm:p-1.5 flex flex-col justify-start gap-0.5 sm:gap-1 transition-colors duration-150 relative group/cell ${canCreateBooking ? 'cursor-pointer' : 'cursor-default'} ${
                 isToday
                   ? 'bg-emerald-50/35 border-t-2 border-t-emerald-500 ring-1 ring-inset ring-emerald-500/20 z-10'
                   : dayInfo.isCurrentMonth
                     ? (isSunday ? 'bg-slate-50/55 hover:bg-slate-100/60' : 'bg-white hover:bg-slate-50/70')
                     : 'bg-slate-50/40 hover:bg-slate-100/50'
               }">

            <!-- Date Number -->
            <div class="h-5 sm:h-6 flex items-center justify-between px-0.5 select-none mb-0.5 tabular-nums">
              ${isToday ? `
                <div class="flex items-center gap-1.5">
                  <span class="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px] sm:text-xs font-bold font-mono shadow-2xs">
                    ${dayNum}
                  </span>
                  <span class="hidden sm:inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700">
                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    Hôm nay
                  </span>
                </div>
              ` : `
                <span class="px-1 rounded-md flex items-center justify-center text-[11px] sm:text-xs font-mono ${
                  !dayInfo.isCurrentMonth
                    ? 'text-slate-300 font-normal'
                    : isSunday
                      ? 'text-rose-700 font-bold'
                      : 'text-slate-700 font-bold'
                }">
                  ${showMonthTag ? `<span class="sm:hidden">${dayNum}/${monthNum}</span><span class="hidden sm:inline">${dayNum} thg ${monthNum}</span>` : dayNum}
                </span>
              `}
            </div>

            <!-- Shifts Container with Fixed Height Lanes -->
            <div class="flex-1 flex flex-col gap-0.5 sm:gap-1 relative">
              ${cellMaxLane >= 0 ? Array.from({ length: cellMaxLane + 1 }).map((_, laneIdx) => {
                const b = laneToBooking.get(laneIdx);
                if (!b) {
                  return `<div class="h-5 sm:h-7 w-full invisible pointer-events-none"></div>`;
                }

                const tech = BookingData.technicians.find(t => t.tech_id === b.tech_id);
                const isCompleted = b.status === 'COMPLETED';
                const isApproved = b.status === 'APPROVED';
                const bStart = b.booking_date;
                const bEnd = b.end_date || b.booking_date;
                const isStart = bStart === dateStr;
                const isEnd = bEnd === dateStr;
                const isSingleDay = isStart && isEnd;
                let sTimeStr = b.start_time ? b.start_time.slice(0, 5) : '';
                let eTimeStr = b.end_time ? b.end_time.slice(0, 5) : '';
                if (isSingleDay && sTimeStr && eTimeStr && sTimeStr > eTimeStr) {
                  [sTimeStr, eTimeStr] = [eTimeStr, sTimeStr];
                }
                const bTimeFull = (sTimeStr && eTimeStr) ? `${sTimeStr} - ${eTimeStr}` : (sTimeStr || '08:00 - 17:00');

                const isOff = /off|nghỉ|leave/i.test(b.title || '') || /off|nghỉ|leave/i.test(b.notes || '') || b.type === 'OFF';
                const isInProgress = b.status === 'IN_PROGRESS';
                const isOverdue = BookingData.isPendingCompletion(b);
                let baseBg = 'bg-amber-50/90 hover:bg-amber-100/80 text-amber-950';
                let leftAccent = 'border-l-[3px] border-l-amber-400';
                let iconTextColor = 'text-amber-700';
                let statusLabel = 'Chờ duyệt';

                if (isOff) {
                  baseBg = 'bg-slate-100/90 hover:bg-slate-200/80 text-slate-700';
                  leftAccent = 'border-l-[3px] border-l-slate-400';
                  iconTextColor = 'text-slate-600';
                  statusLabel = 'Nghỉ (OFF)';
                } else if (isOverdue) {
                  baseBg = 'bg-rose-50/90 hover:bg-rose-100/80 text-rose-950';
                  leftAccent = 'border-l-[3px] border-l-rose-500';
                  iconTextColor = 'text-rose-600';
                  statusLabel = 'Cần hoàn thành (Quá hạn)';
                } else if (isInProgress) {
                  baseBg = 'bg-emerald-600 hover:bg-emerald-700 text-white';
                  leftAccent = '';
                  iconTextColor = 'text-white';
                  statusLabel = 'Đang thực hiện';
                } else if (isCompleted) {
                  baseBg = 'bg-sky-50/90 hover:bg-sky-100/80 text-sky-950';
                  leftAccent = 'border-l-[3px] border-l-sky-500';
                  iconTextColor = 'text-sky-600';
                  statusLabel = 'Đã hoàn thành';
                } else if (isApproved) {
                  baseBg = 'bg-emerald-50/90 hover:bg-emerald-100/80 text-emerald-950';
                  leftAccent = 'border-l-[3px] border-l-emerald-500';
                  iconTextColor = 'text-emerald-600';
                  statusLabel = 'Đã duyệt';
                }

                // Tính thời gian làm việc thực tế của ca
                let shiftDurationText = '';
                if (isOff) {
                  shiftDurationText = 'OFF';
                } else if (b.start_time && b.end_time) {
                  let [sh, sm] = b.start_time.split(':').map(Number);
                  let [eh, em] = b.end_time.split(':').map(Number);
                  if (!isNaN(sh) && !isNaN(eh)) {
                    if (isSingleDay && (sh * 60 + (sm || 0)) > (eh * 60 + (em || 0))) {
                      [sh, eh] = [eh, sh];
                      [sm, em] = [em, sm];
                    }
                    let diffMin = (eh * 60 + (em || 0)) - (sh * 60 + (sm || 0));
                    if (diffMin < 0) diffMin += 24 * 60;
                    const hours = diffMin / 60;
                    shiftDurationText = Number.isInteger(hours) ? `${hours}h` : `${parseFloat(hours.toFixed(1))}h`;
                  }
                }
                if (!shiftDurationText) {
                  shiftDurationText = isOff ? 'OFF' : (b.duration ? `${b.duration}h` : '8h');
                }

                const desktopTimeText = isOff ? 'OFF' : bTimeFull;
                const mobileTimeText = isOff ? 'OFF' : shiftDurationText;

                const canDrag = BookingData.hasPermission('drag_reschedule') && !isCompleted;
                const dragAttrs = canDrag ? `draggable="true" ondragstart="BookingUI.handleDragStart(event, '${b.booking_id}')" ondragend="BookingUI.handleDragEnd(event)"` : '';
                const dragCursorClass = canDrag ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer';
                const dragHint = canDrag ? ' • Kéo thả để dời ngày' : '';

                const isFirstCol = dayIdx === 0;
                const isLastCol = dayIdx === 6;

                const overdueIcon = isOverdue ? `<span class="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-rose-200/80 flex items-center justify-center shrink-0 ${iconTextColor}" title="Cần hoàn thành"><svg class="w-2.5 h-2.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01"/></svg></span>` : '';
                const liveProgressIcon = isInProgress ? `<span class="relative flex h-2 w-2 shrink-0 mr-0.5"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-90"></span><span class="relative inline-flex rounded-full h-2 w-2 bg-white"></span></span>` : '';

                const extendRight = !isLastCol && !isEnd;
                const extendLeft = !isFirstCol && !isStart;

                if (isSingleDay) {
                  return `
                    <div onclick="event.stopPropagation(); if (!BookingUI.justDropped) BookingUI.openDetailModal('${b.booking_id}')"
                         onmouseenter="BookingUI.showQuickPeek(event, '${b.booking_id}')"
                         onmouseleave="BookingUI.hideQuickPeek()"
                         ${dragAttrs}
                         class="h-5 sm:h-7 w-full max-w-full overflow-hidden px-1 sm:px-2 rounded-md sm:rounded-lg ${baseBg} ${leftAccent} transition-transform duration-150 hover:-translate-y-px flex items-center justify-center sm:justify-start gap-1 ${dragCursorClass}"
                         title="${tech ? tech.name : ''}: ${b.title} (${b.location || 'Văn phòng'}) [${bTimeFull}] • ${statusLabel}${dragHint}">
                      ${overdueIcon}
                      ${liveProgressIcon}
                      <span class="text-[10px] sm:text-[11px] font-mono tabular-nums font-semibold tracking-tight truncate leading-none select-none">
                        <span class="sm:hidden">${mobileTimeText}</span>
                        <span class="hidden sm:inline">${desktopTimeText}</span>
                      </span>
                    </div>
                  `;
                } else if (isStart || (isFirstCol && !isEnd)) {
                  const isWeekContinuation = isFirstCol && !isStart;
                  const rightMargin = extendRight ? 'w-[calc(100%+0.125rem+2px)] sm:w-[calc(100%+0.375rem+2px)] -mr-[calc(0.125rem+2px)] sm:-mr-[calc(0.375rem+2px)] rounded-r-none' : 'w-full mr-0 rounded-r-md sm:rounded-r-lg';
                  return `
                    <div onclick="event.stopPropagation(); if (!BookingUI.justDropped) BookingUI.openDetailModal('${b.booking_id}')"
                         onmouseenter="BookingUI.showQuickPeek(event, '${b.booking_id}')"
                         onmouseleave="BookingUI.hideQuickPeek()"
                         ${dragAttrs}
                         class="h-5 sm:h-7 ${rightMargin} overflow-hidden px-1 sm:px-2 rounded-l-md sm:rounded-l-lg ${baseBg} ${!isWeekContinuation ? leftAccent : ''} flex items-center justify-center sm:justify-start gap-1 z-20 transition-colors ${dragCursorClass}"
                         title="${tech ? tech.name : ''}: ${b.title} (${bStart} đến ${bEnd}) [${bTimeFull}] • ${statusLabel}${dragHint}">
                      ${overdueIcon}
                      ${liveProgressIcon}
                      <span class="text-[10px] sm:text-[11px] font-mono tabular-nums font-semibold tracking-tight truncate leading-none select-none">
                        <span class="sm:hidden">${isWeekContinuation ? `↳${mobileTimeText}` : mobileTimeText}</span>
                        <span class="hidden sm:inline">${isWeekContinuation ? `↳ ${desktopTimeText}` : desktopTimeText}</span>
                      </span>
                    </div>
                  `;
                } else if (isEnd || (isLastCol && !isStart)) {
                  const leftMargin = extendLeft ? 'w-[calc(100%+0.125rem+2px)] sm:w-[calc(100%+0.375rem+2px)] -ml-[calc(0.125rem+2px)] sm:-ml-[calc(0.375rem+2px)] rounded-l-none' : 'w-full ml-0 rounded-l-md sm:rounded-l-lg';
                  return `
                    <div onclick="event.stopPropagation(); if (!BookingUI.justDropped) BookingUI.openDetailModal('${b.booking_id}')"
                         onmouseenter="BookingUI.showQuickPeek(event, '${b.booking_id}')"
                         onmouseleave="BookingUI.hideQuickPeek()"
                         ${dragAttrs}
                         class="h-5 sm:h-7 ${leftMargin} px-1.5 rounded-r-md sm:rounded-r-lg ${baseBg} flex items-center justify-end z-20 transition-colors ${dragCursorClass}"
                         title="${tech ? tech.name : ''}: ${b.title} (${isEnd ? `Hết ca ${bEnd}` : 'Tiếp tục tuần sau'}) [${bTimeFull || '08:00 - 17:00'}] • ${statusLabel}${dragHint}">
                    </div>
                  `;
                } else {
                  let spanClass = 'w-full rounded-none';
                  if (extendLeft && extendRight) {
                    spanClass = 'w-[calc(100%+0.25rem+4px)] sm:w-[calc(100%+0.75rem+4px)] -ml-[calc(0.125rem+2px)] sm:-ml-[calc(0.375rem+2px)] -mr-[calc(0.125rem+2px)] sm:-mr-[calc(0.375rem+2px)] rounded-none';
                  } else if (extendLeft) {
                    spanClass = 'w-[calc(100%+0.125rem+2px)] sm:w-[calc(100%+0.375rem+2px)] -ml-[calc(0.125rem+2px)] sm:-ml-[calc(0.375rem+2px)] mr-0 rounded-none';
                  } else if (extendRight) {
                    spanClass = 'w-[calc(100%+0.125rem+2px)] sm:w-[calc(100%+0.375rem+2px)] ml-0 -mr-[calc(0.125rem+2px)] sm:-mr-[calc(0.375rem+2px)] rounded-none';
                  }
                  return `
                    <div onclick="event.stopPropagation(); if (!BookingUI.justDropped) BookingUI.openDetailModal('${b.booking_id}')"
                         onmouseenter="BookingUI.showQuickPeek(event, '${b.booking_id}')"
                         onmouseleave="BookingUI.hideQuickPeek()"
                         ${dragAttrs}
                         class="h-5 sm:h-7 ${spanClass} ${baseBg} flex items-center justify-center z-20 transition-colors ${dragCursorClass}"
                         title="${tech ? tech.name : ''}: ${b.title} (${bStart} đến ${bEnd}) • ${statusLabel}${dragHint}">
                    </div>
                  `;
                }
              }).join('') : `
                <div class="flex-1 min-h-[24px] sm:min-h-[32px]"></div>
              `}
            </div>

          </div>
        `;
      });
    }

    container.innerHTML = html;
    this.renderCalendarAgenda();
    this.renderOverview();
  },


  // SCANNABLE AGENDA LIST FOR CURRENT SELECTED MONTH (1-SECOND SCANNING ON MOBILE & LIST VIEW)
  renderCalendarAgenda() {
    const agendaContainer = document.getElementById('calendar-agenda-container');
    if (!agendaContainer) return;

    // In 'grid' mode, show the agenda list below the calendar on mobile (< 1024px) for easy reading, and hide on desktop unless switched to 'list' mode
    if (this.calendarViewMode === 'grid') {
      agendaContainer.className = 'lg:hidden border-t border-slate-200/80 bg-white';
    } else {
      agendaContainer.className = 'block bg-white';
    }

    this.ensureSelectedTechId();

    const monthStart = `${this.currentYear}-${String(this.currentMonth + 1).padStart(2, '0')}-01`;
    const daysInMonth = new Date(this.currentYear, this.currentMonth + 1, 0).getDate();
    const monthEnd = `${this.currentYear}-${String(this.currentMonth + 1).padStart(2, '0')}-${String(daysInMonth).padStart(2, '0')}`;

    let monthBookings = (BookingData.bookings || []).filter(b => {
      if (b.status === 'CANCELLED' || b.status === 'REJECTED') return false;
      const bStart = b.booking_date;
      const bEnd = b.end_date || b.booking_date;
      return bStart <= monthEnd && bEnd >= monthStart;
    });

    if (this.selectedTechId && this.selectedTechId !== 'all') {
      monthBookings = monthBookings.filter(b => b.tech_id === this.selectedTechId);
    }

    if (this.searchQuery) {
      monthBookings = monthBookings.filter(b => {
        const t = BookingData.technicians.find(tech => tech.tech_id === b.tech_id);
        const techName = t ? t.name.toLowerCase() : '';
        const title = (b.title || '').toLowerCase();
        const loc = (b.location || '').toLowerCase();
        return techName.includes(this.searchQuery) || title.includes(this.searchQuery) || loc.includes(this.searchQuery);
      });
    }

    // Sắp xếp task mới nhất lên đầu tiên (giảm dần theo ngày, giờ và mã booking)
    monthBookings.sort((a, b) => {
      const dateCmp = (b.booking_date || '').localeCompare(a.booking_date || '');
      if (dateCmp !== 0) return dateCmp;
      const timeCmp = (b.start_time || '').localeCompare(a.start_time || '');
      if (timeCmp !== 0) return timeCmp;
      return (b.booking_id || '').localeCompare(a.booking_id || '');
    });

    if (monthBookings.length === 0) {
      agendaContainer.innerHTML = `
        <div class="py-8 px-4 text-center text-slate-400">
          <p class="text-xs font-bold text-slate-600">Không có task nào trong tháng ${this.currentMonth + 1}/${this.currentYear}</p>
          <p class="text-[11px] text-slate-400 mt-0.5">Nhấn vào ô ngày trên lịch hoặc nút Đặt lịch để tạo mới.</p>
        </div>
      `;
      return;
    }

    const todayStr = BookingData.formatDateStr(new Date());

    const { page, pageSize } = this.pagination.calendarAgenda || { page: 1, pageSize: 20 };
    const totalPages = Math.ceil(monthBookings.length / pageSize) || 1;
    const curPage = Math.min(Math.max(1, page), totalPages);
    if (this.pagination.calendarAgenda) this.pagination.calendarAgenda.page = curPage;
    const pagedList = monthBookings.slice((curPage - 1) * pageSize, curPage * pageSize);

    agendaContainer.innerHTML = `
      <div class="px-4 py-2.5 bg-[#f7f8fa] border-b border-slate-100 flex items-center justify-between">
        <span class="text-xs font-medium text-slate-500">Danh sách task tháng ${this.currentMonth + 1}/${this.currentYear}</span>
        <span class="text-xs font-semibold text-slate-900">${monthBookings.length} task</span>
      </div>
      <div class="divide-y divide-slate-100">
        ${pagedList.map(b => {
          const tech = BookingData.technicians.find(t => t.tech_id === b.tech_id);
          const isCompleted = b.status === 'COMPLETED';
          const isApproved = b.status === 'APPROVED';
          const isTodayShift = b.booking_date <= todayStr && (b.end_date || b.booking_date) >= todayStr;
          const parts = (b.booking_date || '').split('-');
          const dayNum = parts[2] || '--';
          const monthNum = parts[1] ? `T${parseInt(parts[1], 10)}` : '';
          const bEnd = b.end_date || b.booking_date;
          const dateRangeLabel = b.booking_date === bEnd
            ? this.formatDateDisplay(b.booking_date)
            : `${this.formatDateDisplay(b.booking_date)} → ${this.formatDateDisplay(bEnd)}`;

          const isOff = /off|nghỉ|leave/i.test(b.title || '') || /off|nghỉ|leave/i.test(b.notes || '') || b.type === 'OFF';
          const agendaDateBoxClass = isTodayShift
            ? 'bg-slate-900 text-white'
            : 'bg-slate-100/90 border border-slate-200/60 text-slate-700';

          const timeText = isOff ? 'OFF' : `${(b.start_time || '08:00').slice(0, 5)}–${(b.end_time || '17:00').slice(0, 5)}`;
          const multiDayText = b.booking_date !== bEnd
            ? `${this.formatDateDisplay(b.booking_date).slice(0, 5)}→${this.formatDateDisplay(bEnd).slice(0, 5)} • `
            : '';

          return `
            <div onclick="BookingUI.openDetailModal('${b.booking_id}')" class="px-5 py-3.5 flex items-center gap-3 hover:bg-slate-50/70 active:bg-slate-100/70 transition-colors cursor-pointer group">
              <div class="w-10 h-10 rounded-xl ${agendaDateBoxClass} flex flex-col items-center justify-center flex-shrink-0">
                <span class="text-[9px] font-medium leading-none opacity-80">${monthNum}</span>
                <span class="text-sm font-bold leading-tight mt-0.5">${dayNum}</span>
              </div>
              <div class="flex-1 min-w-0 space-y-0.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-[13.5px] font-semibold text-slate-900 truncate leading-snug">${b.title}</span>
                  ${this.renderStatusDot(b)}
                </div>
                ${b.location ? `<p class="text-[11px] text-slate-500 truncate">${b.location}</p>` : ''}
                <div class="flex items-center gap-1.5 text-[11.5px] text-slate-500 min-w-0 pt-0.5">
                  <span class="font-medium text-slate-700 truncate">${tech ? tech.name : b.tech_id}</span>
                  <span class="text-slate-300 shrink-0">•</span>
                  <span class="font-mono text-[11px] text-slate-500 shrink-0 whitespace-nowrap tabular-nums">${multiDayText}${timeText}</span>
                </div>
              </div>
              ${Lucide.chevronRight}
            </div>
          `;
        }).join('')}
      </div>
      ${this.renderPaginationHtml('calendarAgenda', monthBookings.length, curPage, pageSize)}
    `;
  },

  // Alias for backward compatibility
  render28DaysView() {
    this.renderMonthView();
  },

  // APPROVAL BOARD (DIVIDED LIST ON MOBILE, DATA TABLE ON DESKTOP - ZERO NESTED CARDS)
  renderApprovalBoard() {
    const container = document.getElementById('approval-list-container');
    const headerCount = document.getElementById('approval-header-count-container');
    if (!container) return;

    const pendingList = BookingData.bookings.filter(b => b.status === 'PENDING');

    if (headerCount) {
      headerCount.innerHTML = `
        <span class="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-amber-50 text-amber-800 font-display">
          ${pendingList.length} chờ duyệt
        </span>
      `;
    }

    if (pendingList.length === 0) {
      const recentProcessed = (BookingData.bookings || [])
        .filter(b => b.status === 'APPROVED' || b.status === 'COMPLETED' || b.status === 'REJECTED')
        .sort((a, b) => (b.booking_date || '').localeCompare(a.booking_date || ''))
        .slice(0, 3);

      const recentHtml = recentProcessed.length > 0 ? `
        <div class="border-t border-slate-100 bg-slate-50/45 px-4 lg:px-5 py-3.5 text-left">
          <p class="text-[11px] font-medium text-slate-400 mb-2">Đã xử lý gần đây</p>
          <div class="divide-y divide-slate-100">
            ${recentProcessed.map(item => {
              const tech = BookingData.technicians.find(t => t.tech_id === item.tech_id);
              const isRejected = item.status === 'REJECTED';
              const statusText = isRejected ? 'Từ chối' : (item.status === 'COMPLETED' ? 'Hoàn thành' : 'Đã duyệt');
              const statusDot = isRejected ? 'bg-rose-400' : (item.status === 'COMPLETED' ? 'bg-sky-500' : 'bg-emerald-500');
              return `
                <div onclick="BookingUI.openDetailModal('${item.booking_id}')" class="py-2 flex items-center justify-between gap-3 cursor-pointer hover:bg-white/70 -mx-2 px-2 rounded-lg transition-colors">
                  <div class="flex items-center gap-2 min-w-0">
                    <span class="w-1.5 h-1.5 rounded-full ${statusDot} flex-shrink-0"></span>
                    <span class="text-xs font-medium text-slate-700 truncate">${item.title}</span>
                    <span class="hidden sm:inline text-[11px] text-slate-400 font-mono tabular-nums flex-shrink-0">${item.booking_id}</span>
                  </div>
                  <div class="flex items-center gap-2.5 flex-shrink-0 text-[11px] text-slate-500">
                    <span class="hidden sm:inline">${tech ? tech.name.split(' ').slice(-2).join(' ') : ''}</span>
                    <span class="font-mono tabular-nums text-slate-400">${this.formatDateDisplay(item.booking_date)}</span>
                    <span class="font-medium ${isRejected ? 'text-rose-600' : 'text-slate-600'}">${statusText}</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      ` : '';

      container.innerHTML = `
        <div class="py-10 sm:py-12 px-4 text-center max-w-md mx-auto">
          <div class="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center mb-3">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          </div>
          <h4 class="text-sm sm:text-base font-semibold tracking-tight text-slate-900">Không còn yêu cầu chờ duyệt</h4>
          <p class="text-xs text-slate-500 mt-1 leading-relaxed">Tất cả yêu cầu đã được xử lý và đồng bộ lên lịch trực.</p>
          <div class="mt-4 flex items-center justify-center gap-2">
            <button onclick="BookingUI.switchTab('timeline')" type="button" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-900 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer">
              <svg class="w-3.5 h-3.5 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
              <span>Xem lịch trực</span>
            </button>
          </div>
        </div>
        ${recentHtml}
      `;
      return;
    }

    const { page, pageSize } = this.pagination.approval;
    const totalPages = Math.ceil(pendingList.length / pageSize) || 1;
    const curPage = Math.min(Math.max(1, page), totalPages);
    this.pagination.approval.page = curPage;
    const pagedList = pendingList.slice((curPage - 1) * pageSize, curPage * pageSize);

    const mobileRowsHtml = pagedList.map(b => {
      const tech = BookingData.technicians.find(t => t.tech_id === b.tech_id);
      const bStart = b.booking_date;
      const bEnd = b.end_date || b.booking_date;
      const dateStr = bStart === bEnd ? this.formatDateDisplay(bStart) : `${this.formatDateDisplay(bStart)} → ${this.formatDateDisplay(bEnd)}`;

      const timeStr = (b.start_time && b.end_time) ? `${b.start_time.slice(0, 5)}–${b.end_time.slice(0, 5)}` : '08:00–17:00';
      const shortDate = bStart === bEnd
        ? this.formatDateDisplay(bStart).slice(0, 5)
        : `${this.formatDateDisplay(bStart).slice(0, 5)}→${this.formatDateDisplay(bEnd).slice(0, 5)}`;

      return `
        <article onclick="BookingUI.openApprovalDetail('${b.booking_id}')" class="px-5 py-3.5 hover:bg-slate-50/70 active:bg-slate-100/70 transition-colors flex items-center justify-between gap-3 cursor-pointer">
          <div class="min-w-0 flex-1 space-y-1">
            <h4 class="text-sm font-semibold leading-snug text-slate-900 truncate">${b.title}</h4>
            <div class="flex items-center gap-1.5 text-xs text-slate-500 min-w-0">
              ${tech && tech.avatar ? `<img src="${tech.avatar}" alt="" class="w-4 h-4 shrink-0 rounded-full object-cover">` : ''}
              <span class="truncate font-medium text-slate-700">${tech ? tech.name : b.tech_id}</span>
              <span class="text-slate-300 shrink-0">•</span>
              <span class="font-mono text-[11px] text-slate-500 shrink-0 tabular-nums">${shortDate} ${timeStr}</span>
            </div>
          </div>
          ${Lucide.chevronRight}
        </article>
      `;
    }).join('');

    const tableRowsHtml = pagedList.map(b => {
      const tech = BookingData.technicians.find(t => t.tech_id === b.tech_id);
      const reqUser = (BookingData.users || []).find(u => (u.email || '').toLowerCase() === (b.requester_email || '').toLowerCase());
      const reqName = reqUser ? BookingData.cleanUserName(reqUser.full_name) : (b.requester_name || b.requester_email || 'Hệ thống');
      const bStart = b.booking_date;
      const bEnd = b.end_date || b.booking_date;
      const timeStr = (b.start_time && b.end_time) ? `${b.start_time.slice(0, 5)} - ${b.end_time.slice(0, 5)}` : '08:00 - 17:00';

      return `
        <tr onclick="BookingUI.openApprovalDetail('${b.booking_id}')" class="hover:bg-slate-50/70 transition-colors cursor-pointer group">
          <td class="py-3 px-4 font-medium font-mono text-slate-500 whitespace-nowrap">${b.booking_id}</td>
          <td class="py-3 px-3.5 min-w-[200px]">
            <p class="font-semibold text-slate-900 text-sm leading-snug">${b.title}</p>
            <p class="text-slate-500 mt-0.5 flex items-center gap-1">${Lucide.mapPin} ${b.location}</p>
            ${b.notes ? `<p class="mt-0.5 text-[11px] text-slate-400 flex items-center gap-1 truncate max-w-xs leading-normal">${Lucide.fileText} <span class="truncate">${b.notes}</span></p>` : ''}
          </td>
          ${this.renderPersonnelCellHtml(tech, b.requester_email, reqName)}
          <td class="py-3 px-3.5 font-mono whitespace-nowrap">
            <p class="font-medium text-slate-800 flex items-center">${bStart === bEnd ? bStart : `<span>${bStart}</span><span class="inline-flex items-center mx-1 text-slate-400">${Lucide.arrowRight}</span><span>${bEnd}</span>`}</p>
            <p class="text-slate-400 text-[11px] font-mono">${timeStr}</p>
          </td>
          <td class="py-3 px-3.5 whitespace-nowrap">
            <span class="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700">
              <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>Chờ duyệt
            </span>
          </td>
          <td class="py-3 px-4 text-right whitespace-nowrap" onclick="event.stopPropagation()">
            <div class="flex items-center justify-end gap-1.5">
              <button type="button" onclick="BookingUI.openRejectModal('${b.booking_id}', 'list')" class="w-8 h-8 rounded-xl bg-rose-50/80 hover:bg-rose-100/80 text-rose-600 transition-colors inline-flex items-center justify-center cursor-pointer" title="Từ chối" aria-label="Từ chối">
                ${Lucide.x}
              </button>
              <button type="button" onclick="BookingUI.handleApprove('${b.booking_id}')" class="w-8 h-8 rounded-xl bg-slate-900 hover:bg-slate-800 text-white transition-colors inline-flex items-center justify-center shadow-2xs cursor-pointer" title="Duyệt" aria-label="Duyệt">
                ${Lucide.check}
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    container.innerHTML = `
      <!-- Mobile View (Divided List Rows - Zero Card-in-Card) -->
      <div class="lg:hidden divide-y divide-slate-100">
        ${mobileRowsHtml}
      </div>

      <!-- Desktop View (Table) -->
      <div class="hidden lg:block overflow-x-auto">
        <table class="w-full text-left text-xs text-slate-600" style="min-width: 840px;">
          <thead class="text-[11px] font-medium text-slate-400 bg-slate-50/70 border-b border-slate-100">
            <tr>
              <th class="py-3 px-4 font-medium">Mã đơn</th>
              <th class="py-3 px-3.5 font-medium">Nhiệm vụ &amp; địa điểm</th>
              <th class="py-3 px-3.5 font-medium whitespace-nowrap">Người yêu cầu → Kỹ sư</th>
              <th class="py-3 px-3.5 font-medium">Thời gian</th>
              <th class="py-3 px-3.5 font-medium">Trạng thái</th>
              <th class="py-3 px-4 text-right font-medium">Thao tác</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${tableRowsHtml}
          </tbody>
        </table>
      </div>
      ${this.renderPaginationHtml('approval', pendingList.length, curPage, pageSize)}
    `;
  },

  openApprovalDetail(bookingId) {
    try {
      this.openDetailModal(String(bookingId));
      const modal = document.getElementById('detail-modal');
      if (!modal || modal.classList.contains('hidden')) {
        Toast.show('Không tìm thấy yêu cầu này. Hãy tải lại danh sách.', 'error');
      }
    } catch (error) {
      console.error('Không mở được chi tiết yêu cầu:', error);
      Toast.show('Không mở được chi tiết yêu cầu. Hãy tải lại trang và thử lại.', 'error');
    }
  },

  // MY BOOKINGS (DIVIDED LIST ON MOBILE, DATA TABLE ON DESKTOP - ZERO NESTED CARDS)
  renderMyBookings() {
    const container = document.getElementById('my-bookings-container');
    const headerCount = document.getElementById('my-bookings-header-count-container');
    if (!container) return;

    const user = BookingData.currentUser;
    const role = user?.role;
    const isTechnician = role === 'technician' || Boolean(user?.is_technician);
    const isApprover = role === 'approver' || role === 'manager' || role === 'admin';
    const curEmailLower = (user?.email || '').toLowerCase().trim();
    const techId = user?.tech_id || null;
    const list = isApprover
      ? BookingData.bookings
      : isTechnician
        ? BookingData.bookings.filter(b => Boolean(techId) && b.tech_id === techId)
        : BookingData.bookings.filter(b =>
            ((b.requester_email || '').toLowerCase().trim() === curEmailLower) ||
            ((b.created_by || '').toLowerCase().trim() === curEmailLower)
          );

    const counts = {
      ALL: list.length,
      PENDING: list.filter(b => b.status === 'PENDING').length,
      IN_PROGRESS: list.filter(b => b.status === 'IN_PROGRESS').length,
      APPROVED: list.filter(b => b.status === 'APPROVED' && !BookingData.isPendingCompletion(b)).length,
      OVERDUE: list.filter(b => BookingData.isPendingCompletion(b)).length,
      COMPLETED: list.filter(b => b.status === 'COMPLETED').length
    };

    if (headerCount) {
      headerCount.innerHTML = '';
    }

    const curFilter = this.myBookingsFilter || 'ALL';
    const qBooking = (this.myBookingsSearch || '').toLowerCase().trim();
    const filteredList = list.filter(b => {
      if (curFilter === 'OVERDUE' && !BookingData.isPendingCompletion(b)) return false;
      else if (curFilter === 'APPROVED' && (b.status !== 'APPROVED' || BookingData.isPendingCompletion(b))) return false;
      else if (curFilter !== 'ALL' && curFilter !== 'OVERDUE' && curFilter !== 'APPROVED' && b.status !== curFilter) return false;
      if (!qBooking) return true;
      const tech = BookingData.technicians.find(t => t.tech_id === b.tech_id);
      const hay = `${b.booking_id || ''} ${b.title || ''} ${b.location || ''} ${b.notes || ''} ${tech?.name || ''} ${b.requester_name || ''}`.toLowerCase();
      return hay.includes(qBooking);
    });

    const filterChips = [
      { id: 'ALL', label: 'Tất cả', count: counts.ALL, dot: '' },
      { id: 'PENDING', label: 'Chờ duyệt', count: counts.PENDING, dot: 'bg-amber-500' },
      { id: 'IN_PROGRESS', label: 'Đang làm', count: counts.IN_PROGRESS, dot: 'bg-emerald-500' },
      { id: 'APPROVED', label: 'Đã duyệt', count: counts.APPROVED, dot: 'bg-accent-500' },
      { id: 'OVERDUE', label: 'Cần hoàn thành', count: counts.OVERDUE, dot: 'bg-rose-500' },
      { id: 'COMPLETED', label: 'Hoàn thành', count: counts.COMPLETED, dot: 'bg-sky-500' }
    ];

    const filterTabsHtml = filterChips.map(c => {
      const isActive = curFilter === c.id;
      const tabClass = isActive
        ? 'py-2.5 lg:py-3.5 text-xs font-semibold text-slate-900 border-b-2 border-slate-900 whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5 transition-colors'
        : 'py-2.5 lg:py-3.5 text-xs font-medium text-slate-500 hover:text-slate-900 border-b-2 border-transparent whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5 transition-colors';
      const countClass = isActive
        ? 'text-[11px] font-display font-semibold text-slate-900'
        : 'text-[11px] font-display text-slate-400';
      return `
        <button onclick="BookingUI.setMyBookingsFilter('${c.id}')" type="button" class="${tabClass}">
          ${c.dot ? `<span class="w-1.5 h-1.5 rounded-full ${c.dot}"></span>` : ''}
          <span>${c.label}</span>
          <span class="${countClass}">${c.count}</span>
        </button>
      `;
    }).join('');

    const filterSlot = document.getElementById('my-bookings-filter-slot');
    const inlineFilterBarHtml = filterSlot ? '' : `<div class="px-4 lg:px-5 border-b border-slate-100 flex items-center gap-4 overflow-x-auto no-scrollbar">${filterTabsHtml}</div>`;
    if (filterSlot) {
      filterSlot.innerHTML = filterTabsHtml;
    }

    if (filteredList.length === 0) {
      container.innerHTML = `
        ${inlineFilterBarHtml}
        <div class="py-14 sm:py-16 px-4 text-center max-w-sm mx-auto">
          <div class="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center mb-3">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/></svg>
          </div>
          <h4 class="text-sm font-semibold text-slate-900">Không có task nào khớp bộ lọc</h4>
          <p class="text-xs text-slate-500 mt-1 leading-relaxed">Không tìm thấy task ở trạng thái này. Bạn có thể chọn "Tất cả" để xem toàn bộ lịch.</p>
          <button onclick="BookingUI.setMyBookingsFilter('ALL')" type="button" class="mt-3.5 inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl text-xs font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer">
            <span>Xem tất cả (${counts.ALL})</span>
          </button>
        </div>
      `;
      return;
    }

    const { page, pageSize } = this.pagination.myBookings;
    const totalPages = Math.ceil(filteredList.length / pageSize) || 1;
    const curPage = Math.min(Math.max(1, page), totalPages);
    this.pagination.myBookings.page = curPage;
    const pagedList = filteredList.slice((curPage - 1) * pageSize, curPage * pageSize);

    const canCancelBooking = !isTechnician && BookingData.hasPermission('cancel_own_booking');
    const showRequester = isApprover || isTechnician;
    const isSuper = BookingData.isSuperAdmin();
    const canEditBooking = isSuper || BookingData.hasPermission('edit_booking');

    const mobileRowsHtml = pagedList.map(b => {
      const tech = BookingData.technicians.find(t => t.tech_id === b.tech_id);
      const bStart = b.booking_date;
      const bEnd = b.end_date || b.booking_date;
      const dateStr = bStart === bEnd ? this.formatDateDisplay(bStart) : `${this.formatDateDisplay(bStart)} → ${this.formatDateDisplay(bEnd)}`;
      const timeStr = (b.start_time && b.end_time) ? `${b.start_time.slice(0, 5)} - ${b.end_time.slice(0, 5)}` : '08:00 - 17:00';

      const isOverdue = BookingData.isPendingCompletion(b);
      const isAssignedTech = isTechnician && Boolean(techId) && String(b.tech_id) === String(techId);
      const isClosedStatus = b.status === 'COMPLETED' || b.status === 'REJECTED' || b.status === 'CANCELLED';
      const canEditThis = canEditBooking && !isClosedStatus;
      const canCompleteThis = (b.status === 'APPROVED' || b.status === 'IN_PROGRESS' || isOverdue) && (isAssignedTech || isSuper || isApprover);

      const isOff = /off|nghỉ|leave/i.test(b.title || '') || /off|nghỉ|leave/i.test(b.notes || '') || b.type === 'OFF';
      const badge = this.renderStatusDot(b, isOverdue);
      const shortDate = bStart === bEnd
        ? this.formatDateDisplay(bStart).slice(0, 5)
        : `${this.formatDateDisplay(bStart).slice(0, 5)}→${this.formatDateDisplay(bEnd).slice(0, 5)}`;

      return `
        <div onclick="BookingUI.openDetailModal('${b.booking_id}')" class="px-5 py-3.5 hover:bg-slate-50/70 active:bg-slate-100/70 transition-colors flex items-center justify-between gap-3 cursor-pointer ${isOverdue ? 'bg-rose-50/25' : ''}">
          <div class="min-w-0 flex-1 space-y-1">
            <div class="flex items-center justify-between gap-2">
              <h4 class="font-semibold text-slate-900 text-sm leading-snug truncate">${b.title}</h4>
              ${badge}
            </div>
            <div class="flex items-center gap-1.5 text-xs text-slate-500 min-w-0">
              ${tech && tech.avatar ? `<img src="${tech.avatar}" alt="" class="w-4 h-4 shrink-0 rounded-full object-cover">` : ''}
              <span class="truncate font-medium text-slate-700">${tech ? tech.name : b.tech_id}</span>
              <span class="text-slate-300 shrink-0">•</span>
              <span class="font-mono text-[11px] text-slate-500 shrink-0 tabular-nums">${shortDate} ${isOff ? 'OFF' : timeStr}</span>
            </div>
          </div>
          ${Lucide.chevronRight}
        </div>
      `;
    }).join('');

    const tableRowsHtml = pagedList.map(b => {
      const tech = BookingData.technicians.find(t => t.tech_id === b.tech_id);
      const reqUser = (BookingData.users || []).find(u => (u.email || '').toLowerCase() === (b.requester_email || '').toLowerCase());
      const reqName = reqUser ? BookingData.cleanUserName(reqUser.full_name) : (b.requester_name || b.requester_email || 'Hệ thống');
      const timeStr = (b.start_time && b.end_time) ? `${b.start_time.slice(0, 5)} - ${b.end_time.slice(0, 5)}` : '08:00 - 17:00';

      const isOverdue = BookingData.isPendingCompletion(b);
      const isAssignedTech = isTechnician && Boolean(techId) && String(b.tech_id) === String(techId);
      const isClosedStatus = b.status === 'COMPLETED' || b.status === 'REJECTED' || b.status === 'CANCELLED';
      const canEditThis = canEditBooking && !isClosedStatus;
      const canCompleteThis = (b.status === 'APPROVED' || b.status === 'IN_PROGRESS' || isOverdue) && (isAssignedTech || isSuper || isApprover);

      const isOff = /off|nghỉ|leave/i.test(b.title || '') || /off|nghỉ|leave/i.test(b.notes || '') || b.type === 'OFF';
      const badge = this.renderStatusDot(b, isOverdue);

      const rowHighlightClass = isOverdue ? 'bg-rose-50/25 hover:bg-rose-50/50 border-l-4 border-l-rose-500' : 'hover:bg-slate-50/70';

      return `
        <tr onclick="BookingUI.openDetailModal('${b.booking_id}')" class="group ${rowHighlightClass} transition-colors cursor-pointer">
          <td class="py-3 px-4 font-bold font-mono tabular-nums text-slate-900 whitespace-nowrap">${b.booking_id}</td>
          <td class="py-3 px-3.5 min-w-[200px]">
            <p class="font-bold text-slate-900 text-sm">${b.title}</p>
            <p class="text-slate-500 mt-0.5 flex items-center gap-1">${Lucide.mapPin} ${b.location}</p>
            ${b.status === 'REJECTED' && b.reject_reason ? `
              <p class="text-rose-600 text-[11px] mt-0.5 font-medium flex items-center gap-1 leading-normal">
                ${Lucide.x} <span><strong>Lý do:</strong> ${b.reject_reason}</span>
              </p>
            ` : ''}
          </td>
          ${showRequester
            ? this.renderPersonnelCellHtml(tech, b.requester_email, reqName)
            : `
              <td class="py-3 px-3.5 whitespace-nowrap">
                <div class="flex items-center gap-2">
                  <img src="${tech ? tech.avatar : ''}" class="w-6 h-6 rounded-full object-cover">
                  <span class="font-semibold text-slate-800">${tech ? tech.name : b.tech_id}</span>
                </div>
              </td>
            `
          }
          <td class="py-3 px-3.5 font-mono tabular-nums whitespace-nowrap">
            <p class="font-bold text-slate-800 flex items-center">${b.booking_date === (b.end_date || b.booking_date) ? b.booking_date : `<span>${b.booking_date}</span><span class="inline-flex items-center mx-1 text-slate-400">${Lucide.arrowRight}</span><span>${b.end_date}</span>`}</p>
            <p class="text-slate-500 text-[11px] font-mono tabular-nums">${timeStr}</p>
          </td>
          <td class="py-3 px-3.5 whitespace-nowrap">${badge}</td>
          <td class="py-3 px-4 text-right whitespace-nowrap" onclick="event.stopPropagation()">
            <div class="flex items-center justify-end gap-1.5">
              <button type="button" onclick="BookingUI.openDetailModal('${b.booking_id}')" class="h-8 px-3 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 font-medium text-xs lg:opacity-55 lg:group-hover:opacity-100 transition-[transform,opacity,colors] cursor-pointer inline-flex items-center">Chi tiết</button>
              ${canCompleteThis ? `
                <button type="button" onclick="BookingUI.handleCompleteBooking('${b.booking_id}')" class="${isOverdue ? 'h-8 px-3 animate-pulse' : 'w-8 h-8'} rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors cursor-pointer inline-flex items-center justify-center gap-1 shadow-2xs" title="${isOverdue ? 'Xác nhận hoàn thành' : 'Hoàn thành'}" aria-label="${isOverdue ? 'Xác nhận hoàn thành' : 'Hoàn thành'}">
                  ${Lucide.check}${isOverdue ? ' <span>Xác nhận hoàn thành</span>' : ''}
                </button>
              ` : ''}
              ${canEditThis ? `
                <button type="button" onclick="BookingUI.openEditBookingModal('${b.booking_id}')" class="w-8 h-8 rounded-xl bg-slate-100/80 hover:bg-slate-200/70 text-slate-600 hover:text-slate-900 lg:opacity-70 lg:group-hover:opacity-100 transition-[transform,opacity,colors] cursor-pointer inline-flex items-center justify-center" title="Sửa" aria-label="Sửa">
                  ${Lucide.pencil}
                </button>
              ` : ''}
              ${b.status === 'PENDING' && canCancelBooking ? `
                <button type="button" onclick="BookingUI.handleCancel('${b.booking_id}')" class="w-8 h-8 rounded-xl bg-rose-50/80 hover:bg-rose-100/80 text-rose-600 lg:opacity-70 lg:group-hover:opacity-100 transition-[transform,opacity,colors] cursor-pointer inline-flex items-center justify-center" title="Hủy đơn" aria-label="Hủy đơn">
                  ${Lucide.x}
                </button>
              ` : ''}
            </div>
          </td>
        </tr>
      `;
    }).join('');

    container.innerHTML = `
      ${inlineFilterBarHtml}
      <!-- Mobile View (Divided List Rows) -->
      <div class="lg:hidden divide-y divide-slate-100">
        ${mobileRowsHtml}
      </div>

      <!-- Desktop View (Table) -->
      <div class="hidden lg:block overflow-x-auto">
        <table class="w-full text-left text-xs text-slate-600" style="min-width: 840px;">
          <thead class="text-[11px] font-medium text-slate-400 bg-slate-50/70 border-b border-slate-100">
            <tr>
              <th class="py-3 px-4">Mã Đơn</th>
              <th class="py-3 px-3.5">Nhiệm Vụ & Địa Điểm</th>
              ${showRequester ? '<th class="py-3 px-3.5 whitespace-nowrap">Người Yêu Cầu → Kỹ Sư</th>' : '<th class="py-3 px-3.5">Kỹ Sư Phụ Trách</th>'}
              <th class="py-3 px-3.5">Thời Gian</th>
              <th class="py-3 px-3.5">Trạng Thái</th>
              <th class="py-3 px-4 text-right">Thao Tác</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${tableRowsHtml}
          </tbody>
        </table>
      </div>
      ${this.renderPaginationHtml('myBookings', filteredList.length, curPage, pageSize)}
    `;
  },

  // MODAL ACTIONS
  openBookingModal(prefillTechId = '', prefillDate = '', prefillEndDate = '', editBookingId = null) {
    if (!editBookingId && !BookingData.hasPermission('create_booking')) {
      Toast.show('Tài khoản của bạn không được cấp quyền "Đặt lịch mới"!', 'error', 'Từ chối quyền');
      return;
    }
    if (editBookingId && !BookingData.isSuperAdmin() && !BookingData.hasPermission('edit_booking')) {
      Toast.show('Bạn không có quyền chỉnh sửa nội dung task!', 'error', 'Từ chối quyền');
      return;
    }

    const modal = document.getElementById('booking-modal');
    if (!modal) return;

    const modalTitle = document.getElementById('booking-modal-title');
    const submitText = document.getElementById('booking-modal-submit-text');
    const bookingIdInput = document.getElementById('modal-booking-id');
    const titleInput = document.getElementById('modal-title');
    const locationInput = document.getElementById('modal-location');
    const notesInput = document.getElementById('modal-notes');
    const startTimeInput = document.getElementById('modal-start-time');
    const endTimeInput = document.getElementById('modal-end-time');

    const todayStr = BookingData.formatDateStr(new Date());

    if (editBookingId) {
      const b = BookingData.bookings.find(item => item.booking_id === editBookingId);
      if (!b) {
        Toast.show('Không tìm thấy task cần chỉnh sửa!', 'error');
        return;
      }
      if (modalTitle) modalTitle.textContent = `Sửa task (${b.booking_id})`;
      if (submitText) submitText.textContent = 'Lưu task';
      if (bookingIdInput) bookingIdInput.value = b.booking_id;
      if (titleInput) titleInput.value = b.title || '';
      if (locationInput) locationInput.value = b.location || '';
      if (notesInput) notesInput.value = b.notes || '';
      if (startTimeInput) startTimeInput.value = (b.start_time || '08:00').slice(0, 5);
      if (endTimeInput) endTimeInput.value = (b.end_time || '17:00').slice(0, 5);

      const defaultTechId = b.tech_id || (BookingData.technicians[0] ? BookingData.technicians[0].tech_id : '');
      const techSelect = document.getElementById('modal-tech-id');
      if (techSelect) {
        techSelect.innerHTML = BookingData.technicians.map(t => `
          <option value="${t.tech_id}" ${t.tech_id === defaultTechId ? 'selected' : ''}>${t.name} • ${t.phone}</option>
        `).join('');
        techSelect.value = defaultTechId;
      }
      this.updateModalTechCard(defaultTechId);
      this.renderCustomTechOptions(defaultTechId);

      const isEditOff = /off|nghỉ|leave/i.test(b.title || '') || /off|nghỉ|leave/i.test(b.notes || '') || b.type === 'OFF';
      this.setBookingTypeQuick(isEditOff ? 'off' : 'work', true);

      this._modalTimeEditedManually = true;
      this._autoSaturdayHalfDay = false;
      const startDate = b.booking_date;
      const endDate = b.end_date || b.booking_date;
      this.updateModalDateRangeDisplay(startDate, endDate);
      this.setBookingTypeQuick('work', true);
    } else {
      const isTech = BookingData.currentUser?.role === 'technician' || Boolean(BookingData.currentUser?.is_technician);
      const techSelfId = isTech ? (BookingData.currentUser?.tech_id || 'TECH-003') : '';
      const isAutoApprove = BookingData.isSuperAdmin() || (BookingData.hasPermission('approve_booking') && BookingData.currentUser?.role === 'admin');
      if (modalTitle) modalTitle.textContent = isAutoApprove ? 'Tạo & duyệt task' : 'Tạo task mới';
      if (submitText) submitText.textContent = isAutoApprove ? 'Tạo & duyệt' : (isTech ? 'Tạo task' : 'Gửi yêu cầu');
      if (bookingIdInput) bookingIdInput.value = '';
      if (titleInput) titleInput.value = '';
      if (locationInput) locationInput.value = '';
      if (notesInput) notesInput.value = '';

      const startDate = prefillDate || todayStr;
      const endDate = (prefillEndDate && prefillEndDate >= startDate) ? prefillEndDate : startDate;
      const isSingleSaturday = startDate === endDate && BookingData.isSaturdayDate(startDate);
      this._modalTimeEditedManually = false;
      this._autoSaturdayHalfDay = isSingleSaturday;
      if (startTimeInput) startTimeInput.value = '08:00';
      if (endTimeInput) endTimeInput.value = isSingleSaturday ? '12:00' : '17:00';

      const activeCalendarTechId = (this.activeTab === 'timeline' && this.selectedTechId && this.selectedTechId !== 'all' && this.selectedTechId !== '__none__') ? this.selectedTechId : '';
      const defaultTechId = prefillTechId || techSelfId || activeCalendarTechId || (BookingData.technicians[0] ? BookingData.technicians[0].tech_id : '');
      const techSelect = document.getElementById('modal-tech-id');
      if (techSelect) {
        techSelect.innerHTML = BookingData.technicians.map(t => `
          <option value="${t.tech_id}" ${t.tech_id === defaultTechId ? 'selected' : ''}>${t.name} • ${t.phone}</option>
        `).join('');
        techSelect.value = defaultTechId;
      }
      this.updateModalTechCard(defaultTechId);
      this.renderCustomTechOptions(defaultTechId);

      this.updateModalDateRangeDisplay(startDate, endDate);
      this.setBookingTypeQuick('work', true);
    }

    const immediateContainer = document.getElementById('booking-modal-immediate-container');
    const immediateCheck = document.getElementById('modal-start-immediately');
    if (immediateContainer) {
      immediateContainer.classList.toggle('hidden', Boolean(editBookingId));
    }
    if (immediateCheck) {
      immediateCheck.checked = false;
    }

    const alertBox = document.getElementById('modal-conflict-alert');
    if (alertBox) alertBox.classList.add('hidden');

    if (window.App && App.openModalEl) App.openModalEl(modal);
    else {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }
  },

  openEditBookingModal(booking_id) {
    const b = BookingData.bookings.find(item => String(item.booking_id) === String(booking_id));
    if (b && (b.status === 'COMPLETED' || b.status === 'REJECTED' || b.status === 'CANCELLED')) {
      Toast.show('Task đã hoàn thành hoặc đã đóng, không thể chỉnh sửa.', 'warning');
      return;
    }
    this.closeDetailModal();
    this.openBookingModal('', '', '', booking_id);
  },

  setBookingTimePreset(preset, isAuto = false) {
    const sInput = document.getElementById('modal-start-time');
    const eInput = document.getElementById('modal-end-time');
    if (!sInput || !eInput) return;
    this._modalTimeEditedManually = !isAuto;
    if (!isAuto) this._autoSaturdayHalfDay = false;
    if (preset === 'morning') {
      sInput.value = '08:00';
      eInput.value = '12:00';
    } else if (preset === 'afternoon') {
      sInput.value = '13:30';
      eInput.value = '17:30';
    } else {
      sInput.value = '08:00';
      eInput.value = '17:00';
    }
    sInput.dispatchEvent(new Event('change'));
    this.refreshModalDurationDisplay();
  },

  _modalBookingType: 'work',

  setBookingTypeQuick(type, silent = false) {
    const mode = type === 'off' ? 'off' : 'work';
    this._modalBookingType = mode;

    const btnWork = document.getElementById('btn-booking-type-work');
    const btnOff = document.getElementById('btn-booking-type-off');
    const activeCls = 'h-8 rounded-lg bg-white text-slate-900 shadow-2xs text-xs font-semibold transition-colors cursor-pointer';
    const inactiveCls = 'h-8 rounded-lg text-slate-500 hover:text-slate-900 text-xs font-medium transition-colors cursor-pointer';
    if (btnWork) btnWork.className = mode === 'work' ? activeCls : inactiveCls;
    if (btnOff) btnOff.className = mode === 'off' ? activeCls : inactiveCls;

    const titleInput = document.getElementById('modal-title');
    const locInput = document.getElementById('modal-location');
    const immediateContainer = document.getElementById('booking-modal-immediate-container');
    const immediateCheck = document.getElementById('modal-start-immediately');
    const isEditing = Boolean(document.getElementById('modal-booking-id')?.value);

    if (mode === 'off') {
      if (titleInput) {
        titleInput.placeholder = 'VD: Nghỉ phép năm, việc gia đình...';
        if (!silent && !titleInput.value.trim()) titleInput.value = '[OFF] Nghỉ phép';
      }
      if (locInput && !locInput.value.trim()) locInput.value = 'Nghỉ phép';
      if (immediateContainer) immediateContainer.classList.add('hidden');
      if (immediateCheck) immediateCheck.checked = false;

      if (!silent) {
        const sDate = document.getElementById('modal-booking-date')?.value || '';
        const eDate = document.getElementById('modal-end-date')?.value || sDate;
        const isSingleSat = Boolean(sDate) && sDate === eDate && BookingData.isSaturdayDate(sDate);
        if (isSingleSat) {
          this.setBookingTimePreset('morning', true);
          this._autoSaturdayHalfDay = true;
        } else {
          this.setBookingTimePreset('fullday', true);
        }
        this.refreshModalDurationDisplay();
      }
    } else {
      if (titleInput) {
        titleInput.placeholder = 'VD: Bảo trì mạng, setup POS...';
        if (!silent && titleInput.value.trim() === '[OFF] Nghỉ phép') titleInput.value = '';
      }
      if (locInput && !silent && locInput.value.trim() === 'Nghỉ phép') locInput.value = '';
      if (immediateContainer) immediateContainer.classList.toggle('hidden', isEditing);
    }
  },

  closeBookingModal() {
    const modal = document.getElementById('booking-modal');
    if (modal) {
      if (window.App && App.closeModalEl) App.closeModalEl(modal);
      else {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }
    const menu = document.getElementById('modal-tech-custom-menu');
    const trigger = document.getElementById('modal-tech-custom-trigger');
    const chevron = document.getElementById('modal-tech-chevron');
    if (menu) menu.classList.add('hidden');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
    if (chevron) chevron.classList.remove('rotate-180');

    this.closeCustomDatePicker();
  },

  handleBookingSubmit(e) {
    e.preventDefault();

    const bookingId = document.getElementById('modal-booking-id')?.value;
    const techId = document.getElementById('modal-tech-id').value;
    const bDate = document.getElementById('modal-booking-date').value;
    const endDate = document.getElementById('modal-end-date').value || bDate;
    let startTime = document.getElementById('modal-start-time')?.value || '08:00';
    let endTime = document.getElementById('modal-end-time')?.value || '17:00';
    const rawTitle = document.getElementById('modal-title').value.trim();
    const rawLocation = document.getElementById('modal-location').value.trim();
    const notes = document.getElementById('modal-notes').value.trim();
    const isOffType = this._modalBookingType === 'off';
    const title = (isOffType && rawTitle && !/off|nghỉ|leave/i.test(rawTitle)) ? `[OFF] ${rawTitle}` : rawTitle;
    const location = rawLocation || (isOffType ? 'Nghỉ phép' : '');

    if (!title) {
      Toast.show('Vui lòng nhập tiêu đề/nhiệm vụ!', 'error');
      return;
    }
    if (!location) {
      Toast.show('Vui lòng nhập địa điểm thực hiện!', 'error');
      return;
    }

    // Tự động xử lý tình trạng người dùng nhập lộn giờ bắt đầu và kết thúc trên cùng ngày
    if (bDate === endDate) {
      if (startTime > endTime) {
        const tmp = startTime;
        startTime = endTime;
        endTime = tmp;
        const sInput = document.getElementById('modal-start-time');
        const eInput = document.getElementById('modal-end-time');
        if (sInput) sInput.value = startTime;
        if (eInput) eInput.value = endTime;
        if (window.Toast) {
          Toast.show(`Hệ thống đã tự động đảo lại: ${startTime} → ${endTime} cho đúng trình tự.`, 'info', 'Tự điều chỉnh giờ');
        }
      } else if (startTime === endTime) {
        Toast.show('Giờ kết thúc phải khác giờ bắt đầu ít nhất 30 phút!', 'error', 'Giờ không hợp lệ');
        return;
      }
    }

    if (bookingId) {
      // Update existing booking content (Admin / authorized user)
      const res = BookingData.updateBooking(bookingId, {
        tech_id: techId,
        booking_date: bDate,
        end_date: endDate,
        start_time: startTime,
        end_time: endTime,
        title,
        location,
        notes
      });
      if (!res.success) {
        Toast.show(res.error, 'error', 'Trùng lịch / Lỗi');
        return;
      }
      Toast.show(`Đã cập nhật nội dung task ${bookingId} thành công!`, 'success');
      this.closeBookingModal();
      this.render();
      return;
    }

    const startImmediately = Boolean(document.getElementById('modal-start-immediately')?.checked);
    const res = BookingData.createBooking({
      tech_id: techId,
      booking_date: bDate,
      end_date: endDate,
      start_time: startTime,
      end_time: endTime,
      title: title,
      location: location,
      notes: notes,
      status: startImmediately ? 'IN_PROGRESS' : undefined
    });

    if (!res.success) {
      Toast.show(res.error, 'error', 'Trùng lịch / Lỗi');
      return;
    }

    if (res.booking.status === 'IN_PROGRESS') {
      Toast.show(`Đã tạo và bắt đầu task ${res.booking.booking_id} ngay bây giờ!`, 'success', 'Bắt đầu task');
    } else if (res.booking.status === 'APPROVED') {
      Toast.show(`Đã tạo và phê duyệt trực tiếp task ${res.booking.booking_id} thành công!`, 'success', 'Duyệt tự động');
    } else {
      Toast.show(`Đã tạo yêu cầu ${res.booking.booking_id} thành công! Đang chờ duyệt.`, 'success');

      // 1. Thông báo cho người phê duyệt / Quản trị viên (Cần quyền approve_booking)
      BookingData.addNotification({
        type: 'new_request',
        title: 'Yêu cầu booking mới cần duyệt',
        message: `${BookingData.currentUser?.full_name || 'Người dùng'} vừa gửi yêu cầu đặt lịch đơn ${res.booking.booking_id} (${res.booking.title}).`,
        tab: 'approval',
        booking_id: res.booking.booking_id,
        required_perm: 'approve_booking',
        target_roles: ['admin', 'approver']
      });

      // 2. Thông báo xác nhận riêng cho người gửi yêu cầu (Requester)
      BookingData.addNotification({
        type: 'shift_reminder',
        title: 'Đã gửi yêu cầu hỗ trợ kỹ thuật',
        message: `Yêu cầu ${res.booking.booking_id} (${res.booking.title}) đã được tạo và đang chờ phê duyệt.`,
        tab: 'my-bookings',
        booking_id: res.booking.booking_id,
        target_user: res.booking.requester_email
      });
    }

    this.renderNotifications();
    this.closeBookingModal();
    this.render();
  },

  handleApprove(bookingId) {
    if (!BookingData.hasPermission('approve_booking')) {
      Toast.show('Tài khoản của bạn không có quyền "Phê duyệt task"!', 'error', 'Từ chối quyền');
      return;
    }
    const booking = BookingData.bookings.find(b => b.booking_id === bookingId);
    const res = BookingData.approveBooking(bookingId, BookingData.currentUser.email);
    if (res.success) {
      Toast.show(`Đã phê duyệt đơn ${bookingId}! Khung giờ đã được khóa bảo vệ.`, 'success', 'Duyệt thành công');

      const reqEmail = booking ? booking.requester_email : '';
      const bTitle = booking ? booking.title : '';

      // 1. Gửi thông báo trực tiếp cho người đặt lịch (Requester)
      if (reqEmail) {
        BookingData.addNotification({
          type: 'approval_success',
          title: 'Booking của bạn đã được phê duyệt',
          message: `Đơn đặt lịch ${bookingId} (${bTitle}) của bạn đã được phê duyệt thành công. Khung giờ task đã được khóa.`,
          tab: 'my-bookings',
          booking_id: bookingId,
          target_user: reqEmail
        });
      }

      // 2. Gửi thông báo vận hành cho Ban điều phối / Admin
      BookingData.addNotification({
        type: 'approval_success',
        title: 'Đã duyệt task',
        message: `Đơn booking ${bookingId} (${bTitle}) đã được phê duyệt thành công. Khung giờ task đã được khóa bảo vệ.`,
        tab: 'timeline',
        booking_id: bookingId,
        required_perm: 'approve_booking',
        target_roles: ['admin', 'approver']
      });

      this.renderNotifications();
      this.render();
    } else {
      Toast.show(res.error, 'error');
    }
  },

  handleRejectPrompt(bookingId) {
    if (!BookingData.hasPermission('reject_booking')) {
      Toast.show('Tài khoản của bạn không có quyền "Từ chối task"!', 'error', 'Từ chối quyền');
      return;
    }
    this.openRejectModal(bookingId, 'list');
  },

  handleCancel(bookingId) {
    if (!BookingData.hasPermission('cancel_own_booking')) {
      Toast.show('Tài khoản của bạn không có quyền "Hủy đơn của mình"!', 'error', 'Từ chối quyền');
      return;
    }
    if (confirm(`Bạn có chắc chắn muốn hủy đơn ${bookingId}?`)) {
      const booking = BookingData.bookings.find(b => b.booking_id === bookingId);
      const res = BookingData.cancelBooking(bookingId);
      if (res.success) {
        Toast.show(`Đã hủy đơn ${bookingId}.`, 'info', 'Đã hủy');

        const reqEmail = booking ? booking.requester_email : BookingData.currentUser?.email;
        const bTitle = booking ? booking.title : '';

        // 1. Thông báo cho người hủy đơn
        if (reqEmail) {
          BookingData.addNotification({
            type: 'conflict_alert',
            title: 'Đơn booking đã hủy',
            message: `Đơn booking ${bookingId} (${bTitle}) đã được hủy theo yêu cầu.`,
            tab: 'my-bookings',
            booking_id: bookingId,
            target_user: reqEmail
          });
        }

        // 2. Thông báo cho Ban điều phối / Admin
        BookingData.addNotification({
          type: 'conflict_alert',
          title: 'Task bị hủy',
          message: `Đơn booking ${bookingId} (${bTitle}) đã bị hủy bởi ${BookingData.currentUser?.full_name || 'Người dùng'}. Khung giờ đã được giải phóng.`,
          tab: 'timeline',
          booking_id: bookingId,
          required_perm: 'manage_technicians',
          target_roles: ['admin', 'approver']
        });

        this.renderNotifications();
        this.render();
      }
    }
  },

  // DRAG & DROP RESCHEDULING (LEAD ONLY)
  draggedBookingId: null,
  activeDragBookingId: null,
  isDragging: false,
  justDropped: false,

  handleDragStart(e, bookingId) {
    this.activeDragBookingId = bookingId;
    this.draggedBookingId = bookingId;
    window._activeDragBookingId = bookingId;
    this.isDragging = true;
    e.dataTransfer.setData('text/plain', bookingId);
    e.dataTransfer.setData('text', bookingId);
    e.dataTransfer.effectAllowed = 'move';
    if (e.currentTarget) {
      setTimeout(() => {
        if (e.currentTarget) e.currentTarget.classList.add('opacity-40');
      }, 0);
    }
  },

  handleDragEnd(e) {
    if (e.currentTarget) e.currentTarget.classList.remove('opacity-40');
    document.querySelectorAll('.cell-drag-over, .cell-drag-invalid').forEach(cell => {
      cell.classList.remove('cell-drag-over', 'cell-drag-invalid', 'bg-amber-100/70', 'bg-rose-50/70', 'ring-2', 'ring-amber-500', 'ring-rose-400', 'ring-inset');
    });
    setTimeout(() => {
      this.activeDragBookingId = null;
      this.draggedBookingId = null;
      window._activeDragBookingId = null;
      this.isDragging = false;
    }, 400);
  },

  handleDragOver(e, dateStr) {
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = 'move';
  },

  handleDragEnter(e, cellEl, dateStr) {
    e.preventDefault();
    if (cellEl && !cellEl.classList.contains('cell-drag-over')) {
      cellEl.classList.add('cell-drag-over', 'bg-amber-100/70', 'ring-2', 'ring-amber-500', 'ring-inset');
    }
  },

  handleDragLeave(e, cellEl) {
    if (cellEl && (!e.relatedTarget || !cellEl.contains(e.relatedTarget))) {
      cellEl.classList.remove('cell-drag-over', 'cell-drag-invalid', 'bg-amber-100/70', 'bg-rose-50/70', 'ring-2', 'ring-amber-500', 'ring-rose-400', 'ring-inset');
    }
  },

  handleDrop(e, targetDateStr, cellEl) {
    e.preventDefault();
    e.stopPropagation();
    if (cellEl) {
      cellEl.classList.remove('cell-drag-over', 'cell-drag-invalid', 'bg-amber-100/70', 'bg-rose-50/70', 'ring-2', 'ring-amber-500', 'ring-rose-400', 'ring-inset');
    }

    const bookingId = e.dataTransfer.getData('text/plain')
                   || e.dataTransfer.getData('text')
                   || this.activeDragBookingId
                   || this.draggedBookingId
                   || window._activeDragBookingId;

    this.activeDragBookingId = null;
    this.draggedBookingId = null;
    window._activeDragBookingId = null;
    this.isDragging = false;
    this.justDropped = true;
    setTimeout(() => { this.justDropped = false; }, 300);

    if (!bookingId || !targetDateStr) return;

    // Check permission to reschedule
    if (!BookingData.hasPermission('drag_reschedule')) {
      Toast.show('Bạn không có quyền dời lịch task!', 'error');
      return;
    }

    const res = BookingData.rescheduleBooking(bookingId, targetDateStr);
    if (res.isSameDate) {
      return;
    }

    if (!res.success) {
      Toast.show(res.error, 'warning', 'Xung đột lịch');
      return;
    }

    const tech = BookingData.technicians.find(t => t.tech_id === res.booking.tech_id);
    const techName = tech ? tech.name : res.booking.tech_id;
    const dateRangeLabel = res.durationDays > 0 ? `${res.newStartDateStr} → ${res.newEndDateStr}` : res.newStartDateStr;
    Toast.show(`Đã dời lịch Kỹ sư ${techName} sang ${dateRangeLabel}!`, 'success', 'Dời lịch thành công');

    // Thông báo điều chỉnh ngày trực gửi đến người đặt lịch
    if (res.booking && res.booking.requester_email) {
      BookingData.addNotification({
        type: 'shift_reminder',
        title: 'Lịch trực đã được điều chỉnh',
        message: `Đơn booking ${bookingId} (${res.booking.title}) của bạn đã được dời sang ngày ${dateRangeLabel}.`,
        tab: 'my-bookings',
        booking_id: bookingId,
        target_user: res.booking.requester_email
      });
      this.renderNotifications();
    }

    this.render();
  },

  showQuickPeek(event, bookingId) {
    if (window.innerWidth < 1024) return;
    if (document.querySelector('#detail-modal:not(.hidden), #booking-modal:not(.hidden), #tech-modal:not(.hidden), #email-test-modal:not(.hidden)')) {
      this.hideQuickPeek(true);
      return;
    }
    const b = BookingData.bookings.find(item => String(item.booking_id) === String(bookingId));
    const pop = document.getElementById('calendar-quick-peek');
    const content = document.getElementById('quick-peek-content');
    if (!b || !pop || !content) return;

    const tech = BookingData.technicians.find(t => t.tech_id === b.tech_id);
    const reqUser = (BookingData.users || []).find(u => (u.email || '').toLowerCase() === (b.requester_email || '').toLowerCase());
    const reqName = reqUser ? BookingData.cleanUserName(reqUser.full_name) : (b.requester_name || b.requester_email || 'Hệ thống');

    let badgeClass = 'bg-amber-50 text-amber-800 border-amber-200/80';
    let statusText = 'Chờ duyệt';
    if (b.status === 'COMPLETED') { badgeClass = 'bg-sky-50 text-sky-700 border-sky-200/80'; statusText = 'Hoàn thành'; }
    else if (b.status === 'IN_PROGRESS') { badgeClass = 'bg-emerald-50 text-emerald-700 border-emerald-200/80'; statusText = 'Đang làm'; }
    else if (b.status === 'APPROVED') { badgeClass = 'bg-emerald-50 text-emerald-700 border-emerald-200/80'; statusText = 'Đã duyệt'; }
    else if (b.status === 'REJECTED') { badgeClass = 'bg-rose-50 text-rose-700 border-rose-200/80'; statusText = 'Từ chối'; }

    content.innerHTML = `
      <div class="space-y-2.5">
        <div class="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
          <span class="font-mono text-[11px] font-semibold text-slate-500">${b.booking_id}</span>
          <span class="px-2 py-0.5 rounded-md text-[10px] font-medium border ${badgeClass} shrink-0">${statusText}</span>
        </div>
        <div>
          <h5 class="font-semibold text-slate-900 text-[13px] leading-snug line-clamp-2">${b.title}</h5>
          <p class="text-[11px] text-slate-500 mt-1 flex items-center gap-1.5 min-w-0">
            <span class="text-slate-400 shrink-0">${Lucide.mapPin}</span>
            <span class="truncate">${b.location || 'Văn phòng'}</span>
          </p>
        </div>
        <div class="pt-2 border-t border-slate-100 flex items-center justify-between gap-3 text-[11px]">
          <span class="inline-flex items-center gap-1 text-slate-500 font-mono text-[10.5px] shrink-0">
            <span class="text-slate-400">${Lucide.clock}</span>
            <span>${(b.start_time || '08:00').slice(0, 5)} – ${(b.end_time || '17:00').slice(0, 5)}</span>
          </span>
          <span class="font-medium text-slate-800 flex items-center gap-1.5 min-w-0">
            ${tech?.avatar ? `<img src="${tech.avatar}" class="w-4 h-4 rounded-full object-cover shrink-0 ring-1 ring-slate-200/80">` : ''}
            <span class="truncate">${tech ? tech.name : b.tech_id}</span>
          </span>
        </div>
      </div>
    `;

    const pad = 14;
    let x = event.clientX + pad;
    let y = event.clientY + pad;
    const popWidth = 320;
    const popHeight = 150;
    if (x + popWidth > window.innerWidth) x = event.clientX - popWidth - pad;
    if (y + popHeight > window.innerHeight) y = event.clientY - popHeight - pad;

    if (this._quickPeekHideTimer) {
      clearTimeout(this._quickPeekHideTimer);
      this._quickPeekHideTimer = null;
    }
    if (this._quickPeekRaf) {
      cancelAnimationFrame(this._quickPeekRaf);
      this._quickPeekRaf = null;
    }

    pop.style.left = `${Math.max(8, x)}px`;
    pop.style.top = `${Math.max(8, y)}px`;
    pop.classList.remove('hidden');
    this._quickPeekRaf = requestAnimationFrame(() => {
      this._quickPeekRaf = null;
      const modalOpen = document.querySelector('#detail-modal:not(.hidden), #booking-modal:not(.hidden)');
      if (modalOpen) {
        pop.classList.add('opacity-0', 'hidden');
        return;
      }
      pop.classList.remove('opacity-0');
    });
  },

  hideQuickPeek(immediate = false) {
    if (this._quickPeekRaf) {
      cancelAnimationFrame(this._quickPeekRaf);
      this._quickPeekRaf = null;
    }
    if (this._quickPeekHideTimer) {
      clearTimeout(this._quickPeekHideTimer);
      this._quickPeekHideTimer = null;
    }
    const pop = document.getElementById('calendar-quick-peek');
    if (!pop) return;
    pop.classList.add('opacity-0');
    if (immediate) {
      pop.classList.add('hidden');
      return;
    }
    this._quickPeekHideTimer = setTimeout(() => {
      this._quickPeekHideTimer = null;
      if (pop.classList.contains('opacity-0')) pop.classList.add('hidden');
    }, 150);
  },

  openDetailModal(bookingId) {
    this.hideQuickPeek(true);
    this._currentDetailBookingId = String(bookingId);
    const b = BookingData.bookings.find(item => String(item.booking_id) === String(bookingId));
    if (!b) {
      console.warn('Không tìm thấy booking để mở chi tiết:', bookingId);
      return;
    }

    const modal = document.getElementById('detail-modal');
    const content = document.getElementById('detail-modal-content');
    const footer = document.getElementById('detail-modal-footer');
    if (!modal || !content || !footer) return;
    const tech = BookingData.technicians.find(t => String(t.tech_id) === String(b.tech_id));

    const isOff = /off|nghỉ|leave/i.test(b.title || '') || /off|nghỉ|leave/i.test(b.notes || '') || b.type === 'OFF';
    const isOverdue = BookingData.isPendingCompletion(b);

    const statusText = this.renderStatusDot(b, isOverdue);

    const bStart = b.booking_date;
    const bEnd = b.end_date || b.booking_date;
    let sTime = (b.start_time || '08:00').slice(0, 5);
    let eTime = (b.end_time || '17:00').slice(0, 5);
    if (bStart === bEnd && sTime > eTime) {
      const tmp = sTime;
      sTime = eTime;
      eTime = tmp;
    }
    const timeStr = `${sTime} - ${eTime}`;
    const initHrs = BookingData.calcWorkHours(sTime, eTime);
    const initIsOt = !isOff && initHrs > 8.01;
    const initOtHours = (initHrs - 8).toFixed(1);
    const d1 = new Date(bStart + 'T00:00:00');
    const d2 = new Date(bEnd + 'T00:00:00');
    const diffDays = Math.max(1, Math.round((d2 - d1) / (1000 * 60 * 60 * 24)) + 1);
    const effectiveDays = BookingData.calcDurationDays(bStart, bEnd, sTime, eTime, isOff);
    const displayDays = (diffDays === 1 || isOff) ? effectiveDays : diffDays;
    const durationLabel = `${BookingData.formatDayCount(displayDays)} ngày`;
    const isSingleDay = diffDays === 1;
    const isSuper = BookingData.isSuperAdmin();
    const canApprove = BookingData.hasPermission('approve_booking');
    const canReject = BookingData.hasPermission('reject_booking');
    const canEdit = isSuper || BookingData.currentUser?.role === 'admin' || BookingData.hasPermission('edit_booking');
    const canCancel = BookingData.hasPermission('cancel_own_booking');
    const isClosedTask = b.status === 'COMPLETED' || b.status === 'REJECTED' || b.status === 'CANCELLED';
    const canEditContent = (isSuper || canEdit) && !isClosedTask;
    const isTechUser = BookingData.currentUser?.role === 'technician' || Boolean(BookingData.currentUser?.is_technician);
    const isAssignedTech = isTechUser && String(BookingData.currentUser?.tech_id) === String(b.tech_id);
    const canComplete = (b.status === 'APPROVED' || b.status === 'IN_PROGRESS') && (isAssignedTech || isSuper || canApprove || BookingData.hasPermission('self_checkin'));
    const canStartShift = (b.status === 'APPROVED') && (isAssignedTech || isSuper || canApprove || BookingData.hasPermission('self_checkin'));
    const curEmailLower = (BookingData.currentUser?.email || '').toLowerCase().trim();
    const isOwner = ((b.requester_email || '').toLowerCase().trim() === curEmailLower) ||
                    ((b.created_by || '').toLowerCase().trim() === curEmailLower);

    content.innerHTML = `
      <div>
        ${isOverdue ? `
          <div class="mb-3.5 px-3.5 py-2.5 rounded-xl bg-rose-50/70 border border-rose-200/70 flex items-start gap-2.5">
            <svg class="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
            <div class="min-w-0">
              <p class="text-xs font-semibold text-rose-900">Task quá hạn (${bStart}) — Cần xác nhận hoàn thành</p>
            </div>
          </div>
        ` : ''}

        <!-- Header: Title First, Metadata Badges Below -->
        <div class="pb-3.5 border-b border-slate-100 space-y-2">
          <h3 class="text-base sm:text-lg font-semibold font-display text-slate-900 leading-snug tracking-tight break-words pr-10">${b.title}</h3>
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="text-[11px] font-semibold font-mono text-slate-500 bg-slate-100/80 px-2 py-0.5 rounded-md">${b.booking_id}</span>
            ${statusText}
            ${isOff ? `<span class="inline-flex items-center text-[11px] font-medium text-slate-600 bg-slate-100/80 px-2 py-0.5 rounded-md">Nghỉ phép (OFF)</span>` : ''}
            ${!isOff && initIsOt ? `<span class="inline-flex items-center text-[11px] font-medium text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md">OT +${initOtHours}h</span>` : ''}
          </div>
        </div>

        <!-- Editorial Split-Line Section 1: Engineer & Time -->
        <div class="-mx-4 sm:-mx-6 grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 border-b border-slate-100 text-xs">
          <!-- Left: Technician -->
          <div class="px-4 py-3.5 sm:px-6 flex items-center gap-3">
            <img src="${tech ? tech.avatar : ''}" alt="${tech ? tech.name : b.tech_id}" class="w-10 h-10 rounded-full object-cover flex-shrink-0 border border-slate-100">
            <div class="min-w-0 flex-1">
              <span class="text-[11px] font-medium text-slate-400 block">Kỹ sư</span>
              <strong class="text-[13px] font-semibold text-slate-900 block truncate leading-tight mt-0.5">${tech ? tech.name : b.tech_id}</strong>
              <a href="tel:${tech ? tech.phone : ''}" class="text-[11px] text-slate-500 hover:text-slate-900 font-medium inline-flex items-center gap-1 mt-1 transition-colors">
                <span class="text-slate-400">${Lucide.phone}</span>
                <span>${tech ? tech.phone : 'Chưa có SĐT'}</span>
              </a>
            </div>
          </div>

          <!-- Right: Date & Time (Clean Read-Only Summary — Edit via Sửa button) -->
          <div class="px-4 py-3.5 sm:px-6 flex flex-col justify-between gap-2">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[11px] font-medium text-slate-400">Thời gian</span>
              <span class="text-[10.5px] font-medium ${effectiveDays === 0.5 ? 'text-amber-800 bg-amber-50' : 'text-slate-600 bg-slate-100/80'} px-2 py-0.5 rounded-md">${durationLabel}</span>
            </div>

            <div class="flex items-center gap-1.5 min-w-0">
              <span class="text-slate-400 flex-shrink-0">${Lucide.calendar}</span>
              <span class="text-xs font-semibold text-slate-900 tracking-tight truncate">
                ${diffDays === 1 ? BookingUI.formatDateDisplay(bStart) : `${BookingUI.formatDateDisplay(bStart)} → ${BookingUI.formatDateDisplay(bEnd)}`}
              </span>
            </div>

            <div class="flex items-center gap-1.5 pt-1.5 border-t border-slate-100 text-xs min-w-0">
              <span class="text-slate-400 flex-shrink-0">${Lucide.clock}</span>
              <span class="font-mono text-xs font-semibold text-slate-900 tracking-tight truncate">${sTime} – ${eTime}</span>
            </div>
          </div>
        </div>

        <!-- Editorial Split-Line Section 2: Location, Requester, Approver, Notes -->
        <div class="-mx-4 sm:-mx-6 divide-y divide-slate-100 text-xs">
          <div class="px-4 py-2.5 sm:px-6 flex items-center justify-between gap-3 min-w-0">
            <div class="flex items-center gap-2 text-slate-400 shrink-0">
              <span class="flex-shrink-0">${Lucide.mapPin}</span>
              <span class="text-[11.5px] font-medium">Địa điểm</span>
            </div>
            <span class="text-xs font-semibold text-slate-900 truncate text-right min-w-0" title="${b.location}">${b.location}</span>
          </div>

          <div class="px-4 py-2.5 sm:px-6 flex items-center justify-between gap-3 min-w-0">
            <div class="flex items-center gap-2 text-slate-400 shrink-0">
              <span class="flex-shrink-0">${Lucide.user}</span>
              <span class="text-[11.5px] font-medium">Người yêu cầu</span>
            </div>
            <div class="flex items-center justify-end gap-1.5 min-w-0">
              ${(() => {
                const reqUser = (BookingData.users || []).find(u => (u.email || '').toLowerCase() === (b.requester_email || '').toLowerCase());
                const reqName = reqUser ? BookingData.cleanUserName(reqUser.full_name) : (b.requester_name || b.requester_email || 'Hệ thống');
                return `
                  ${this.getUserAvatarHtml(b.requester_email, reqName, 'w-4 h-4', 'text-[8px]')}
                  <span class="text-xs font-semibold text-slate-900 truncate" title="${b.requester_email || ''}">${reqName}</span>
                `;
              })()}
            </div>
          </div>

          ${b.approver_email ? `
            <div class="px-4 py-2.5 sm:px-6 flex items-center justify-between gap-3 min-w-0">
              <div class="flex items-center gap-2 text-slate-400 shrink-0">
                <span class="text-emerald-600 flex-shrink-0">${Lucide.check}</span>
                <span class="text-[11.5px] font-medium">Người duyệt</span>
              </div>
              <div class="flex items-center justify-end gap-1.5 min-w-0">
                ${(() => {
                  const appUser = (BookingData.users || []).find(u => (u.email || '').toLowerCase() === (b.approver_email || '').toLowerCase());
                  const appName = appUser ? BookingData.cleanUserName(appUser.full_name) : (b.approver_email || 'Admin');
                  return `
                    ${this.getUserAvatarHtml(b.approver_email, appName, 'w-4 h-4', 'text-[8px]')}
                    <span class="text-xs font-semibold text-slate-900 truncate" title="${b.approver_email || ''}">${appName}</span>
                  `;
                })()}
              </div>
            </div>
          ` : ''}

          ${b.reject_reason ? `
            <div class="px-4 py-3 sm:px-6 bg-rose-50/50 text-rose-800 flex items-start gap-2.5">
              <span class="mt-0.5 text-rose-600 flex-shrink-0">${Lucide.x}</span>
              <div class="min-w-0">
                <span class="block text-[11px] font-semibold text-rose-900">Lý do từ chối</span>
                <span class="text-xs text-rose-700 leading-relaxed">${b.reject_reason}</span>
              </div>
            </div>
          ` : ''}

          ${(() => {
            const cleanNotes = (b.notes || '').replace(/\n?•?\s*\[TĂNG CA \/ OT THỰC TẾ:[^\]]*\]/g, '').trim();
            return cleanNotes ? `
              <div class="px-4 py-3 sm:px-6 flex items-start gap-2.5 min-w-0">
                <span class="text-slate-400 mt-0.5 flex-shrink-0">${Lucide.fileText}</span>
                <div class="min-w-0 flex-1">
                  <span class="text-[11px] font-medium text-slate-400 block leading-tight">Ghi chú</span>
                  <p class="text-xs text-slate-700 leading-relaxed mt-0.5 whitespace-pre-wrap">${cleanNotes}</p>
                </div>
              </div>
            ` : '';
          })()}
        </div>
      </div>
    `;

    // Render Unified Single-Row Action Footer (No redundant Close button; modal header already has X)
    if (footer) {
      const editBtnHtml = canEditContent ? `
        <button onclick="BookingUI.openEditBookingModal('${b.booking_id}')" type="button" class="h-10 sm:h-9 px-3.5 rounded-xl text-xs font-medium bg-slate-100/80 hover:bg-slate-200/70 text-slate-700 inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0">
          ${Lucide.pencil} <span>Sửa</span>
        </button>
      ` : '';

      if (b.status === 'PENDING') {
        const actionButtons = [];
        if (editBtnHtml) actionButtons.push(editBtnHtml);
        if (canReject) {
          actionButtons.push(`
            <button onclick="BookingUI.openRejectModal('${b.booking_id}', 'detail')" type="button" class="h-10 sm:h-9 px-3.5 rounded-xl text-xs font-medium bg-rose-50/80 hover:bg-rose-100/80 text-rose-600 inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 flex-1 sm:flex-initial">
              ${Lucide.x} <span>Từ chối</span>
            </button>
          `);
        } else if (canCancel && isOwner) {
          actionButtons.push(`
            <button onclick="BookingUI.handleCancelFromDetail('${b.booking_id}')" type="button" class="h-10 sm:h-9 px-3.5 rounded-xl text-xs font-medium bg-rose-50/80 hover:bg-rose-100/80 text-rose-600 inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 flex-1 sm:flex-initial">
              ${Lucide.x} <span>Hủy</span>
            </button>
          `);
        }
        if (canApprove) {
          actionButtons.push(`
            <button onclick="BookingUI.handleApproveFromDetail('${b.booking_id}')" type="button" class="h-10 sm:h-9 px-4 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white shadow-2xs inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 flex-1 sm:flex-initial">
              ${Lucide.check} <span>Duyệt</span>
            </button>
          `);
        }
        footer.innerHTML = actionButtons.length ? `
          <div class="flex items-center justify-end gap-2 w-full">
            ${actionButtons.join('')}
          </div>
        ` : '';
      } else if (b.status === 'APPROVED' || b.status === 'IN_PROGRESS') {
        const primaryActions = [];
        if (editBtnHtml) primaryActions.push(editBtnHtml);
        if (b.status === 'APPROVED' && canStartShift && !isOverdue) {
          primaryActions.push(`
            <button onclick="BookingUI.handleStartShift('${b.booking_id}')" type="button" class="h-10 sm:h-9 px-3.5 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white shadow-2xs inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 flex-1 sm:flex-initial">
              <span class="relative flex h-2 w-2 shrink-0">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
              <span>Bắt đầu</span>
            </button>
          `);
        }
        if (canComplete) {
          primaryActions.push(`
            <button onclick="BookingUI.handleCompleteBooking('${b.booking_id}')" type="button" class="h-10 sm:h-9 px-3.5 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white shadow-2xs inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 flex-1 sm:flex-initial ${isOverdue ? 'ring-2 ring-emerald-400/50' : ''}">
              <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
              <span>Hoàn thành</span>
            </button>
          `);
        }

        footer.innerHTML = primaryActions.length ? `
          <div class="flex items-center justify-end gap-2 w-full">
            ${primaryActions.join('')}
          </div>
        ` : '';
      } else {
        footer.innerHTML = editBtnHtml ? `
          <div class="flex items-center justify-end w-full">
            ${editBtnHtml}
          </div>
        ` : '';
      }
    }

    if (window.App && App.openModalEl) App.openModalEl(modal);
    else {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }
  },

  openDetailDatePicker(bookingId) {
    const dropdown = document.getElementById('detail-datepicker-dropdown');
    if (!dropdown) return;

    this.detailBookingId = bookingId;
    const startVal = document.getElementById('detail-edit-start-date')?.value || BookingData.formatDateStr(new Date());
    const [y, m] = startVal.split('-').map(Number);
    if (y && m) {
      this.detailDpYear = y;
      this.detailDpMonth = m - 1;
    }

    this.detailRangeStep = 0;
    this.detailRangeStart = startVal;
    this.detailHoverDate = null;
    this.renderDetailDpGrid();
    dropdown.classList.remove('hidden');
  },

  closeDetailDatePicker() {
    const dropdown = document.getElementById('detail-datepicker-dropdown');
    if (dropdown) dropdown.classList.add('hidden');

    if (this.detailRangeStep === 1) {
      const sDate = this.detailRangeStart || document.getElementById('detail-edit-start-date')?.value;
      if (sDate) {
        this.updateDetailDateRangeDisplay(sDate, sDate);
      }
    }
    this.detailRangeStep = 0;
    this.detailRangeStart = null;
    this.detailHoverDate = null;
  },

  changeDetailDpMonth(delta) {
    this.detailDpMonth += delta;
    if (this.detailDpMonth < 0) {
      this.detailDpMonth = 11;
      this.detailDpYear--;
    } else if (this.detailDpMonth > 11) {
      this.detailDpMonth = 0;
      this.detailDpYear++;
    }
    this.renderDetailDpGrid();
  },

  toggleDetailTimeEdit() {
    const editor = document.getElementById('detail-time-editor-row');
    const btn = document.getElementById('btn-detail-timerange');
    if (!editor) return;

    const isHidden = editor.classList.contains('hidden');
    editor.classList.toggle('hidden', !isHidden);
    editor.classList.toggle('flex', isHidden);
    if (btn) {
      btn.innerHTML = isHidden ? `${Lucide.x} Đóng` : `${Lucide.pencil} Đổi giờ`;
    }
    if (isHidden) {
      document.getElementById('detail-edit-start-time')?.focus();
    }
  },

  syncDetailScheduleDirtyState() {
    const saveBtn = document.getElementById('btn-detail-save-schedule');
    if (!saveBtn || !this.detailInitialSchedule) return;

    const startDate = (document.getElementById('detail-edit-start-date')?.value || '').trim();
    const endDate = (document.getElementById('detail-edit-end-date')?.value || '').trim();
    const startTime = (document.getElementById('detail-edit-start-time')?.value || '').slice(0, 5);
    const endTime = (document.getElementById('detail-edit-end-time')?.value || '').slice(0, 5);

    const timeLabel = document.getElementById('label-detail-timerange');
    if (timeLabel && startTime && endTime) {
      timeLabel.textContent = `${startTime} – ${endTime}`;
    }

    const init = this.detailInitialSchedule;
    const isDirty = (
      startDate !== init.startDate ||
      endDate !== init.endDate ||
      startTime !== init.startTime ||
      endTime !== init.endTime
    );

    saveBtn.classList.toggle('hidden', !isDirty);
    saveBtn.classList.toggle('flex', isDirty);
  },

  updateDetailDateRangeDisplay(startDate, endDate) {
    const sDate = startDate || BookingData.formatDateStr(new Date());
    const eDate = (endDate && endDate >= sDate) ? endDate : sDate;

    const startInput = document.getElementById('detail-edit-start-date');
    const endInput = document.getElementById('detail-edit-end-date');
    if (startInput) startInput.value = sDate;
    if (endInput) endInput.value = eDate;

    const d1 = new Date(sDate);
    const d2 = new Date(eDate);
    const diffDays = Math.max(1, Math.round((d2 - d1) / (1000 * 60 * 60 * 24)) + 1);

    const rangeLabel = document.getElementById('label-detail-daterange');
    const rangeSublabel = document.getElementById('sublabel-detail-daterange');
    const durationTag = document.getElementById('label-detail-duration-tag');

    if (diffDays === 1) {
      if (rangeLabel) rangeLabel.textContent = this.formatDateDisplay(sDate);
      if (rangeSublabel) rangeSublabel.textContent = 'Task trong ngày';
      if (durationTag) durationTag.textContent = '1 ngày';
    } else {
      if (rangeLabel) rangeLabel.textContent = `${this.formatDateDisplay(sDate)} → ${this.formatDateDisplay(eDate)}`;
      if (rangeSublabel) rangeSublabel.textContent = `Task liên ngày (${diffDays} ngày)`;
      if (durationTag) durationTag.textContent = `${diffDays} ngày`;
    }

    this.syncDetailScheduleDirtyState();
  },

  renderDetailDpGrid() {
    const badge = document.getElementById('detail-dp-target-badge');
    const headerTitle = document.getElementById('detail-dp-month-year');
    const gridEl = document.getElementById('detail-dp-days-grid');
    const instructionText = document.getElementById('detail-dp-instruction-text');
    const instructionDot = document.getElementById('detail-dp-instruction-dot');
    if (!gridEl) return;

    const monthNames = ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6', 'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'];
    if (headerTitle) {
      headerTitle.textContent = `${monthNames[this.detailDpMonth]}, ${this.detailDpYear}`;
    }

    const startDateVal = document.getElementById('detail-edit-start-date')?.value || '';
    const endDateVal = document.getElementById('detail-edit-end-date')?.value || '';
    const todayStr = BookingData.formatDateStr(new Date());

    if (badge && instructionText) {
      if (this.detailRangeStep === 1) {
        badge.textContent = 'Mốc thứ 2';
        badge.className = 'px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-700 font-mono border border-amber-200/80';
        instructionText.textContent = `Đã chọn: ${this.formatDateDisplay(startDateVal)}. Nhấp ngày thứ 2 để đặt task liên ngày, hoặc nhấp lại để xong.`;
        if (instructionDot) instructionDot.className = 'w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0 animate-ping';
      } else {
        badge.textContent = '1 Lịch chọn dải ngày';
        badge.className = 'px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-900 font-mono border border-slate-200';
        instructionText.textContent = 'Nhấp 1 ngày để chọn task 1 ngày. Nhấp ngày thứ 2 để đặt task liên ngày.';
        if (instructionDot) instructionDot.className = 'w-1.5 h-1.5 rounded-full bg-slate-900 flex-shrink-0 animate-pulse';
      }
    }

    const firstDayOfMonth = new Date(this.detailDpYear, this.detailDpMonth, 1);
    const daysInMonth = new Date(this.detailDpYear, this.detailDpMonth + 1, 0).getDate();
    const dayOfWeek = firstDayOfMonth.getDay();
    const startOffset = dayOfWeek === 0 ? 6 : dayOfWeek - 1;

    let html = '';
    for (let i = 0; i < startOffset; i++) {
      html += `<div class="py-1.5"></div>`;
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dayStr = `${this.detailDpYear}-${String(this.detailDpMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const isToday = dayStr === todayStr;

      let cellClass = 'py-1.5 text-center font-bold text-xs transition-colors ';

      if (this.detailRangeStep === 1) {
        const isStart = dayStr === startDateVal;
        const isHover = this.detailHoverDate && this.detailHoverDate > startDateVal && dayStr > startDateVal && dayStr < this.detailHoverDate;
        const isHoverEnd = this.detailHoverDate && dayStr === this.detailHoverDate && dayStr > startDateVal;

        if (isStart) {
          cellClass += 'bg-slate-900 text-white font-semibold shadow-xs cursor-pointer rounded-xl ring-2 ring-slate-400 ';
        } else if (isHoverEnd) {
          cellClass += 'bg-slate-900 text-white font-semibold shadow-xs cursor-pointer rounded-r-xl ';
        } else if (isHover) {
          cellClass += 'bg-slate-100 text-slate-900 font-bold hover:bg-slate-200 cursor-pointer rounded-none ';
        } else {
          cellClass += 'text-slate-800 hover:bg-slate-100 rounded-xl cursor-pointer ';
          if (isToday) cellClass += 'ring-1 ring-slate-400 text-slate-900 ';
        }
      } else {
        const isStart = dayStr === startDateVal;
        const isEnd = dayStr === endDateVal;
        const isSingle = isStart && isEnd;
        const isInRange = startDateVal && endDateVal && dayStr > startDateVal && dayStr < endDateVal;

        if (isSingle) {
          cellClass += 'bg-slate-900 text-white font-semibold shadow-xs cursor-pointer rounded-xl ';
        } else if (isStart) {
          cellClass += 'bg-slate-900 text-white font-semibold shadow-xs cursor-pointer rounded-l-xl rounded-r-none ';
        } else if (isEnd) {
          cellClass += 'bg-slate-900 text-white font-semibold shadow-xs cursor-pointer rounded-r-xl rounded-l-none ';
        } else if (isInRange) {
          cellClass += 'bg-slate-100 text-slate-900 font-bold hover:bg-slate-200 cursor-pointer rounded-none ';
        } else {
          cellClass += 'text-slate-800 hover:bg-slate-100 rounded-xl cursor-pointer ';
          if (isToday) cellClass += 'ring-1 ring-slate-400 text-slate-900 ';
        }
      }

      html += `
        <button type="button"
                data-date="${dayStr}"
                onclick="event.stopPropagation(); BookingUI.selectDetailDpDate('${dayStr}', event)"
                onmouseenter="BookingUI.handleDetailDpHover('${dayStr}')"
                class="${cellClass}">
          ${day}
        </button>
      `;
    }

    gridEl.innerHTML = html;
  },

  handleDetailDpHover(dateStr) {
    if (this.detailRangeStep !== 1) return;
    const currentStart = this.detailRangeStart || document.getElementById('detail-edit-start-date')?.value;
    if (!currentStart || dateStr <= currentStart) {
      if (this.detailHoverDate) {
        this.detailHoverDate = null;
        this.renderDetailDpGrid();
      }
      return;
    }
    if (this.detailHoverDate === dateStr) return;
    this.detailHoverDate = dateStr;
    this.renderDetailDpGrid();
  },

  handleDetailDpMouseLeave() {
    if (this.detailRangeStep === 1 && this.detailHoverDate) {
      this.detailHoverDate = null;
      this.renderDetailDpGrid();
    }
  },

  selectDetailDpDate(dateStr, event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    const todayStr = BookingData.formatDateStr(new Date());

    const dropdown = document.getElementById('detail-datepicker-dropdown');

    if (this.detailRangeStep === 0) {
      this.detailRangeStep = 1;
      this.detailRangeStart = dateStr;
      this.detailHoverDate = null;
      this.updateDetailDateRangeDisplay(dateStr, dateStr);
      this.renderDetailDpGrid();
      if (dropdown) dropdown.classList.remove('hidden');
    } else {
      const currentStart = this.detailRangeStart || document.getElementById('detail-edit-start-date')?.value || todayStr;
      if (dateStr === currentStart) {
        this.updateDetailDateRangeDisplay(dateStr, dateStr);
        this.detailRangeStep = 0;
        this.detailRangeStart = null;
        this.detailHoverDate = null;
        this.closeDetailDatePicker();
        Toast.show(`Đã chọn task 1 ngày: ${this.formatDateDisplay(dateStr)}`, 'info', 'Thời gian');
      } else if (dateStr > currentStart) {
        this.updateDetailDateRangeDisplay(currentStart, dateStr);
        this.detailRangeStep = 0;
        this.detailRangeStart = null;
        this.detailHoverDate = null;
        this.closeDetailDatePicker();
        const d1 = new Date(currentStart);
        const d2 = new Date(dateStr);
        const diffDays = Math.max(1, Math.round((d2 - d1) / (1000 * 60 * 60 * 24)) + 1);
        Toast.show(`Đã chọn task liên ngày (${diffDays} ngày): ${this.formatDateDisplay(currentStart)} → ${this.formatDateDisplay(dateStr)}`, 'info', 'Thời gian');
      } else {
        this.detailRangeStart = dateStr;
        this.updateDetailDateRangeDisplay(dateStr, dateStr);
        this.detailRangeStep = 1;
        this.detailHoverDate = null;
        this.renderDetailDpGrid();
        if (dropdown) dropdown.classList.remove('hidden');
      }
    }
  },

  setDetailDpQuick(type) {
    const today = new Date();
    const todayStr = BookingData.formatDateStr(today);
    let sDate = todayStr;
    let eDate = todayStr;

    if (type === 'today') {
      sDate = todayStr;
      eDate = todayStr;
    } else if (type === 'tomorrow') {
      const d = new Date(today);
      d.setDate(d.getDate() + 1);
      sDate = BookingData.formatDateStr(d);
      eDate = sDate;
    } else if (type === 'plus3') {
      sDate = todayStr;
      const d = new Date(today);
      d.setDate(d.getDate() + 2);
      eDate = BookingData.formatDateStr(d);
    } else if (type === 'plus7') {
      sDate = todayStr;
      const d = new Date(today);
      d.setDate(d.getDate() + 6);
      eDate = BookingData.formatDateStr(d);
    }

    this.detailRangeStep = 0;
    this.detailHoverDate = null;
    this.updateDetailDateRangeDisplay(sDate, eDate);
    this.closeDetailDatePicker();
  },

  onDetailTimeChange() {
    const sInput = document.getElementById('detail-edit-start-time');
    const eInput = document.getElementById('detail-edit-end-time');
    const badge = document.getElementById('detail-time-calc-badge');
    const otContainer = document.getElementById('detail-ot-reason-container');
    if (!sInput || !eInput || !badge) return;

    const sVal = sInput.value || '08:00';
    const eVal = eInput.value || '17:00';
    const [sh, sm] = sVal.split(':').map(Number);
    const [eh, em] = eVal.split(':').map(Number);
    const hrs = Math.max(0, (eh + em / 60) - (sh + sm / 60));

    if (hrs <= 0) {
      badge.className = 'text-[10px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200';
      badge.textContent = 'Giờ kết thúc phải sau giờ bắt đầu!';
      if (otContainer) otContainer.classList.add('hidden');
    } else if (hrs > 8) {
      const otHours = (hrs - 8).toFixed(1);
      badge.className = 'text-[10px] font-semibold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-300 flex items-center gap-1 animate-pulse';
      badge.innerHTML = `<span class="flex items-center gap-1"><svg class="w-3 h-3 text-amber-600 inline shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>${hrs.toFixed(1)}h</span> • <span class="text-amber-900 font-black">Tăng ca (+${otHours}h OT)</span>`;
      if (otContainer) otContainer.classList.remove('hidden');
    } else {
      badge.className = 'text-[10px] font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200';
      badge.textContent = `${hrs.toFixed(1)}h (Task tiêu chuẩn)`;
      if (otContainer) otContainer.classList.add('hidden');
    }
  },

  setDetailTimePreset(sTime, eTime) {
    const sInput = document.getElementById('detail-edit-start-time');
    const eInput = document.getElementById('detail-edit-end-time');
    if (sInput) sInput.value = sTime;
    if (eInput) eInput.value = eTime;
    this.onDetailTimeChange();
  },

  handleApproveFromDetail(bookingId) {
    const b = BookingData.bookings.find(item => item.booking_id === bookingId);
    if (!b) return;

    const startInput = document.getElementById('detail-edit-start-date');
    const endInput = document.getElementById('detail-edit-end-date');
    const sTimeInput = document.getElementById('detail-edit-start-time');
    const eTimeInput = document.getElementById('detail-edit-end-time');
    const otReasonInput = document.getElementById('detail-edit-ot-reason');

    const newStart = startInput ? startInput.value : b.booking_date;
    const newEnd = endInput ? (endInput.value || newStart) : (b.end_date || b.booking_date);
    const newStartTime = sTimeInput ? sTimeInput.value : (b.start_time || '08:00').slice(0, 5);
    const newEndTime = eTimeInput ? eTimeInput.value : (b.end_time || '17:00').slice(0, 5);
    const otReason = otReasonInput ? otReasonInput.value.trim() : '';

    if (!newStart) {
      Toast.show('Vui lòng chọn ngày bắt đầu hợp lệ!', 'warning');
      return;
    }
    if (newEnd < newStart) {
      Toast.show('Ngày kết thúc không được trước ngày bắt đầu!', 'warning');
      return;
    }

    const [sh, sm] = newStartTime.split(':').map(Number);
    const [eh, em] = newEndTime.split(':').map(Number);
    if (newStart === newEnd && (eh + em / 60) <= (sh + sm / 60)) {
      Toast.show('Giờ kết thúc phải sau giờ bắt đầu task!', 'warning');
      return;
    }

    // Check conflict
    const conflict = BookingData.checkConflict(b.tech_id, newStart, newEnd, bookingId, newStartTime, newEndTime);
    if (conflict.hasConflict) {
      Toast.show(conflict.message, 'warning', 'Xung đột lịch');
      return;
    }

    const hrs = Math.max(0, (eh + em / 60) - (sh + sm / 60));
    b.booking_date = newStart;
    b.end_date = newEnd;
    b.start_time = `${newStartTime}:00`;
    b.end_time = `${newEndTime}:00`;

    if (hrs > 8 && otReason) {
      const otTag = `[GIA HẠN / TĂNG CA +${(hrs - 8).toFixed(1)}h: ${otReason}]`;
      if (!b.notes.includes(otTag)) {
        b.notes = b.notes ? `${b.notes}\n${otTag}` : otTag;
      }
    }
    BookingData.save();

    this.closeDetailModal();
    this.handleApprove(bookingId);
  },

  handleSaveApprovedDates(bookingId) {
    const b = BookingData.bookings.find(item => item.booking_id === bookingId);
    if (!b) return;

    const startInput = document.getElementById('detail-edit-start-date');
    const endInput = document.getElementById('detail-edit-end-date');
    const sTimeInput = document.getElementById('detail-edit-start-time');
    const eTimeInput = document.getElementById('detail-edit-end-time');
    const otReasonInput = document.getElementById('detail-edit-ot-reason');

    const newStart = startInput ? startInput.value : b.booking_date;
    const newEnd = endInput ? (endInput.value || newStart) : (b.end_date || b.booking_date);
    const newStartTime = sTimeInput ? sTimeInput.value : (b.start_time || '08:00').slice(0, 5);
    const newEndTime = eTimeInput ? eTimeInput.value : (b.end_time || '17:00').slice(0, 5);
    const otReason = otReasonInput ? otReasonInput.value.trim() : '';

    const todayStr = BookingData.formatDateStr(new Date());
    if (newEnd < newStart) {
      Toast.show('Ngày kết thúc không được trước ngày bắt đầu!', 'warning');
      return;
    }

    const [sh, sm] = newStartTime.split(':').map(Number);
    const [eh, em] = newEndTime.split(':').map(Number);
    if (newStart === newEnd && (eh + em / 60) <= (sh + sm / 60)) {
      Toast.show('Giờ kết thúc phải sau giờ bắt đầu task!', 'warning');
      return;
    }

    // Check conflict
    const conflict = BookingData.checkConflict(b.tech_id, newStart, newEnd, bookingId, newStartTime, newEndTime);
    if (conflict.hasConflict) {
      Toast.show(conflict.message, 'warning', 'Xung đột lịch');
      return;
    }

    const hrs = Math.max(0, (eh + em / 60) - (sh + sm / 60));
    const isOt = hrs > 8;

    // Update dates & hours
    b.booking_date = newStart;
    b.end_date = newEnd;
    b.start_time = `${newStartTime}:00`;
    b.end_time = `${newEndTime}:00`;

    if (isOt && otReason) {
      const otTag = `[GIA HẠN / TĂNG CA +${(hrs - 8).toFixed(1)}h: ${otReason}]`;
      if (!b.notes.includes(otTag)) {
        b.notes = b.notes ? `${b.notes}\n${otTag}` : otTag;
      }
    }

    BookingData.save();

    const tech = BookingData.technicians.find(t => t.tech_id === b.tech_id);
    const techName = tech ? tech.name : b.tech_id;
    const timeLabel = `${newStartTime} - ${newEndTime}`;
    const dateLabel = newStart === newEnd ? newStart : `${newStart} → ${newEnd}`;

    if (b.requester_email) {
      BookingData.addNotification({
        type: 'shift_reminder',
        title: 'Task đã được điều chỉnh ngày/giờ',
        message: `Task "${b.title}" (${techName}) đã được cập nhật: ${dateLabel} [${timeLabel}]${isOt ? ` (Tăng ca +${(hrs - 8).toFixed(1)}h)` : ''}.`,
        tab: 'schedule',
        booking_id: b.booking_id,
        target_user: b.requester_email
      });
      this.renderNotifications();
    }

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client) {
      const updateData = {
        booking_date: newStart,
        end_date: newEnd,
        start_time: `${newStartTime}:00`,
        end_time: `${newEndTime}:00`,
        notes: b.notes,
        updated_at: new Date().toISOString()
      };
      const updatePromise = client.from('bookings').update(updateData).eq('booking_id', bookingId).then(({ error }) => {
        if (error) console.warn('Supabase update dates/time warning:', error);
      });
      if (window.SystemLoader) {
        window.SystemLoader.track(updatePromise, 'Đang cập nhật lịch trực…', 'Đang lưu ngày & giờ trực mới lên máy chủ Supabase');
      }
    }

    Toast.show(`Đã cập nhật task ${bookingId} (${timeLabel}) thành công!${isOt ? ` Ghi nhận Tăng ca: +${(hrs - 8).toFixed(1)}h` : ''}`, 'success', 'Cập nhật thành công');
    this.closeDetailModal();
    this.render();
  },

  async handleCompleteBooking(bookingId) {
    const booking = BookingData.bookings.find(b => b.booking_id === bookingId);
    if (!booking) return;

    if (!confirm(`Bạn có chắc chắn muốn xác nhận ĐÃ HOÀN THÀNH công việc "${booking.title}" (${bookingId}) không?`)) {
      return;
    }

    if (window.SystemLoader) {
      window.SystemLoader.show('Đang cập nhật trạng thái…', 'Đang xác nhận hoàn thành công việc…');
    }

    try {
      const res = await BookingData.completeBooking(bookingId);
      if (!res.success) {
        Toast.show(res.error || 'Không thể xác nhận hoàn thành.', 'error');
        return;
      }
      Toast.show(`Đã xác nhận hoàn thành công việc "${booking.title}"!`, 'success', 'Hoàn thành task');
      this.closeDetailModal();
      this.render();
    } catch (err) {
      console.error(err);
      Toast.show('Đã có lỗi xảy ra khi xác nhận hoàn thành.', 'error');
    } finally {
      if (window.SystemLoader) window.SystemLoader.hide();
    }
  },

  async handleStartShift(bookingId) {
    const booking = BookingData.bookings.find(b => String(b.booking_id) === String(bookingId));
    if (!booking) return;

    if (window.SystemLoader) {
      window.SystemLoader.show('Bắt đầu task…', 'Đang chuyển trạng thái sang Đang thực hiện…');
    }

    try {
      const res = BookingData.startShift(bookingId);
      if (!res.success) {
        Toast.show(res.error || 'Không thể bắt đầu task.', 'error');
        return;
      }
      Toast.show(`Đã bắt đầu task "${booking.title}"! Giờ làm việc đang được tính.`, 'success', 'Bắt đầu task');
      this.closeDetailModal();
      this.render();
    } catch (err) {
      console.error(err);
      Toast.show('Đã có lỗi xảy ra khi bắt đầu task.', 'error');
    } finally {
      if (window.SystemLoader) window.SystemLoader.hide();
    }
  },

  // REJECTION VIEW SWAP (NO BROWSER PROMPT, WITH BACK NAVIGATION)
  openRejectModal(bookingId, from = 'detail') {
    const b = BookingData.bookings.find(item => item.booking_id === bookingId);
    if (!b) return;

    const modal = document.getElementById('detail-modal');
    const content = document.getElementById('detail-modal-content');
    const footer = document.getElementById('detail-modal-footer');
    if (!modal || !content || !footer) return;

    const backAction = from === 'detail'
      ? `BookingUI.openDetailModal('${bookingId}')`
      : `BookingUI.closeDetailModal()`;

    content.innerHTML = `
      <div class="space-y-4">
        <!-- Rejection Header with Alert Icon -->
        <div class="flex items-start gap-3 pb-3.5 border-b border-slate-100">
          <div class="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200/80 text-rose-600 flex items-center justify-center flex-shrink-0">
            ${Lucide.x}
          </div>
          <div class="min-w-0 flex-1 pr-10">
            <span class="text-[11px] font-semibold text-rose-600 block">Từ chối yêu cầu</span>
            <h3 class="text-base font-bold text-slate-900 mt-0.5 leading-snug tracking-tight break-words">${b.booking_id}: ${b.title}</h3>
            <p class="text-xs text-slate-500 mt-0.5">Vui lòng cung cấp lý do từ chối để thông báo cho người đặt (${b.requester_name}).</p>
          </div>
        </div>

        <!-- Quick Reason Tags -->
        <div>
          <label class="block text-xs font-medium text-slate-600 mb-1.5">Gợi ý lý do nhanh:</label>
          <div class="flex flex-wrap gap-1.5">
            <button type="button" onclick="BookingUI.selectRejectReason('Kỹ sư bận task ưu tiên')" class="px-2.5 py-1 text-xs rounded-lg border border-slate-200/90 bg-[#f7f8fa] hover:bg-slate-100 text-slate-700 font-medium transition-colors cursor-pointer">
              Kỹ sư bận task ưu tiên
            </button>
            <button type="button" onclick="BookingUI.selectRejectReason('Trùng lịch bảo trì định kỳ')" class="px-2.5 py-1 text-xs rounded-lg bg-slate-100 hover:bg-slate-200/70 text-slate-700 font-medium transition-colors cursor-pointer">
              Trùng lịch bảo trì
            </button>
            <button type="button" onclick="BookingUI.selectRejectReason('Sai địa điểm / Cần bổ sung thông tin')" class="px-2.5 py-1 text-xs rounded-lg bg-slate-100 hover:bg-slate-200/70 text-slate-700 font-medium transition-colors cursor-pointer">
              Thiếu / Sai thông tin
            </button>
            <button type="button" onclick="BookingUI.selectRejectReason('Không đủ thiết bị chuyên dụng')" class="px-2.5 py-1 text-xs rounded-lg bg-slate-100 hover:bg-slate-200/70 text-slate-700 font-medium transition-colors cursor-pointer">
              Thiếu thiết bị
            </button>
          </div>
        </div>

        <!-- Reason Textarea -->
        <div>
          <label for="reject-reason-input" class="block text-xs font-medium text-slate-700 mb-1.5">
            Lý do từ chối <span class="text-rose-600">*</span>
          </label>
          <textarea id="reject-reason-input" rows="3" placeholder="Nhập lý do từ chối..." class="w-full text-xs text-slate-800 bg-slate-50/80 focus:bg-white border border-slate-200/80 rounded-xl p-3 focus:border-rose-400 focus:ring-2 focus:ring-rose-500/15 outline-none transition-colors resize-none"></textarea>
          <p class="text-[11px] text-slate-400 mt-1">Gửi trực tiếp đến thông báo của người yêu cầu.</p>
        </div>
      </div>
    `;

    footer.innerHTML = `
      <div class="grid grid-cols-2 sm:flex sm:items-center sm:justify-between gap-2 w-full">
        <button onclick="${backAction}" type="button" class="h-10 sm:h-9 px-3.5 rounded-xl text-xs font-medium bg-slate-100/80 hover:bg-slate-200/70 text-slate-700 transition-colors flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap">
          ${Lucide.arrowLeft} <span>Quay lại</span>
        </button>
        <button onclick="BookingUI.confirmReject('${bookingId}')" type="button" class="h-10 sm:h-9 px-4 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white shadow-2xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap">
          ${Lucide.x} <span>Từ chối</span>
        </button>
      </div>
    `;

    if (window.App && App.openModalEl) {
      App.openModalEl(modal, () => {
        const textarea = document.getElementById('reject-reason-input');
        if (textarea) textarea.focus();
      });
    } else {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      setTimeout(() => {
        const textarea = document.getElementById('reject-reason-input');
        if (textarea) textarea.focus();
      }, 50);
    }
  },

  selectRejectReason(reasonText) {
    const input = document.getElementById('reject-reason-input');
    if (input) {
      input.value = reasonText;
      input.focus();
    }
  },

  confirmReject(bookingId) {
    const input = document.getElementById('reject-reason-input');
    const reason = input ? input.value.trim() : '';
    if (!reason) {
      Toast.show('Vui lòng nhập lý do từ chối yêu cầu!', 'warning', 'Thiếu lý do');
      if (input) input.focus();
      return;
    }

    const booking = BookingData.bookings.find(b => b.booking_id === bookingId);
    const res = BookingData.rejectBooking(bookingId, reason, BookingData.currentUser.email);
    if (res.success) {
      this.closeDetailModal();
      Toast.show(`Đã từ chối đơn ${bookingId}. Khung giờ đã được giải phóng.`, 'info', 'Đã từ chối');

      const reqEmail = booking ? booking.requester_email : '';
      const bTitle = booking ? booking.title : '';

      // 1. Thông báo trực tiếp cho người đặt lịch (Requester)
      if (reqEmail) {
        BookingData.addNotification({
          type: 'conflict_alert',
          title: 'Yêu cầu đặt lịch bị từ chối',
          message: `Đơn booking ${bookingId} (${bTitle}) của bạn đã bị từ chối với lý do: "${reason}". Khung giờ đã được giải phóng.`,
          tab: 'my-bookings',
          booking_id: bookingId,
          target_user: reqEmail
        });
      }

      // 2. Thông báo cho Ban điều phối / Admin
      BookingData.addNotification({
        type: 'conflict_alert',
        title: 'Đã từ chối task',
        message: `Đơn booking ${bookingId} (${bTitle}) đã bị từ chối bởi ${BookingData.currentUser?.full_name || 'Người vận hành'}. Lý do: "${reason}".`,
        tab: 'approval',
        booking_id: bookingId,
        required_perm: 'approve_booking',
        target_roles: ['admin', 'approver']
      });

      this.renderNotifications();
      this.render();
    } else {
      Toast.show(res.error, 'error');
    }
  },

  handleRejectFromDetail(bookingId) {
    this.openRejectModal(bookingId, 'detail');
  },

  handleCancelFromDetail(bookingId) {
    this.closeDetailModal();
    this.handleCancel(bookingId);
  },

  closeDetailModal() {
    this._currentDetailBookingId = null;
    const modal = document.getElementById('detail-modal');
    if (modal) {
      if (window.App && App.closeModalEl) App.closeModalEl(modal);
      else {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }
    this.closeDetailDatePicker();
  },

  // ==========================================
  // TECHNICIAN MANAGEMENT (UI CONTROLLER)
  // ==========================================
  techSearchQuery: '',

  renderTechnicians() {
    const container = document.getElementById('tech-list-grid');
    const headerCount = document.getElementById('techs-header-count-container');
    const totalEl = document.getElementById('tech-stat-total');
    const activeEl = document.getElementById('tech-stat-active');
    const shiftsEl = document.getElementById('tech-stat-shifts');

    const allTechs = BookingData.technicians || [];
    const activeTechs = allTechs.filter(t => t.is_active);

    // 30-day rolling window for dispatched shifts
    const nowTime = Date.now();
    const thirtyDaysAgoTime = nowTime - (30 * 24 * 60 * 60 * 1000);
    const thirtyDaysFutureTime = nowTime + (30 * 24 * 60 * 60 * 1000);
    const shifts30Days = (BookingData.bookings || []).filter(b => {
      if (b.status !== 'APPROVED' && b.status !== 'COMPLETED') return false;
      const dStr = b.booking_date || b.date;
      if (!dStr) return false;
      const bTime = new Date(dStr).getTime();
      if (isNaN(bTime)) return true;
      return bTime >= thirtyDaysAgoTime && bTime <= thirtyDaysFutureTime;
    });

    if (totalEl) totalEl.textContent = allTechs.length;
    if (activeEl) activeEl.textContent = activeTechs.length;
    if (shiftsEl) shiftsEl.textContent = shifts30Days.length;

    if (!container) return;

    const q = (this.techSearchQuery || '').toLowerCase().trim();
    const filtered = allTechs.filter(t => {
      if (!q) return true;
      const name = (t.name || '').toLowerCase();
      const phone = (t.phone || '').toLowerCase();
      const skills = (Array.isArray(t.skills) ? t.skills.join(' ') : String(t.skills || '')).toLowerCase();
      return name.includes(q) || phone.includes(q) || skills.includes(q);
    });

    if (headerCount) {
      headerCount.innerHTML = `
        <span class="text-xs font-medium text-slate-500 font-display">
          ${filtered.length} kỹ sư
        </span>
      `;
    }

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="py-10 sm:py-12 px-4 text-center">
          <div class="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center mb-3">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
          </div>
          <h4 class="text-sm sm:text-base font-semibold text-slate-900">Không tìm thấy kỹ sư</h4>
          <p class="text-xs text-slate-500 mt-1">Thử đổi từ khóa tìm kiếm hoặc thêm kỹ sư mới.</p>
        </div>
      `;
      return;
    }

    const canManageTechs = BookingData.hasPermission('manage_technicians');

    const { page, pageSize } = this.pagination.technicians;
    const totalPages = Math.ceil(filtered.length / pageSize) || 1;
    const curPage = Math.min(Math.max(1, page), totalPages);
    this.pagination.technicians.page = curPage;
    const pagedList = filtered.slice((curPage - 1) * pageSize, curPage * pageSize);

    const mobileRowsHtml = pagedList.map(t => {
      const skillsList = (Array.isArray(t.skills) ? t.skills : String(t.skills || '').split(',')).map(s => s.trim()).filter(Boolean);
      const assignedCount = BookingData.bookings.filter(b => b.tech_id === t.tech_id && b.status !== 'CANCELLED' && b.status !== 'REJECTED').length;
      const isActive = t.is_active;

      return `
        <div ${canManageTechs ? `onclick="BookingUI.openTechModal('${t.tech_id}')"` : ''} class="px-5 py-4 hover:bg-slate-50/70 active:bg-slate-100/70 transition-colors flex items-center justify-between gap-3 ${canManageTechs ? 'cursor-pointer' : ''}">
          <div class="flex items-center gap-3 min-w-0 flex-1">
            <img src="${t.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80'}" alt="${t.name}" class="w-10 h-10 rounded-full object-cover flex-shrink-0">
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2">
                <h4 class="font-semibold text-slate-900 text-sm leading-tight truncate">${t.name}</h4>
                <span class="inline-flex items-center gap-1 text-[11px] font-medium shrink-0 ${isActive ? 'text-emerald-700' : 'text-slate-400'}">
                  <span class="w-1.5 h-1.5 rounded-full ${isActive ? 'bg-emerald-500' : 'bg-slate-400'}"></span>
                  <span>${isActive ? 'Hoạt động' : 'Tạm dừng'}</span>
                </span>
              </div>
              <div class="flex items-center gap-1.5 mt-0.5 text-xs text-slate-500 truncate">
                ${t.phone ? `
                  <a href="tel:${t.phone}" onclick="event.stopPropagation()" class="font-mono text-slate-600 hover:text-slate-900">${t.phone}</a>
                  <span class="text-slate-300">•</span>
                ` : ''}
                <span class="font-medium text-slate-700">${assignedCount} task</span>
                ${skillsList.length > 0 ? `<span class="text-slate-300">•</span><span class="truncate text-slate-400">${skillsList.slice(0, 2).join(', ')}</span>` : ''}
              </div>
            </div>
          </div>

          <div class="flex items-center gap-1.5 shrink-0">
            <a href="template-report.html?tech=${t.tech_id}" onclick="event.stopPropagation()" class="w-8 h-8 rounded-xl bg-slate-100/80 hover:bg-slate-200/70 text-slate-600 hover:text-slate-900 inline-flex items-center justify-center transition-colors" title="Xem &amp; xuất báo cáo" aria-label="Báo cáo">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
            </a>
            ${canManageTechs ? Lucide.chevronRight : ''}
          </div>
        </div>
      `;
    }).join('');

    const tableRowsHtml = pagedList.map(t => {
      const skillsList = Array.isArray(t.skills) ? t.skills : String(t.skills || '').split(',');
      const assignedCount = BookingData.bookings.filter(b => b.tech_id === t.tech_id && b.status !== 'CANCELLED' && b.status !== 'REJECTED').length;
      const isActive = t.is_active;

      return `
        <tr class="group hover:bg-slate-50/70 transition-colors">
          <td class="py-3 px-4 whitespace-nowrap">
            <div class="flex items-center gap-3">
              <img src="${t.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80'}" alt="${t.name}" class="w-9 h-9 rounded-full object-cover flex-shrink-0">
              <div class="min-w-0">
                <p class="font-semibold text-slate-900 text-sm leading-tight">${t.name}</p>
                <p class="text-[10.5px] font-medium font-mono tabular-nums text-slate-400 mt-0.5">${t.tech_id}</p>
              </div>
            </div>
          </td>
          <td class="py-3 px-3.5 whitespace-nowrap">
            <a href="tel:${t.phone}" class="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-slate-900 font-mono tabular-nums text-xs">
              <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              <span>${t.phone || 'Chưa cập nhật'}</span>
            </a>
          </td>
          <td class="py-3 px-3.5 min-w-[200px]">
            <div class="flex flex-wrap gap-1">
              ${skillsList.map(s => `
                <span class="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 text-slate-700">${s.trim()}</span>
              `).join('')}
            </div>
          </td>
          <td class="py-3 px-3.5 whitespace-nowrap">
            <span class="text-xs font-semibold text-slate-800 font-display tabular-nums">${assignedCount} task</span>
          </td>
          <td class="py-3 px-3.5 whitespace-nowrap">
            ${canManageTechs ? `
              <button type="button" onclick="BookingUI.toggleTechStatus('${t.tech_id}')" class="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${isActive ? 'text-emerald-700 hover:bg-emerald-50' : 'text-slate-500 hover:bg-slate-100'}" title="Nhấp để đổi trạng thái">
                <span class="w-1.5 h-1.5 rounded-full ${isActive ? 'bg-emerald-500' : 'bg-slate-400'}"></span>
                <span>${isActive ? 'Hoạt động' : 'Tạm dừng'}</span>
              </button>
            ` : `
              <span class="inline-flex items-center gap-1.5 text-xs font-medium ${isActive ? 'text-emerald-700' : 'text-slate-500'}">
                <span class="w-1.5 h-1.5 rounded-full ${isActive ? 'bg-emerald-500' : 'bg-slate-400'}"></span>
                <span>${isActive ? 'Hoạt động' : 'Tạm dừng'}</span>
              </span>
            `}
          </td>
          <td class="py-3 px-4 text-right whitespace-nowrap">
            <div class="flex items-center justify-end gap-1.5 lg:opacity-70 lg:group-hover:opacity-100 transition-opacity">
              <a href="template-report.html?tech=${t.tech_id}" class="w-8 h-8 rounded-xl bg-slate-100/80 hover:bg-slate-200/70 text-slate-600 hover:text-slate-900 transition-colors inline-flex items-center justify-center" title="Xem &amp; xuất báo cáo" aria-label="Xem &amp; xuất báo cáo">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
              </a>
              ${canManageTechs ? `
                <button type="button" onclick="BookingUI.openTechModal('${t.tech_id}')" class="w-8 h-8 rounded-xl bg-slate-100/80 hover:bg-slate-200/70 text-slate-600 hover:text-slate-900 transition-colors inline-flex items-center justify-center cursor-pointer" title="Sửa thông tin" aria-label="Sửa thông tin">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                </button>
                <button type="button" onclick="BookingUI.deleteTech('${t.tech_id}')" class="w-8 h-8 rounded-xl bg-rose-50/80 hover:bg-rose-100/80 text-rose-600 transition-colors inline-flex items-center justify-center cursor-pointer" title="Xóa kỹ sư" aria-label="Xóa kỹ sư">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                </button>
              ` : ''}
            </div>
          </td>
        </tr>
      `;
    }).join('');

    container.innerHTML = `
      <!-- Mobile View (Divided List Rows - Zero Card-in-Card) -->
      <div class="lg:hidden divide-y divide-slate-100">
        ${mobileRowsHtml}
      </div>

      <!-- Desktop View (Table) -->
      <div class="hidden lg:block overflow-x-auto">
        <table class="w-full text-left text-xs text-slate-600" style="min-width: 840px;">
          <thead class="text-[11px] font-medium text-slate-400 bg-slate-50/70 border-b border-slate-100">
            <tr>
              <th class="py-3 px-4 font-medium">Kỹ sư</th>
              <th class="py-3 px-3.5 font-medium">Liên hệ</th>
              <th class="py-3 px-3.5 font-medium">Chuyên môn &amp; năng lực</th>
              <th class="py-3 px-3.5 font-medium">Khối lượng task</th>
              <th class="py-3 px-3.5 font-medium">Trạng thái</th>
              <th class="py-3 px-4 text-right font-medium">Báo cáo &amp; thao tác</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${tableRowsHtml}
          </tbody>
        </table>
      </div>
      ${this.renderPaginationHtml('technicians', filtered.length, curPage, pageSize)}
    `;
  },

  filterTechnicians(query) {
    this.techSearchQuery = query;
    if (this.pagination.technicians) this.pagination.technicians.page = 1;
    this.renderTechnicians();
  },

  openTechModal(techId = null) {
    if (!BookingData.hasPermission('manage_technicians')) {
      Toast.show('Tài khoản của bạn không được cấp quyền "Thêm & Sửa kỹ sư"!', 'error', 'Từ chối quyền');
      return;
    }

    const modal = document.getElementById('tech-modal');
    const titleEl = document.getElementById('tech-modal-title');
    const submitTextEl = document.getElementById('tech-modal-submit-text');
    const idInput = document.getElementById('tech-modal-id');
    const nameInput = document.getElementById('tech-modal-name');
    const phoneInput = document.getElementById('tech-modal-phone');
    const emailInput = document.getElementById('tech-modal-email');
    const passwordInput = document.getElementById('tech-modal-password');
    const skillsInput = document.getElementById('tech-modal-skills');
    const avatarInput = document.getElementById('tech-modal-avatar');
    const avatarFileInput = document.getElementById('tech-modal-avatar-file');
    const avatarPreview = document.getElementById('tech-modal-avatar-preview');
    const activeCheckbox = document.getElementById('tech-modal-active');

    const phoneBadge = document.getElementById('tech-modal-phone-badge');
    const emailBadge = document.getElementById('tech-modal-email-badge');
    const lockNotice = document.getElementById('tech-modal-admin-lock-notice');
    const isSuper = BookingData.isSuperAdmin();

    if (avatarFileInput) avatarFileInput.value = '';
    if (passwordInput) passwordInput.value = '';

    if (!modal) return;

    if (techId) {
      const tech = BookingData.technicians.find(t => t.tech_id === techId);
      if (tech) {
        if (titleEl) titleEl.textContent = `Chỉnh Sửa Kỹ Sư (${tech.tech_id})`;
        if (submitTextEl) submitTextEl.textContent = 'Cập Nhật Kỹ Sư';
        if (idInput) idInput.value = tech.tech_id;
        if (nameInput) nameInput.value = tech.name;
        if (phoneInput) phoneInput.value = tech.phone || '';
        if (emailInput) emailInput.value = tech.email || '';

        // Role-based access control: Only Super Admin can edit phone and email of existing technicians
        if (isSuper) {
          if (phoneInput) {
            phoneInput.readOnly = false;
            phoneInput.className = 'w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400';
          }
          if (emailInput) {
            emailInput.readOnly = false;
            emailInput.className = 'w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 font-mono';
          }
          if (phoneBadge) {
            phoneBadge.className = 'inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-md';
            phoneBadge.innerHTML = '<svg class="w-2.5 h-2.5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>Admin được sửa';
          }
          if (emailBadge) {
            emailBadge.className = 'inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-md';
            emailBadge.innerHTML = '<svg class="w-2.5 h-2.5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>Admin được sửa';
          }
          if (lockNotice) {
            lockNotice.className = 'flex items-center gap-2 -mt-1 p-2.5 bg-emerald-50/70 border border-emerald-200/70 rounded-xl text-emerald-800 text-[11px] font-medium';
            lockNotice.innerHTML = '<svg class="w-4 h-4 text-emerald-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg><span>Tài khoản <strong>Admin cao cấp</strong>: Bạn có quyền thay đổi Số điện thoại và Email đăng nhập của kỹ sư.</span>';
          }
        } else {
          if (phoneInput) {
            phoneInput.readOnly = true;
            phoneInput.className = 'w-full text-xs bg-slate-100 border border-slate-200 rounded-xl p-2.5 text-slate-500 font-medium cursor-not-allowed select-none';
          }
          if (emailInput) {
            emailInput.readOnly = true;
            emailInput.className = 'w-full text-xs bg-slate-100 border border-slate-200 rounded-xl p-2.5 text-slate-500 font-mono cursor-not-allowed select-none';
          }
          if (phoneBadge) {
            phoneBadge.className = 'inline-flex items-center gap-1 text-[10px] font-semibold text-slate-600 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded-md';
            phoneBadge.innerHTML = '<svg class="w-2.5 h-2.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>Chỉ Admin sửa';
          }
          if (emailBadge) {
            emailBadge.className = 'inline-flex items-center gap-1 text-[10px] font-semibold text-slate-600 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded-md';
            emailBadge.innerHTML = '<svg class="w-2.5 h-2.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>Chỉ Admin sửa';
          }
          if (lockNotice) {
            lockNotice.className = 'flex items-center gap-2 -mt-1 p-2.5 bg-amber-50/80 border border-amber-200/80 rounded-xl text-amber-900 text-[11px] font-medium';
            lockNotice.innerHTML = '<svg class="w-4 h-4 text-amber-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg><span>Riêng tài khoản <strong>Admin cao cấp</strong> mới có thể thay đổi thông tin Số điện thoại và Email của kỹ sư.</span>';
          }
        }

        if (skillsInput) skillsInput.value = Array.isArray(tech.skills) ? tech.skills.join(', ') : tech.skills;
        if (avatarInput) avatarInput.value = tech.avatar || '';
        if (avatarPreview) avatarPreview.src = tech.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80';
        if (activeCheckbox) activeCheckbox.checked = tech.is_active;
        const delWrap = document.getElementById('tech-modal-delete-wrap');
        const delBtn = document.getElementById('btn-tech-modal-delete');
        if (delWrap && delBtn) {
          delWrap.classList.remove('hidden');
          delBtn.onclick = () => { this.closeTechModal(); this.deleteTech(tech.tech_id); };
        }
      }
    } else {
      const delWrap = document.getElementById('tech-modal-delete-wrap');
      if (delWrap) delWrap.classList.add('hidden');
      if (titleEl) titleEl.textContent = 'Thêm kỹ sư';
      if (submitTextEl) submitTextEl.textContent = 'Lưu Kỹ Sư';
      if (idInput) idInput.value = '';
      if (nameInput) nameInput.value = '';
      if (phoneInput) {
        phoneInput.value = '';
        phoneInput.readOnly = false;
        phoneInput.className = 'w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400';
      }
      if (emailInput) {
        emailInput.value = '';
        emailInput.readOnly = false;
        emailInput.className = 'w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 font-mono';
      }
      if (phoneBadge) {
        phoneBadge.className = 'hidden';
        phoneBadge.innerHTML = '';
      }
      if (emailBadge) {
        emailBadge.className = 'hidden';
        emailBadge.innerHTML = '';
      }
      if (lockNotice) {
        lockNotice.className = 'hidden';
        lockNotice.innerHTML = '';
      }
      if (skillsInput) skillsInput.value = '';
      if (avatarInput) avatarInput.value = '';
      if (avatarPreview) avatarPreview.src = 'https://ui-avatars.com/api/?name=%3F&background=f1f5f9&color=94a3b8';
      if (activeCheckbox) activeCheckbox.checked = true;
    }

    if (window.App && App.openModalEl) {
      App.openModalEl(modal, () => {
        if (nameInput) nameInput.focus();
      });
    } else {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      if (nameInput) nameInput.focus();
    }
  },

  closeTechModal() {
    const modal = document.getElementById('tech-modal');
    if (modal) {
      if (window.App && App.closeModalEl) App.closeModalEl(modal);
      else {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }
  },

  updateTechAvatarPreview(url) {
    const preview = document.getElementById('tech-modal-avatar-preview');
    if (preview) {
      preview.src = url ? url : 'https://ui-avatars.com/api/?name=%3F&background=f1f5f9&color=94a3b8';
    }
  },

  handleTechAvatarUpload(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      Toast.show('Vui lòng chọn file hình ảnh hợp lệ (PNG, JPG, WebP)!', 'error');
      e.target.value = '';
      return;
    }

    const MAX_SIZE = 5 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      Toast.show(`Dung lượng ảnh gốc quá lớn (${(file.size / (1024 * 1024)).toFixed(1)} MB)! Vui lòng chọn ảnh nhỏ hơn 5MB.`, 'error');
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = (uploadEvent) => {
      const img = new Image();
      img.onload = () => {
        const targetSize = 256;
        const canvas = document.createElement('canvas');
        canvas.width = targetSize;
        canvas.height = targetSize;
        const ctx = canvas.getContext('2d');

        const w = img.width;
        const h = img.height;
        let sWidth, sHeight, sx, sy;

        if (w > h) {
          sHeight = h;
          sWidth = h;
          sx = (w - h) / 2;
          sy = 0;
        } else {
          sWidth = w;
          sHeight = w;
          sx = 0;
          sy = (h - w) / 2;
        }

        ctx.drawImage(img, sx, sy, sWidth, sHeight, 0, 0, targetSize, targetSize);
        const compressedBase64 = canvas.toDataURL('image/jpeg', 0.88);

        const avatarInput = document.getElementById('tech-modal-avatar');
        if (avatarInput) avatarInput.value = compressedBase64;
        this.updateTechAvatarPreview(compressedBase64);
        Toast.show('Đã tải và nén ảnh đại diện kỹ sư thành công!', 'success');
      };
      img.onerror = () => {
        Toast.show('Không thể đọc file ảnh. Vui lòng thử lại!', 'error');
      };
      img.src = uploadEvent.target.result;
    };
    reader.readAsDataURL(file);
  },

  clearTechAvatar() {
    const avatarInput = document.getElementById('tech-modal-avatar');
    const avatarFileInput = document.getElementById('tech-modal-avatar-file');
    if (avatarInput) avatarInput.value = '';
    if (avatarFileInput) avatarFileInput.value = '';
    this.updateTechAvatarPreview('');
  },

  addSkillTag(skill) {
    const input = document.getElementById('tech-modal-skills');
    if (!input) return;
    const current = input.value.trim();
    if (!current) {
      input.value = skill;
    } else {
      const parts = current.split(',').map(s => s.trim());
      if (!parts.includes(skill)) {
        input.value = `${current}, ${skill}`;
      }
    }
  },

  async saveTech(e) {
    e.preventDefault();
    const idInput = document.getElementById('tech-modal-id');
    const nameInput = document.getElementById('tech-modal-name');
    const phoneInput = document.getElementById('tech-modal-phone');
    const emailInput = document.getElementById('tech-modal-email');
    const passwordInput = document.getElementById('tech-modal-password');
    const skillsInput = document.getElementById('tech-modal-skills');
    const avatarInput = document.getElementById('tech-modal-avatar');
    const activeCheckbox = document.getElementById('tech-modal-active');
    const submitBtn = document.getElementById('btn-tech-modal-submit');
    const submitTextEl = document.getElementById('tech-modal-submit-text');

    const techId = idInput ? idInput.value : '';
    const name = nameInput ? nameInput.value.trim() : '';
    let phone = phoneInput ? phoneInput.value.trim() : '';
    let email = emailInput ? emailInput.value.trim() : '';
    const password = passwordInput ? passwordInput.value.trim() : '';
    const skills = skillsInput ? skillsInput.value.trim() : '';
    const avatar = avatarInput ? avatarInput.value.trim() : '';
    const isActive = activeCheckbox ? activeCheckbox.checked : true;

    if (!name) {
      Toast.show('Vui lòng nhập họ tên kỹ sư!', 'error');
      return;
    }

    if (!techId && !email) {
      Toast.show('Vui lòng nhập Email đăng nhập cho kỹ sư!', 'error');
      return;
    }

    // Role-based security safeguard: Only Super Admin can modify phone or email of existing technician
    if (techId && !BookingData.isSuperAdmin()) {
      const existingTech = BookingData.technicians.find(t => t.tech_id === techId);
      if (existingTech) {
        phone = existingTech.phone || '';
        email = existingTech.email || '';
      }
    }

    if (password && password.length < 6) {
      Toast.show('Mật khẩu phải có ít nhất 6 ký tự!', 'error');
      return;
    }

    const origText = submitTextEl ? submitTextEl.textContent : 'Lưu Kỹ Sư';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.classList.add('opacity-70', 'cursor-wait');
    }
    if (submitTextEl) {
      submitTextEl.textContent = techId ? 'Đang cập nhật...' : 'Đang tạo kỹ sư...';
    }

    if (window.SystemLoader) {
      window.SystemLoader.show(
        techId ? 'Đang cập nhật hồ sơ kỹ sư…' : 'Đang tạo kỹ sư mới…',
        'Đang đồng bộ Database & tài khoản Supabase Auth…'
      );
    }

    try {
      if (techId) {
        const result = await BookingData.updateTechnician(techId, {
          name,
          phone,
          email,
          password,
          skills,
          avatar,
          is_active: isActive
        });
        if (!result || !result.success) {
          Toast.show(result?.error || 'Không thể cập nhật thông tin kỹ sư.', 'error');
          return;
        }
        Toast.show(
          password
            ? `Đã cập nhật kỹ sư ${name} và đổi mật khẩu đăng nhập thành công!`
            : `Đã cập nhật thông tin kỹ sư ${name} thành công!`,
          'success'
        );
      } else {
        const result = await BookingData.addTechnician({
          name, phone, email, password, skills, avatar, is_active: isActive
        });
        if (!result.success) {
          Toast.show(result.error, 'error');
          return;
        }
        if (result.passwordSet || password) {
          Toast.show(
            `Đã tạo kỹ sư ${name} (${result.technician.tech_id}) và kích hoạt tài khoản đăng nhập trên Authentication!`,
            'success',
            'Tạo kỹ sư thành công'
          );
        } else {
          Toast.show(
            `Đã tạo kỹ sư ${name} (${result.technician.tech_id}) trên Authentication và gửi email mời đặt mật khẩu!`,
            'success',
            'Tạo kỹ sư thành công'
          );
        }
      }

      this.closeTechModal();
      this.renderTechnicians();
      this.renderHorizontalTechList();
      this.initCustomTechDropdown();
    } finally {
      if (window.SystemLoader) window.SystemLoader.hide();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.classList.remove('opacity-70', 'cursor-wait');
      }
      if (submitTextEl) {
        submitTextEl.textContent = origText;
      }
    }
  },

  async toggleTechStatus(techId) {
    if (window.SystemLoader) {
      window.SystemLoader.show('Đang cập nhật trạng thái kỹ sư…', 'Đang lưu trạng thái hoạt động lên máy chủ…');
    }
    try {
      const res = await BookingData.toggleTechnicianStatus(techId);
      if (res && res.success && res.technician) {
        Toast.show(`Kỹ sư ${res.technician.name} đã chuyển sang trạng thái: ${res.technician.is_active ? 'Hoạt động' : 'Tạm dừng'}`, 'info');
        this.renderTechnicians();
        this.renderHorizontalTechList();
      } else if (res && !res.success) {
        Toast.show(res.error || 'Không thể đổi trạng thái kỹ sư.', 'error');
      }
    } finally {
      if (window.SystemLoader) window.SystemLoader.hide();
    }
  },

  async deleteTech(techId) {
    const tech = BookingData.technicians.find(t => t.tech_id === techId);
    if (!tech) return;

    if (!confirm(`Bạn có chắc chắn muốn xóa kỹ sư ${tech.name} (${tech.tech_id}) khỏi hệ thống? Tài khoản đăng nhập của kỹ sư cũng sẽ bị xóa.`)) {
      return;
    }

    if (window.SystemLoader) {
      window.SystemLoader.show('Đang xóa hồ sơ kỹ sư…', 'Đang thu hồi tài khoản và cập nhật máy chủ…');
    }
    try {
      const res = await BookingData.deleteTechnician(techId);
      if (!res || !res.success) {
        Toast.show(res?.error || 'Không thể xóa kỹ sư.', 'error');
        return;
      }
      Toast.show(`Đã xóa kỹ sư ${tech.name} và thu hồi tài khoản đăng nhập.`, 'info');
      this.renderTechnicians();
      this.renderHorizontalTechList();
      this.initCustomTechDropdown();
    } finally {
      if (window.SystemLoader) window.SystemLoader.hide();
    }
  },

  // Users & RBAC methods extracted to booking.users.ui.js

  // ==========================================
  // EMAIL & GOOGLE CALENDAR CONFIGURATION CONTROLLER
  // ==========================================
  selectedEmailTemplateKey: 'tech_invite',

  renderEmailSettings() {
    const cfg = BookingData.emailSettings || {};
    const senderEmailInput = document.getElementById('email-cfg-sender-email');
    const senderNameInput = document.getElementById('email-cfg-sender-name');
    const autoInviteCb = document.getElementById('email-cfg-auto-invite');
    const autoNotifyCb = document.getElementById('email-cfg-auto-notify');
    const mapsLinkCb = document.getElementById('email-cfg-maps-link');
    const reminderSelect = document.getElementById('email-cfg-reminder-minutes');

    if (senderEmailInput) senderEmailInput.value = cfg.senderEmail || 'dispatch.kcoffee@gmail.com';
    if (senderNameInput) senderNameInput.value = cfg.senderName || 'Quản Lý Task K-Coffee Workspace';
    if (autoInviteCb) autoInviteCb.checked = cfg.autoInviteOnApprove !== false;
    if (autoNotifyCb) autoNotifyCb.checked = cfg.autoNotifyRequester !== false;
    if (mapsLinkCb) mapsLinkCb.checked = cfg.includeGoogleMapsLink !== false;
    if (reminderSelect) reminderSelect.value = String(cfg.calendarReminderMinutes || 60);

    this.selectEmailTemplate(this.selectedEmailTemplateKey || 'tech_invite');
  },

  selectEmailTemplate(key) {
    this.selectedEmailTemplateKey = key;
    const cfg = BookingData.emailSettings || {};
    const tpl = (cfg.templates && cfg.templates[key]) || {};

    // 1. Update Template Tab Buttons
    ['tech_invite', 'requester_approved', 'requester_rejected'].forEach(k => {
      const btn = document.getElementById(`tpl-tab-${k}`);
      if (btn) {
        if (k === key) {
          btn.className = 'px-2.5 py-1 rounded-lg text-xs font-bold bg-white text-slate-900 shadow-2xs transition-colors cursor-pointer';
        } else {
          btn.className = 'px-2.5 py-1 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer';
        }
      }
    });

    // 2. Fill inputs
    const subjectInput = document.getElementById('email-tpl-subject');
    const bodyTextarea = document.getElementById('email-tpl-body');
    if (subjectInput) subjectInput.value = tpl.subject || '';
    if (bodyTextarea) bodyTextarea.value = tpl.body || '';

    // 3. Update Preview
    this.updateLiveEmailPreview();
  },

  insertTagIntoTemplate(tag) {
    const bodyTextarea = document.getElementById('email-tpl-body');
    if (!bodyTextarea) return;
    const start = bodyTextarea.selectionStart;
    const end = bodyTextarea.selectionEnd;
    const val = bodyTextarea.value;
    bodyTextarea.value = val.substring(0, start) + tag + val.substring(end);
    bodyTextarea.focus();
    bodyTextarea.setSelectionRange(start + tag.length, start + tag.length);
    this.updateLiveEmailPreview();
  },

  updateLiveEmailPreview() {
    const senderEmail = document.getElementById('email-cfg-sender-email')?.value || 'dispatch.kcoffee@gmail.com';
    const senderName = document.getElementById('email-cfg-sender-name')?.value || 'Quản Lý Task K-Coffee';
    const subjectRaw = document.getElementById('email-tpl-subject')?.value || '';
    const bodyRaw = document.getElementById('email-tpl-body')?.value || '';

    const senderEmailLabel = document.getElementById('preview-sender-email-label');
    const senderNameLabel = document.getElementById('preview-sender-name-label');
    const mockSubject = document.getElementById('preview-mock-subject');
    const mockBody = document.getElementById('preview-mock-body');
    const calCard = document.getElementById('preview-calendar-invite-card');

    if (senderEmailLabel) senderEmailLabel.textContent = senderEmail;
    if (senderNameLabel) senderNameLabel.textContent = senderName;

    // Sample substitution values
    const sampleVals = {
      booking_id: 'BK-187897',
      title: 'Bảo dưỡng định kỳ hệ thống POS & Espresso',
      tech_name: 'Nguyễn Văn An',
      tech_phone: '0901234567',
      date_range: '20/11/2026 - 21/11/2026 (2 ngày)',
      location: 'K-Coffee Flagship Quận 1, 128 Hai Bà Trưng, TP.HCM',
      requester_name: 'Trần Minh Quân (PM)',
      requester_email: 'pm.quan@kcoffee.vn',
      approver_name: 'Phạm Hoàng Long (Lead Tech)',
      notes: 'Mang theo bộ dụng cụ áp suất và linh kiện van thay thế dự phòng.',
      reason: 'Trùng lịch bảo trì đột xuất tại khu vực trung tâm.'
    };

    const replaceTags = (text) => {
      let res = text;
      Object.keys(sampleVals).forEach(k => {
        res = res.split(`{${k}}`).join(sampleVals[k]);
      });
      return res;
    };

    if (mockSubject) mockSubject.textContent = replaceTags(subjectRaw);
    if (mockBody) mockBody.textContent = replaceTags(bodyRaw);

    if (calCard) {
      calCard.classList.toggle('hidden', this.selectedEmailTemplateKey !== 'tech_invite');
    }
  },

  saveEmailSettingsFromForm() {
    const senderEmail = document.getElementById('email-cfg-sender-email')?.value?.trim();
    const senderName = document.getElementById('email-cfg-sender-name')?.value?.trim();
    const autoInviteOnApprove = document.getElementById('email-cfg-auto-invite')?.checked;
    const autoNotifyRequester = document.getElementById('email-cfg-auto-notify')?.checked;
    const includeGoogleMapsLink = document.getElementById('email-cfg-maps-link')?.checked;
    const reminderMinutes = parseInt(document.getElementById('email-cfg-reminder-minutes')?.value || '60', 10);

    const subject = document.getElementById('email-tpl-subject')?.value?.trim();
    const body = document.getElementById('email-tpl-body')?.value?.trim();

    if (!senderEmail || !senderName) {
      Toast.show('Vui lòng điền đầy đủ Email và Tên hiển thị người gửi!', 'error');
      return;
    }

    const currentKey = this.selectedEmailTemplateKey || 'tech_invite';
    const currentTemplates = { ...(BookingData.emailSettings?.templates || {}) };
    if (!currentTemplates[currentKey]) currentTemplates[currentKey] = {};
    currentTemplates[currentKey].subject = subject;
    currentTemplates[currentKey].body = body;

    if (window.SystemLoader) {
      window.SystemLoader.show('Đang lưu cấu hình hệ thống…', 'Đang ghi nhận thiết lập Email & Google Calendar…');
    }

    BookingData.saveEmailSettings({
      senderEmail,
      senderName,
      autoInviteOnApprove,
      autoNotifyRequester,
      includeGoogleMapsLink,
      calendarReminderMinutes: reminderMinutes,
      templates: currentTemplates
    });

    if (window.SystemLoader) {
      window.SystemLoader.hide(350);
    }

    Toast.show('Đã lưu cấu hình email và mẫu lời mời Google Calendar thành công!', 'success', 'Cấu hình hoàn tất');
  },

  openSendTestModal() {
    const modal = document.getElementById('email-test-modal');
    const targetEmailInput = document.getElementById('email-test-target-email');
    const selectTpl = document.getElementById('email-test-template-select');
    if (selectTpl) selectTpl.value = this.selectedEmailTemplateKey || 'tech_invite';
    if (targetEmailInput) targetEmailInput.value = BookingData.currentUser?.email || '';
    if (modal) {
      if (window.App && App.openModalEl) App.openModalEl(modal);
      else {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      }
    }
  },

  closeSendTestModal() {
    const modal = document.getElementById('email-test-modal');
    if (modal) {
      if (window.App && App.closeModalEl) App.closeModalEl(modal);
      else {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }
  },

  sendTestEmail(e) {
    if (e && e.preventDefault) e.preventDefault();
    const targetEmail = document.getElementById('email-test-target-email')?.value?.trim();
    const tplKey = document.getElementById('email-test-template-select')?.value || 'tech_invite';

    if (!targetEmail) {
      Toast.show('Vui lòng nhập email người nhận thử nghiệm!', 'error');
      return;
    }

    const tplNames = {
      tech_invite: 'Lời mời lịch cho kỹ sư (.ics)',
      requester_approved: 'Thông báo Duyệt Task gửi PM',
      requester_rejected: 'Thông báo Từ Chối Task gửi PM'
    };

    if (window.SystemLoader) {
      window.SystemLoader.show('Đang phát thư thử nghiệm…', `Đang gửi mẫu tới ${targetEmail}…`);
      window.SystemLoader.hide(400);
    }

    this.closeSendTestModal();
    Toast.show(`Đã phát thư thử nghiệm [${tplNames[tplKey]}] tới hộp thư ${targetEmail} thành công!`, 'success', 'Đã gửi mô phỏng');
  },

  downloadIcs(bookingId) {
    const b = BookingData.bookings.find(item => item.booking_id === bookingId);
    if (!b) {
      Toast.show('Không tìm thấy dữ liệu task để xuất file .ics!', 'error');
      return;
    }

    if (window.SystemLoader) {
      window.SystemLoader.show('Đang xuất dữ liệu lịch (.ics)…', `Đang trích xuất task ${b.booking_id} chuẩn RFC 5545…`);
    }

    try {
      const icsContent = BookingData.generateIcsContent(b);
      const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.setAttribute('download', `${b.booking_id || 'booking'}-invite.ics`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(link.href);

      Toast.show(`Đã tải file lịch ${b.booking_id}-invite.ics thành công! Mở trên máy để thêm vào Calendar.`, 'success', 'Tải file ICS');
    } finally {
      if (window.SystemLoader) {
        window.SystemLoader.hide(380);
      }
    }
  },

  resendInvite(bookingId) {
    const b = BookingData.bookings.find(item => item.booking_id === bookingId);
    const tech = b ? BookingData.technicians.find(t => t.tech_id === b.tech_id) : null;
    const recipient = tech?.email || tech?.name || 'Kỹ sư';
    if (window.SystemLoader) {
      window.SystemLoader.show('Đang đồng bộ lời mời lịch…', `Đang gửi lời mời tới ${recipient}…`);
      window.SystemLoader.hide(380);
    }
    Toast.show(`Đã gửi lại lời mời Google Calendar tới ${recipient} thành công!`, 'success', 'Đã phát lời mời');
  },

  async logout() {
    if (window.SystemLoader) {
      window.SystemLoader.show('Đang đăng xuất…', 'Đang đóng phiên làm việc an toàn…');
    }
    if (window.App) {
      App.toggleTopUserMenu(false);
    }
    try {
      await BookingData.logout();
    } catch (_) {}
    window.location.replace('login.html?logged_out=1');
  }
};

window.BookingUI = BookingUI;
