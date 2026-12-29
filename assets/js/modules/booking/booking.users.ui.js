/**
 * Booking Users, RBAC & Profile UI Sub-module
 * Extracted from booking.ui.js for modular maintainability.
 */
if (typeof BookingUI !== 'undefined') {
  Object.assign(BookingUI, {
  // ==========================================
  // USER & GRANULAR RBAC MANAGEMENT (UI CONTROLLER)
  // ==========================================
  userFilter: 'all',
  userSearchQuery: '',
  userReferrerFilter: 'all',
  profileTargetEmail: null,

  setReferrerFilter(refEmail) {
    if (this.userReferrerFilter === refEmail) {
      this.userReferrerFilter = 'all';
    } else {
      this.userReferrerFilter = refEmail;
    }
    if (this.pagination.users) this.pagination.users.page = 1;
    this.renderUsers();
  },

  renderReferrers() {
    const container = document.getElementById('referrers-chips-container');
    if (!container) return;

    const summary = BookingData.getReferrersSummary();
    const isAll = this.userReferrerFilter === 'all';

    let html = `
      <button type="button" onclick="BookingUI.setReferrerFilter('all')" class="min-h-[38px] sm:min-h-0 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer inline-flex items-center ${isAll ? 'bg-slate-900 text-white shadow-2xs' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'}">
        Tất cả (${BookingData.users.length})
      </button>
    `;

    summary.forEach(item => {
      const u = item.referrer;
      const isActive = this.userReferrerFilter.toLowerCase() === u.email.toLowerCase();
      html += `
        <button type="button" onclick="BookingUI.setReferrerFilter('${u.email}')" class="min-h-[38px] sm:min-h-0 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${isActive ? 'bg-slate-900 text-white shadow-2xs' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'}">
          <span>${BookingData.cleanUserName(u.full_name)}</span>
          <span class="px-1.5 py-0.2 rounded-full text-[9px] font-mono ${isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600 font-bold'}">${item.count}</span>
        </button>
      `;
    });

    container.innerHTML = html;
  },

  renderUsers() {
    const tbody = document.getElementById('user-table-tbody');
    const countAll = document.getElementById('user-count-all');
    const countAdmin = document.getElementById('user-count-admin');
    const countApprover = document.getElementById('user-count-approver');
    const countRequester = document.getElementById('user-count-requester');

    const users = BookingData.users || [];
    const admins = users.filter(u => u.role === 'admin');
    const approvers = users.filter(u => u.role === 'approver');
    const requesters = users.filter(u => u.role === 'requester');

    if (countAll) countAll.textContent = users.length;
    if (countAdmin) countAdmin.textContent = admins.length;
    if (countApprover) countApprover.textContent = approvers.length;
    if (countRequester) countRequester.textContent = requesters.length;

    this.renderReferrers();

    ['all', 'admin', 'approver', 'requester'].forEach(f => {
      const btn = document.getElementById(`user-filter-${f}`);
      if (!btn) return;
      if (this.userFilter === f) {
        btn.className = 'py-2.5 lg:py-3.5 text-xs font-semibold text-slate-900 border-b-2 border-slate-900 transition-colors cursor-pointer whitespace-nowrap';
      } else {
        btn.className = 'py-2.5 lg:py-3.5 text-xs font-medium text-slate-500 hover:text-slate-900 border-b-2 border-transparent transition-colors cursor-pointer whitespace-nowrap';
      }
    });

    if (!tbody) return;

    const q = (this.userSearchQuery || '').toLowerCase().trim();
    const filtered = users.filter(u => {
      if (this.userFilter !== 'all' && u.role !== this.userFilter) return false;
      if (this.userReferrerFilter !== 'all') {
        const refMatch = (u.referrer_email || '').toLowerCase() === this.userReferrerFilter.toLowerCase();
        if (!refMatch) return false;
      }
      if (!q) return true;
      const email = (u.email || '').toLowerCase();
      const name = (u.full_name || '').toLowerCase();
      const dept = (u.department || '').toLowerCase();
      const refEmail = (u.referrer_email || '').toLowerCase();
      return email.includes(q) || name.includes(q) || dept.includes(q) || refEmail.includes(q);
    });

    const mobileContainer = document.getElementById('user-mobile-cards-container');

    if (filtered.length === 0) {
      if (tbody) {
        tbody.innerHTML = `
          <tr>
            <td colspan="6" class="py-10 text-center text-slate-400">
              <p class="text-xs font-bold text-slate-600">Không tìm thấy tài khoản người dùng nào</p>
              <p class="text-[11px] text-slate-400 mt-1">Thử đổi bộ lọc hoặc thêm tài khoản mới.</p>
            </td>
          </tr>
        `;
      }
      if (mobileContainer) {
        mobileContainer.innerHTML = `
          <div class="py-10 px-4 text-center text-slate-400">
            <p class="text-xs font-bold text-slate-600">Không tìm thấy tài khoản người dùng nào</p>
            <p class="text-[11px] text-slate-400 mt-1">Thử đổi bộ lọc hoặc thêm tài khoản mới.</p>
          </div>
        `;
      }
      const pagContainer = document.getElementById('user-pagination-container');
      if (pagContainer) pagContainer.innerHTML = '';
      return;
    }

    filtered.sort((a, b) => Number(b.role === 'admin') - Number(a.role === 'admin'));

    const canManageUsers = BookingData.hasPermission('manage_users');
    const canManagePerms = BookingData.hasPermission('manage_permissions');

    const { page, pageSize } = this.pagination.users;
    const totalPages = Math.ceil(filtered.length / pageSize) || 1;
    const curPage = Math.min(Math.max(1, page), totalPages);
    this.pagination.users.page = curPage;

    const pagedUsers = filtered.slice((curPage - 1) * pageSize, curPage * pageSize);

    // Build Mobile Divided Rows (Zero Card-in-Card)
    const mobileRowsHtml = pagedUsers.map(u => {
      const isSuper = u.role === 'admin';
      const initials = (u.full_name || 'U').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
      const perms = u.permissions || BookingData.ROLE_PERMISSIONS[u.role] || [];
      const totalPerms = BookingData.ALL_PERMISSIONS.length;

      let roleBadge = '';
      if (u.role === 'admin') {
        roleBadge = `<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-semibold bg-amber-50 text-amber-800">Admin cấp cao</span>`;
      } else if (u.role === 'approver') {
        roleBadge = `<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-medium bg-slate-100 text-slate-800">Người vận hành</span>`;
      } else {
        roleBadge = `<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-medium bg-slate-100 text-slate-600">Người dùng</span>`;
      }

      const cleanName = BookingData.cleanUserName(u.full_name);

      return `
        <div onclick="BookingUI.openUserDetail('${u.email}')" class="px-5 py-4 hover:bg-slate-50/70 transition-colors flex items-center justify-between gap-3 cursor-pointer">
          <div class="flex items-center gap-3 min-w-0">
            ${u.avatar ? `
              <img src="${u.avatar}" alt="" class="w-10 h-10 rounded-full object-cover flex-shrink-0">
            ` : `
              <div class="w-10 h-10 rounded-full ${isSuper ? 'bg-amber-500 text-white' : (u.role === 'approver' ? 'bg-slate-100 text-slate-900' : 'bg-slate-200 text-slate-700')} font-bold text-xs flex items-center justify-center flex-shrink-0">
                ${initials}
              </div>
            `}
            <div class="min-w-0">
              <div class="flex items-center gap-2 flex-wrap">
                <h4 class="font-bold text-slate-900 text-sm truncate leading-tight">${cleanName}</h4>
                ${roleBadge}
              </div>
              <p class="text-[11px] text-slate-400 font-mono truncate mt-0.5">${u.email}</p>
              <div class="flex items-center gap-2 mt-0.5 text-[11px] text-slate-500">
                <span>${u.department || 'Phòng Dự án'}</span>
                <span>•</span>
                <span class="font-display font-semibold text-slate-800">${perms.length}/${totalPerms} quyền</span>
              </div>
            </div>
          </div>
          <svg class="w-4 h-4 text-slate-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
        </div>
      `;
    }).join('');

    // Build Desktop Table Rows
    const tableRowsHtml = pagedUsers.map(u => {
      const isSuper = u.role === 'admin';
      const initials = (u.full_name || 'U').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
      const perms = u.permissions || BookingData.ROLE_PERMISSIONS[u.role] || [];
      const totalPerms = BookingData.ALL_PERMISSIONS.length;

      let roleBadge = '';
      if (u.role === 'admin') {
        roleBadge = `<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-amber-50 text-amber-800">Admin cấp cao</span>`;
      } else if (u.role === 'approver') {
        roleBadge = `<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 text-slate-800">Người vận hành</span>`;
      } else {
        roleBadge = `<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 text-slate-600">Người dùng</span>`;
      }

      const ref = BookingData.getReferrer(u);
      let refDisplay = '';
      if (isSuper) {
        refDisplay = `<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-amber-50 text-amber-800">Gốc hệ thống</span>`;
      } else if (ref) {
        const refInitials = (ref.full_name || 'R').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
        refDisplay = `
          <div class="flex items-center gap-2">
            <div class="w-6 h-6 rounded-full bg-slate-100 text-slate-700 font-bold text-[9px] flex items-center justify-center flex-shrink-0">
              ${refInitials}
            </div>
            <div class="min-w-0">
              <p class="font-semibold text-slate-800 text-[11px] truncate leading-tight">${BookingData.cleanUserName(ref.full_name)}</p>
              <p class="text-[10px] text-slate-500 font-mono truncate">${ref.email}</p>
            </div>
          </div>
        `;
      } else if (u.referrer_email) {
        refDisplay = `<span class="text-[11px] font-mono text-slate-600 truncate">${u.referrer_email}</span>`;
      } else {
        refDisplay = `<span class="text-[10px] text-slate-400 italic">Chưa liên kết</span>`;
      }

      const cleanName = BookingData.cleanUserName(u.full_name);

      return `
        <tr onclick="BookingUI.openUserDetail('${u.email}')" class="hover:bg-slate-50/70 transition-colors cursor-pointer group">
          <td class="py-3 px-4">
            <div class="flex items-center gap-2.5">
              ${u.avatar ? `
                <img src="${u.avatar}" alt="" class="w-8 h-8 rounded-full object-cover flex-shrink-0">
              ` : `
                <div class="w-8 h-8 rounded-full ${isSuper ? 'bg-amber-500 text-white' : (u.role === 'approver' ? 'bg-slate-100 text-slate-900' : 'bg-slate-200 text-slate-700')} font-bold text-xs flex items-center justify-center flex-shrink-0">
                  ${initials}
                </div>
              `}
              <div class="min-w-0">
                <p class="font-semibold text-slate-900 group-hover:text-slate-900 transition-colors truncate">${cleanName}</p>
                <p class="text-[11px] text-slate-400 truncate font-mono">${u.email}</p>
              </div>
            </div>
          </td>
          <td class="py-3 px-3.5">${refDisplay}</td>
          <td class="py-3 px-3.5 text-slate-700 font-medium">${u.department || 'Phòng Dự án'}</td>
          <td class="py-3 px-3.5">${roleBadge}</td>
          <td class="py-3 px-3.5">
            <span class="text-xs font-semibold font-display tabular-nums ${perms.length === totalPerms ? 'text-amber-700' : 'text-slate-700'}">
              ${perms.length}/${totalPerms} quyền
            </span>
          </td>
          <td class="py-3 px-4 text-right whitespace-nowrap">
            <div class="flex items-center justify-end gap-1.5 lg:opacity-55 lg:group-hover:opacity-100 transition-opacity">
              ${canManagePerms ? `
                <button type="button" onclick="event.stopPropagation(); BookingUI.openUserDetail('${u.email}')" class="h-8 px-3 rounded-xl text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer inline-flex items-center">
                  <span>Phân quyền</span>
                </button>
              ` : ''}
              ${canManageUsers && !isSuper ? `
                <button type="button" onclick="event.stopPropagation(); BookingUI.deleteUser('${u.email}')" class="w-8 h-8 rounded-xl bg-rose-50/80 hover:bg-rose-100/80 text-rose-600 transition-colors inline-flex items-center justify-center cursor-pointer" title="Xóa tài khoản" aria-label="Xóa tài khoản">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                </button>
              ` : ''}
            </div>
          </td>
        </tr>
      `;
    }).join('');

    if (tbody) tbody.innerHTML = tableRowsHtml;
    if (mobileContainer) mobileContainer.innerHTML = mobileRowsHtml;

    const pagContainer = document.getElementById('user-pagination-container');
    if (pagContainer) {
      pagContainer.innerHTML = this.renderPaginationHtml('users', filtered.length, curPage, pageSize);
    }
  },

  setUserFilter(filter) {
    this.userFilter = filter;
    if (this.pagination.users) this.pagination.users.page = 1;
    this.renderUsers();
  },

  filterUsers(query) {
    this.userSearchQuery = query;
    if (this.pagination.users) this.pagination.users.page = 1;
    this.renderUsers();
  },

  renderReferrerSelectOptions(selectedEmail = '') {
    this.renderDetailReferrerOptions(selectedEmail);
  },

  // ==========================================
  // DEDICATED USER DETAIL PAGE CONTROLLER (NOT A MODAL)
  // ==========================================
  openUserDetail(email = null) {
    if (!email) {
      this.openUserAdd();
      return;
    }

    if (!BookingData.hasPermission('manage_permissions') && !BookingData.hasPermission('manage_users')) {
      Toast.show('Bạn không có quyền quản trị hoặc phân quyền người dùng!', 'error', 'Từ chối quyền');
      return;
    }

    const listView = document.getElementById('users-list-view');
    const detailView = document.getElementById('user-detail-view');
    const addView = document.getElementById('user-add-view');
    if (!detailView) return;

    if (listView) listView.classList.add('hidden');
    if (addView) addView.classList.add('hidden');
    detailView.classList.remove('hidden');
    this.syncHeaderBackButton();

    const breadcrumbName = document.getElementById('user-detail-breadcrumb-name');
    const pageTitle = document.getElementById('user-detail-page-title');
    const isEditInput = document.getElementById('user-detail-is-edit');
    const emailInput = document.getElementById('user-detail-email');
    const emailHint = document.getElementById('user-detail-email-hint');
    const nameInput = document.getElementById('user-detail-name');
    const deptInput = document.getElementById('user-detail-dept');
    const phoneInput = document.getElementById('user-detail-phone');
    const passwordInput = document.getElementById('user-detail-password');
    const passHint = document.getElementById('user-detail-pass-lock-hint');
    const refLockHint = document.getElementById('user-detail-ref-lock-hint');
    const avatarUrlInput = document.getElementById('user-detail-avatar-url');

    // Identity Banner elements
    const nameDisplay = document.getElementById('user-detail-name-display');
    const emailDisplay = document.getElementById('user-detail-email-display');
    const deptDisplay = document.getElementById('user-detail-dept-display');
    const roleBadge = document.getElementById('user-detail-role-badge');
    const superBadge = document.getElementById('user-detail-super-badge');

    const callerIsAdmin = BookingData.isSuperAdmin();
    let selectedRole = null;
    let selectedPerms = [];

    const user = BookingData.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (user) {
      const cleanName = BookingData.cleanUserName(user.full_name);
      if (breadcrumbName) breadcrumbName.textContent = cleanName;
      if (pageTitle) pageTitle.textContent = `Phân quyền: ${cleanName}`;
      const origEmailInput = document.getElementById('user-detail-original-email');
      if (origEmailInput) origEmailInput.value = user.email;

      if (emailInput) {
        emailInput.value = user.email;
        emailInput.readOnly = !callerIsAdmin;
        emailInput.className = callerIsAdmin
          ? 'w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 font-mono'
          : 'w-full text-xs bg-slate-100 border border-slate-200 rounded-xl p-2.5 text-slate-500 font-mono cursor-not-allowed';
      }
      if (emailHint) {
        emailHint.textContent = callerIsAdmin
          ? 'Admin cấp cao có quyền điều chỉnh địa chỉ email.'
          : 'Chỉ Admin cấp cao mới có thể thay đổi địa chỉ email.';
      }

      if (nameInput) nameInput.value = cleanName;
      if (deptInput) deptInput.value = user.department || '';
      if (phoneInput) {
        phoneInput.value = user.phone || '';
        phoneInput.readOnly = !callerIsAdmin;
        phoneInput.className = callerIsAdmin
          ? 'w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400'
          : 'w-full text-xs bg-slate-100 border border-slate-200 rounded-xl p-2.5 text-slate-500 cursor-not-allowed';
      }

      if (passwordInput) {
        passwordInput.value = '';
        passwordInput.placeholder = callerIsAdmin ? 'Nhập mật khẩu mới nếu muốn đặt lại...' : 'Chỉ Admin được phép đặt mật khẩu';
        passwordInput.disabled = !callerIsAdmin;
        passwordInput.readOnly = !callerIsAdmin;
        passwordInput.className = callerIsAdmin
          ? 'w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 font-medium'
          : 'w-full text-xs bg-slate-100 border border-slate-200 rounded-xl p-2.5 text-slate-500 font-medium cursor-not-allowed';
      }
      if (passHint) passHint.classList.toggle('hidden', callerIsAdmin);

      if (avatarUrlInput) avatarUrlInput.value = user.avatar || '';
      this.previewDetailAvatar(user.avatar, cleanName);

      this.renderDetailReferrerOptions(user.referrer_email || '');
      const refSelect = document.getElementById('user-detail-referrer');
      if (refSelect) refSelect.disabled = !callerIsAdmin;
      if (refLockHint) refLockHint.classList.toggle('hidden', callerIsAdmin);

      // Banner
      if (nameDisplay) nameDisplay.textContent = cleanName;
      if (emailDisplay) emailDisplay.textContent = user.email;
      if (deptDisplay) deptDisplay.innerHTML = `<svg class="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg> <span>Phòng Ban: ${user.department || 'Chưa cập nhật'}</span>`;
      const isTargetSuper = Boolean(user.is_super_admin) || user.role === 'admin';
      if (superBadge) {
        superBadge.classList.add('hidden');
      }

      let userRole = (user.role || '').toLowerCase().trim();
      if (isTargetSuper) {
        userRole = 'admin';
      } else if (userRole === 'manager' || userRole === 'lead') {
        userRole = 'approver';
      } else if (userRole === 'super_admin' || userRole === 'root_admin') {
        userRole = 'admin';
      } else if (!['admin', 'approver', 'requester'].includes(userRole)) {
        userRole = 'requester';
      }
      selectedRole = userRole;

      if (roleBadge) {
        roleBadge.textContent = BookingData.ROLE_LABELS[selectedRole] || selectedRole;
        roleBadge.className = `px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${BookingData.ROLE_BADGES[selectedRole] || 'bg-slate-100 text-slate-700'}`;
      }

      // Parse permissions safely (handle JSON string, array, or fallback preset)
      let permsList = user.permissions;
      if (typeof permsList === 'string') {
        try {
          permsList = JSON.parse(permsList);
        } catch (e) {
          permsList = permsList.split(',').map(s => s.trim());
        }
      }
      if (Array.isArray(permsList)) {
        selectedPerms = [...permsList];
      } else if (isTargetSuper) {
        selectedPerms = [...BookingData.ROLE_PERMISSIONS.admin];
      } else {
        selectedPerms = [...(BookingData.ROLE_PERMISSIONS[selectedRole] || BookingData.ROLE_PERMISSIONS.requester)];
      }

      this.renderUserDetailBookings(user.email);
    }

    // Role radio selection
    document.querySelectorAll('input[name="user-detail-role-radio"]').forEach(r => {
      r.checked = (r.value === selectedRole);
    });

    // Render granular checkboxes
    this.syncRolePresetCountLabels();
    this.renderDetailPermCheckboxes(selectedPerms);
    this.updateDetailPermCountBadge();

    // Scroll to top of window
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  showUsersList() {
    const listView = document.getElementById('users-list-view');
    const detailView = document.getElementById('user-detail-view');
    const addView = document.getElementById('user-add-view');
    if (detailView) detailView.classList.add('hidden');
    if (addView) addView.classList.add('hidden');
    if (listView) listView.classList.remove('hidden');
    this.syncHeaderBackButton();
    this.renderUsers();
    this.renderReferrers();
  },

  openUserModal(email = null) {
    if (email) {
      this.openUserDetail(email);
    } else {
      this.openUserAdd();
    }
  },

  closeUserModal() {
    this.showUsersList();
  },

  // ==========================================
  // DEDICATED USER ADD PAGE CONTROLLER
  // ==========================================
  openUserAdd() {
    if (!BookingData.hasPermission('manage_users')) {
      Toast.show('Bạn không có quyền thêm mới người dùng!', 'error', 'Từ chối quyền');
      return;
    }

    const listView = document.getElementById('users-list-view');
    const detailView = document.getElementById('user-detail-view');
    const addView = document.getElementById('user-add-view');
    if (!addView) return;

    if (listView) listView.classList.add('hidden');
    if (detailView) detailView.classList.add('hidden');
    addView.classList.remove('hidden');
    this.syncHeaderBackButton();

    // Reset form fields
    const nameEl = document.getElementById('user-add-name');
    const emailEl = document.getElementById('user-add-email');
    const phoneEl = document.getElementById('user-add-phone');
    const deptEl = document.getElementById('user-add-dept');
    const passEl = document.getElementById('user-add-password');
    const avatarEl = document.getElementById('user-add-avatar-url') || document.getElementById('user-add-avatar');

    if (nameEl) nameEl.value = '';
    if (emailEl) emailEl.value = '';
    if (phoneEl) phoneEl.value = '';
    if (deptEl) deptEl.value = '';
    if (passEl) passEl.value = '';
    if (avatarEl) avatarEl.value = '';

    this.previewAddAvatar('', 'U');
    this.renderAddReferrerOptions('');

    // Default to requester role
    this.syncRolePresetCountLabels();
    const reqRadio = document.querySelector('input[name="user-add-role-radio"][value="requester"]');
    if (reqRadio) reqRadio.checked = true;
    this.onAddRolePresetChange('requester');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  syncRolePresetCountLabels() {
    const total = (BookingData.ALL_PERMISSIONS || []).length;
    const reqCount = (BookingData.ROLE_PERMISSIONS?.requester || []).length;
    const appCount = (BookingData.ROLE_PERMISSIONS?.approver || []).length;
    ['user-detail-preset-req-count', 'user-add-preset-req-count'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = `${reqCount}/${total} quyền`;
    });
    ['user-detail-preset-app-count', 'user-add-preset-app-count'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = `${appCount}/${total} quyền`;
    });
  },

  previewAddAvatar(url, fallbackName = 'U') {
    const container = document.getElementById('user-add-avatar-container');
    if (!container) return;
    if (url && (url.startsWith('data:image') || url.startsWith('http://') || url.startsWith('https://'))) {
      container.innerHTML = `<img src="${url}" alt="Avatar" class="w-full h-full object-cover">`;
    } else {
      const initial = (fallbackName || 'U').charAt(0).toUpperCase();
      container.innerHTML = `<span class="text-slate-700 font-bold text-xl">${initial}</span>`;
    }
  },

  renderAddReferrerOptions(selectedEmail = '') {
    const select = document.getElementById('user-add-referrer');
    if (!select) return;
    const users = (BookingData.users || []).filter(u => u.email);
    select.innerHTML = `
      <option value="">-- Không có người giới thiệu (Tài khoản gốc) --</option>
      ${users.map(u => `
        <option value="${u.email}" ${u.email.toLowerCase() === (selectedEmail || '').toLowerCase() ? 'selected' : ''}>
          ${BookingData.cleanUserName(u.full_name)} (${u.email})
        </option>
      `).join('')}
    `;
  },

  onAddRolePresetChange(role) {
    const presetPerms = BookingData.ROLE_PERMISSIONS[role] || [];
    this.renderAddPermCheckboxes(presetPerms);
    this.updateAddPermCountBadge();

    // Update banner badge
    const roleBadge = document.getElementById('user-add-role-badge');
    if (roleBadge) {
      roleBadge.textContent = BookingData.ROLE_LABELS[role] || role;
      roleBadge.className = `px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${BookingData.ROLE_BADGES[role] || 'bg-slate-100 text-slate-700'}`;
    }
  },

  renderAddPermCheckboxes(selectedKeys = []) {
    const container = document.getElementById('user-add-perm-grid');
    if (!container) return;

    const groups = {};
    BookingData.ALL_PERMISSIONS.forEach(p => {
      if (!groups[p.group]) groups[p.group] = [];
      groups[p.group].push(p);
    });

    container.innerHTML = Object.keys(groups).map(grpName => {
      const perms = groups[grpName];
      return `
        <div class="py-3.5 first:pt-2 last:pb-0 space-y-2">
          <p class="font-mono text-xs font-semibold uppercase tracking-wider text-slate-900 flex items-center justify-between">
            <span>${grpName}</span>
            <span class="text-[11px] text-slate-400 font-semibold">${perms.length} chức năng</span>
          </p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            ${perms.map(p => {
              const checked = selectedKeys.includes(p.key) ? 'checked' : '';
              return `
                <label class="flex items-start gap-2.5 p-2 rounded-lg hover:bg-slate-50 cursor-pointer text-xs transition-colors">
                  <input type="checkbox" name="user-add-perm-checkbox" value="${p.key}" ${checked} onchange="BookingUI.updateAddPermCountBadge()" class="mt-0.5 w-4 h-4 rounded text-slate-900 focus:ring-slate-900 border-slate-300 cursor-pointer">
                  <div class="min-w-0">
                    <span class="font-semibold text-slate-900 block leading-tight">${p.label}</span>
                    <span class="text-[10px] text-slate-400 block mt-0.5">${p.desc}</span>
                  </div>
                </label>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }).join('');
  },

  toggleAllAddPermCheckboxes(checked) {
    document.querySelectorAll('input[name="user-add-perm-checkbox"]').forEach(cb => {
      cb.checked = checked;
    });
    this.updateAddPermCountBadge();
  },

  updateAddPermCountBadge() {
    const total = BookingData.ALL_PERMISSIONS.length;
    const checked = document.querySelectorAll('input[name="user-add-perm-checkbox"]:checked').length;
    const badge = document.getElementById('user-add-perm-count-badge');
    if (badge) {
      badge.textContent = `${checked}/${total} quyền`;
    }
  },

  async saveUserFromAdd() {
    const email = document.getElementById('user-add-email')?.value.trim().toLowerCase();
    const name = document.getElementById('user-add-name')?.value.trim();
    const dept = document.getElementById('user-add-dept')?.value.trim();
    const phone = document.getElementById('user-add-phone')?.value.trim();
    const password = document.getElementById('user-add-password')?.value.trim() || '';
    const referrerEmail = document.getElementById('user-add-referrer')?.value.trim().toLowerCase();
    const avatarUrl = (document.getElementById('user-add-avatar-url') || document.getElementById('user-add-avatar'))?.value.trim();
    const roleRadio = document.querySelector('input[name="user-add-role-radio"]:checked');
    const role = roleRadio ? roleRadio.value : '';

    if (!email || !name) {
      Toast.show('Vui lòng điền đầy đủ Email và Họ tên!', 'error');
      return;
    }

    if (!role) {
      Toast.show('Vui lòng chọn 1 cấp bậc phân quyền cho tài khoản!', 'error');
      return;
    }

    if (password && password.length < 6) {
      Toast.show('Mật khẩu khởi tạo phải có ít nhất 6 ký tự!', 'error');
      return;
    }

    // Collect checked permissions
    const checkedPerms = [];
    document.querySelectorAll('input[name="user-add-perm-checkbox"]:checked').forEach(cb => {
      checkedPerms.push(cb.value);
    });

    const btnTop = document.getElementById('btn-user-add-top');
    const btnBottom = document.getElementById('btn-user-add-bottom');
    const btnTopText = document.getElementById('btn-user-add-top-text');
    const btnBottomText = document.getElementById('btn-user-add-bottom-text');

    if (btnTop) { btnTop.disabled = true; btnTop.classList.add('opacity-70', 'cursor-wait'); }
    if (btnBottom) { btnBottom.disabled = true; btnBottom.classList.add('opacity-70', 'cursor-wait'); }
    if (btnTopText) btnTopText.textContent = 'Đang tạo tài khoản...';
    if (btnBottomText) btnBottomText.textContent = 'Đang tạo tài khoản...';

    try {
      const res = await BookingData.addUser({
        email,
        full_name: name,
        department: dept,
        phone,
        password,
        referrer_email: referrerEmail || '',
        role,
        permissions: checkedPerms,
        avatar: avatarUrl || ''
      });

      if (res.success) {
        if (res.passwordSet || password) {
          Toast.show(
            `Đã tạo tài khoản ${email} và kích hoạt đăng nhập trên Supabase Authentication!`,
            'success',
            'Tạo người dùng thành công'
          );
        } else {
          Toast.show(
            `Đã tạo tài khoản ${email} trên Authentication và gửi email mời đặt mật khẩu!`,
            'success',
            'Tạo người dùng thành công'
          );
        }
        this.showUsersList();
        if (window.App) App.updateUserBadge();
        this.applyRolePermissions();
      } else {
        Toast.show(res.error || 'Không thể tạo người dùng.', 'error');
      }
    } finally {
      if (btnTop) { btnTop.disabled = false; btnTop.classList.remove('opacity-70', 'cursor-wait'); }
      if (btnBottom) { btnBottom.disabled = false; btnBottom.classList.remove('opacity-70', 'cursor-wait'); }
      if (btnTopText) btnTopText.textContent = 'Tạo Tài Khoản Ngay';
      if (btnBottomText) btnBottomText.textContent = 'Xác Nhận Tạo Người Dùng';
    }
  },

  previewDetailAvatar(url, fallbackName = 'U') {
    const container = document.getElementById('user-detail-avatar-container');
    if (!container) return;
    if (url && (url.startsWith('data:image') || url.startsWith('http://') || url.startsWith('https://'))) {
      container.innerHTML = `<img src="${url}" alt="Avatar" class="w-full h-full object-cover block max-w-full max-h-full">`;
    } else {
      const initial = (fallbackName || 'U').charAt(0).toUpperCase();
      container.innerHTML = `<span class="text-slate-700 font-bold text-xl">${initial}</span>`;
    }
  },

  renderDetailReferrerOptions(selectedEmail = '') {
    const select = document.getElementById('user-detail-referrer');
    if (!select) return;
    const users = (BookingData.users || []).filter(u => u.email);
    select.innerHTML = `
      <option value="">-- Không có người giới thiệu (Tài khoản gốc) --</option>
      ${users.map(u => `
        <option value="${u.email}" ${u.email.toLowerCase() === (selectedEmail || '').toLowerCase() ? 'selected' : ''}>
          ${BookingData.cleanUserName(u.full_name)} (${u.email})
        </option>
      `).join('')}
    `;
  },

  onDetailRolePresetChange(role) {
    const presetPerms = BookingData.ROLE_PERMISSIONS[role] || [];
    this.renderDetailPermCheckboxes(presetPerms);
    this.updateDetailPermCountBadge();

    // Update banner badge
    const roleBadge = document.getElementById('user-detail-role-badge');
    if (roleBadge) {
      roleBadge.textContent = BookingData.ROLE_LABELS[role] || role;
      roleBadge.className = `px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${BookingData.ROLE_BADGES[role] || 'bg-slate-100 text-slate-700'}`;
    }
  },

  renderDetailPermCheckboxes(selectedKeys = []) {
    const container = document.getElementById('user-detail-perm-grid');
    if (!container) return;

    const groups = {};
    BookingData.ALL_PERMISSIONS.forEach(p => {
      if (!groups[p.group]) groups[p.group] = [];
      groups[p.group].push(p);
    });

    container.innerHTML = Object.keys(groups).map(grpName => {
      const perms = groups[grpName];
      return `
        <div class="py-3.5 first:pt-2 last:pb-0 space-y-2">
          <p class="font-mono text-xs font-semibold uppercase tracking-wider text-slate-900 flex items-center justify-between">
            <span>${grpName}</span>
            <span class="text-[11px] text-slate-400 font-semibold">${perms.length} chức năng</span>
          </p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            ${perms.map(p => {
              const checked = selectedKeys.includes(p.key) ? 'checked' : '';
              return `
                <label class="flex items-start gap-2.5 p-2 rounded-lg hover:bg-slate-50 cursor-pointer text-xs transition-colors">
                  <input type="checkbox" name="user-detail-perm-checkbox" value="${p.key}" ${checked} onchange="BookingUI.updateDetailPermCountBadge()" class="mt-0.5 w-4 h-4 rounded text-slate-900 focus:ring-slate-900 border-slate-300 cursor-pointer">
                  <div class="min-w-0">
                    <span class="font-semibold text-slate-900 block leading-tight">${p.label}</span>
                    <span class="text-[10px] text-slate-400 block mt-0.5">${p.desc}</span>
                  </div>
                </label>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }).join('');
  },

  toggleAllDetailPermCheckboxes(checked) {
    document.querySelectorAll('input[name="user-detail-perm-checkbox"]').forEach(cb => {
      cb.checked = checked;
    });
    this.updateDetailPermCountBadge();
  },

  updateDetailPermCountBadge() {
    const total = BookingData.ALL_PERMISSIONS.length;
    const checked = document.querySelectorAll('input[name="user-detail-perm-checkbox"]:checked').length;
    const badge = document.getElementById('user-detail-perm-count-badge');
    if (badge) {
      badge.textContent = `${checked}/${total} quyền`;
    }
  },

  renderUserDetailBookings(email) {
    const tbody = document.getElementById('user-detail-bookings-tbody') || document.getElementById('user-detail-booking-tbody');
    const countBadge = document.getElementById('user-detail-booking-count');
    const tableWrap = document.getElementById('user-detail-bookings-table-wrap');
    const emptyBox = document.getElementById('user-detail-bookings-empty');
    if (!tbody) return;

    if (!email) {
      if (tableWrap) tableWrap.classList.add('hidden');
      if (emptyBox) emptyBox.classList.remove('hidden');
      tbody.innerHTML = '';
      if (countBadge) countBadge.textContent = '0 đơn';
      return;
    }

    const emailLower = email.toLowerCase().trim();
    const bookings = (BookingData.bookings || []).filter(b =>
      ((b.created_by || '').toLowerCase().trim() === emailLower) ||
      ((b.requester_email || '').toLowerCase().trim() === emailLower)
    );

    if (countBadge) countBadge.textContent = `${bookings.length} đơn`;

    if (bookings.length === 0) {
      if (tableWrap) tableWrap.classList.add('hidden');
      if (emptyBox) emptyBox.classList.remove('hidden');
      tbody.innerHTML = '';
      return;
    }
    if (tableWrap) tableWrap.classList.remove('hidden');
    if (emptyBox) emptyBox.classList.add('hidden');

    tbody.innerHTML = bookings.map(b => {
      const bTechId = b.tech_id || b.technician_id;
      const tech = (BookingData.technicians || []).find(t => t.tech_id === bTechId || t.id === bTechId);
      const bDate = b.booking_date || b.date;
      const bId = b.booking_id || b.id || 'BK-xxx';
      const isMulti = b.end_date && b.end_date !== bDate;
      const dateText = isMulti ? `${bDate} → ${b.end_date}` : bDate;
      const statusClass = BookingData.STATUS_CLASSES[b.status] || 'bg-slate-100 text-slate-600';
      const statusLabel = BookingData.STATUS_LABELS[b.status] || b.status;

      const techAvatarHtml = tech && tech.avatar
        ? `<img src="${tech.avatar}" alt="${tech.name}" class="w-6 h-6 rounded-full object-cover flex-shrink-0 border border-slate-200 shadow-2xs">`
        : `<span class="w-6 h-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-[10px] font-bold flex-shrink-0">${tech ? tech.name.slice(0, 1) : '?'}</span>`;

      return `
        <tr onclick="BookingUI.openDetailModal('${bId}')" class="hover:bg-slate-50/80 transition-colors cursor-pointer group">
          <td class="py-2.5 px-3">
            <span class="font-bold text-slate-900 font-mono tracking-wide text-xs bg-slate-100 group-hover:bg-slate-100 group-hover:text-slate-900 px-2 py-0.5 rounded-md border border-slate-200/60 transition-colors">${bId}</span>
          </td>
          <td class="py-2.5 px-3">
            <div class="font-bold text-slate-900 text-xs">${b.title || 'Task kỹ thuật'}</div>
            ${b.location ? `<div class="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5"><svg class="w-3 h-3 text-slate-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg><span class="truncate">${b.location}</span></div>` : ''}
          </td>
          <td class="py-2.5 px-3">
            <div class="flex items-center gap-2">
              ${techAvatarHtml}
              <span class="font-medium text-slate-700 text-xs truncate">${tech ? tech.name : 'Chưa phân công'}</span>
            </div>
          <td class="py-2.5 px-3 font-mono text-[11px] text-slate-600 font-medium">
            <div>${dateText}</div>
            <div class="text-[10px] text-slate-400 font-mono">${(b.start_time || '08:00').slice(0, 5)} - ${(b.end_time || '17:00').slice(0, 5)}</div>
          </td>
          <td class="py-2.5 px-3">
            <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${statusClass}">
              ${statusLabel}
            </span>
          </td>
          <td class="py-2.5 px-3 text-right">
            <button type="button" onclick="event.stopPropagation(); BookingUI.openDetailModal('${bId}')" class="px-2.5 py-1 rounded-lg text-xs font-bold text-slate-900 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 hover:border-slate-400 transition-colors cursor-pointer inline-flex items-center gap-1 shadow-2xs">
              <span>Chi tiết</span>
              <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
            </button>
          </td>
        </tr>
      `;
    }).join('');
  },

  async saveUserFromDetail() {
    const isEdit = document.getElementById('user-detail-is-edit')?.value === 'true';
    const origEmail = document.getElementById('user-detail-original-email')?.value.trim().toLowerCase();
    const email = document.getElementById('user-detail-email')?.value.trim().toLowerCase();
    const name = document.getElementById('user-detail-name')?.value.trim();
    const dept = document.getElementById('user-detail-dept')?.value.trim();
    const phone = document.getElementById('user-detail-phone')?.value.trim();
    const password = document.getElementById('user-detail-password')?.value.trim() || '';
    const referrerEmail = document.getElementById('user-detail-referrer')?.value.trim().toLowerCase();
    const avatarUrl = (document.getElementById('user-detail-avatar-url') || document.getElementById('user-detail-avatar'))?.value.trim();
    const roleRadio = document.querySelector('input[name="user-detail-role-radio"]:checked');
    const role = roleRadio ? roleRadio.value : '';

    if (!email || !name) {
      Toast.show('Vui lòng điền đầy đủ Email và Họ tên!', 'error');
      return;
    }

    if (!role) {
      Toast.show('Vui lòng chọn 1 cấp bậc phân quyền cho tài khoản!', 'error');
      return;
    }

    if (password && password.length < 6) {
      Toast.show('Mật khẩu phải có ít nhất 6 ký tự!', 'error');
      return;
    }

    // Collect checked permissions
    const checkedPerms = [];
    document.querySelectorAll('input[name="user-detail-perm-checkbox"]:checked').forEach(cb => {
      checkedPerms.push(cb.value);
    });

    if (window.SystemLoader) {
      window.SystemLoader.show(
        isEdit ? 'Đang lưu thông tin & phân quyền…' : 'Đang tạo tài khoản người dùng…',
        'Đang đồng bộ Database & tài khoản Supabase Auth…'
      );
    }

    try {
      if (isEdit) {
        const payload = {
          full_name: name,
          department: dept,
          phone,
          password,
          role,
          permissions: checkedPerms,
          referrer_email: referrerEmail || ''
        };
        if (email && origEmail && email !== origEmail) {
          payload.new_email = email;
        }
        if (avatarUrl) payload.avatar = avatarUrl;
        const res = await BookingData.updateUser(origEmail || email, payload);
        if (res.success) {
          Toast.show(
            password
              ? `Đã cập nhật hồ sơ & đổi mật khẩu người dùng ${email} thành công!`
              : `Đã cập nhật hồ sơ & phân quyền người dùng ${email} thành công!`,
            'success'
          );
        } else {
          Toast.show(res.error, 'error');
          return;
        }
      } else {
        const res = await BookingData.addUser({
          email,
          full_name: name,
          department: dept,
          phone,
          password,
          referrer_email: referrerEmail || '',
          role,
          permissions: checkedPerms,
          avatar: avatarUrl || ''
        });
        if (res.success) {
          Toast.show(`Đã thêm mới người dùng ${email}`, 'success');
        } else {
          Toast.show(res.error, 'error');
          return;
        }
      }

      this.showUsersList();
      if (window.App) App.updateUserBadge();
      this.applyRolePermissions();
    } finally {
      if (window.SystemLoader) window.SystemLoader.hide();
    }
  },

  // Backward compatible methods
  onUserRolePresetChange(role) {
    this.onDetailRolePresetChange(role);
  },

  renderUserPermCheckboxes(selectedKeys = []) {
    this.renderDetailPermCheckboxes(selectedKeys);
  },

  toggleAllPermCheckboxes(checked) {
    this.toggleAllDetailPermCheckboxes(checked);
  },

  saveUser(e) {
    if (e) e.preventDefault();
    this.saveUserFromDetail();
  },

  async deleteUser(email) {
    if (!confirm(`Bạn có chắc chắn muốn xóa tài khoản ${email} khỏi hệ thống? Tài khoản đăng nhập Supabase Auth cũng sẽ bị xóa.`)) {
      return;
    }
    if (window.SystemLoader) {
      window.SystemLoader.show('Đang xóa tài khoản người dùng…', 'Đang thu hồi quyền truy cập trên máy chủ…');
    }
    try {
      const res = await BookingData.deleteUser(email);
      if (res.success) {
        Toast.show(`Đã xóa người dùng ${email} và thu hồi tài khoản đăng nhập.`, 'info');
        this.renderUsers();
      } else {
        Toast.show(res.error, 'error');
      }
    } finally {
      if (window.SystemLoader) window.SystemLoader.hide();
    }
  },

  // ==========================================
  // USER PROFILE & SECURITY MODAL CONTROLLER
  // ==========================================
  openProfileModal(targetEmail = null) {
    const modal = document.getElementById('user-profile-modal');
    if (!modal) return;

    const callerIsAdmin = BookingData.isSuperAdmin();
    const emailToLoad = (targetEmail && callerIsAdmin) ? targetEmail : (BookingData.currentUser?.email || '');
    const user = BookingData.users.find(u => u.email.toLowerCase() === emailToLoad.toLowerCase()) || BookingData.currentUser;
    if (!user) return;

    this.profileTargetEmail = user.email;
    const calendarPanel = document.getElementById('google-calendar-connect-panel');
    const currentTech = BookingData.technicians.find(t => (t.email || '').toLowerCase() === (BookingData.currentUser?.email || '').toLowerCase());
    if (calendarPanel) {
      calendarPanel.classList.toggle('hidden', !currentTech || (targetEmail && callerIsAdmin && targetEmail.toLowerCase() !== (BookingData.currentUser?.email || '').toLowerCase()));
      if (currentTech && !calendarPanel.classList.contains('hidden')) this.loadGoogleCalendarStatus();
    }

    const cleanName = BookingData.cleanUserName(user.full_name);

    // Hero banner identity
    const displayNameEl = document.getElementById('profile-display-name');
    if (displayNameEl) displayNameEl.textContent = cleanName || user.full_name || 'Người dùng';

    const displayEmailEl = document.getElementById('profile-display-email');
    if (displayEmailEl) {
      displayEmailEl.innerHTML = `
        <svg class="w-3.5 h-3.5 text-accent-600 inline-block shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        <span>${user.email}</span>
      `;
    }

    const displayRoleBadge = document.getElementById('profile-display-role-badge');
    if (displayRoleBadge) {
      const roleLabels = { admin: 'Quản Trị Viên', manager: 'Quản Lý', technician: 'Kỹ Sư', user: 'Thành Viên' };
      displayRoleBadge.textContent = roleLabels[user.role] || (user.role || 'Thành Viên').toUpperCase();
    }

    // Avatar preview & input
    const avatarInput = document.getElementById('profile-avatar-input');
    if (avatarInput) avatarInput.value = user.avatar || '';
    this.syncProfileAvatarInputState(user.avatar || '');
    const fileInput = document.getElementById('profile-avatar-file-input');
    if (fileInput) fileInput.value = '';
    this.updateProfileAvatarPreview(user.avatar, cleanName);

    // Hide URL field initially
    const urlFieldWrap = document.getElementById('profile-avatar-url-field-wrap');
    if (urlFieldWrap) urlFieldWrap.classList.add('hidden');

    // Personal info
    const nameInput = document.getElementById('profile-name-input');
    const phoneInput = document.getElementById('profile-phone-input');
    const deptInput = document.getElementById('profile-dept-input');
    const emailInput = document.getElementById('profile-email-input');
    const referrerInput = document.getElementById('profile-referrer-input');

    if (nameInput) nameInput.value = cleanName || '';
    if (phoneInput) phoneInput.value = user.phone || '';
    if (deptInput) deptInput.value = user.department || '';
    if (emailInput) emailInput.value = user.email || '';
    if (referrerInput) {
      referrerInput.value = user.referrer_email || '';
    }

    // Reset and collapse password accordion
    const oldPassGroup = document.getElementById('profile-old-pass-group');
    if (oldPassGroup) oldPassGroup.style.display = callerIsAdmin ? 'none' : 'block';
    this.togglePasswordAccordion(false);
    if (window.PWANotificationManager && typeof PWANotificationManager.renderProfilePushStatus === 'function') {
      PWANotificationManager.renderProfilePushStatus();
    }

    // Open full-screen modal & lock background scroll
    document.body.classList.add('overflow-hidden');
    if (window.App && App.openModalEl) App.openModalEl(modal);
    else {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }
  },

  closeProfileModal() {
    const modal = document.getElementById('user-profile-modal');
    if (modal) {
      if (window.App && App.closeModalEl) {
        App.closeModalEl(modal, () => document.body.classList.remove('overflow-hidden'));
        return;
      }
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
    document.body.classList.remove('overflow-hidden');
  },

  togglePasswordAccordion(forceState = null) {
    const body = document.getElementById('profile-password-accordion-body');
    const chevron = document.getElementById('profile-pass-chevron');
    const toggleText = document.getElementById('profile-pass-toggle-text');
    const subText = document.getElementById('profile-pass-accordion-sub');
    if (!body) return;

    const willOpen = forceState !== null ? forceState : body.classList.contains('hidden');

    if (willOpen) {
      body.classList.remove('hidden');
      if (chevron) chevron.classList.add('rotate-180');
      if (toggleText) toggleText.textContent = 'Thu gọn';
      if (subText) subText.textContent = 'Nhập mật khẩu mới nếu muốn thay đổi thông tin xác thực';
    } else {
      body.classList.add('hidden');
      if (chevron) chevron.classList.remove('rotate-180');
      if (toggleText) toggleText.textContent = 'Đổi mật khẩu';
      if (subText) subText.textContent = 'Nhấn để mở rộng nếu cần đổi mật khẩu đăng nhập';

      // Clear password inputs when collapsed
      const oldPass = document.getElementById('profile-old-password');
      const newPass = document.getElementById('profile-new-password');
      const confirmPass = document.getElementById('profile-confirm-password');
      if (oldPass) oldPass.value = '';
      if (newPass) newPass.value = '';
      if (confirmPass) confirmPass.value = '';
    }
  },

  toggleProfileAvatarUrlInput() {
    const wrap = document.getElementById('profile-avatar-url-field-wrap');
    if (!wrap) return;
    const isHidden = wrap.classList.toggle('hidden');
    if (!isHidden) {
      const input = document.getElementById('profile-avatar-input');
      if (input) input.focus();
    }
  },

  async loadGoogleCalendarStatus() {
    const client = window.SupabaseConfig?.getClient();
    if (!client) return;
    const { data, error } = await client.functions.invoke('google-calendar', { body: { action: 'status' } });
    const status = document.getElementById('google-calendar-connect-status');
    const connect = document.getElementById('google-calendar-connect-button');
    const disconnect = document.getElementById('google-calendar-disconnect-button');
    if (error || data?.error) { if (status) status.textContent = data?.error || 'Không tải được trạng thái kết nối.'; return; }
    if (status) status.textContent = data.connected ? `Đã kết nối ${data.email || 'Google Calendar'}. Task đã duyệt sẽ được đồng bộ.` : 'Kết nối lịch cá nhân để tự đồng bộ task đã duyệt.';
    connect?.classList.toggle('hidden', !!data.connected);
    disconnect?.classList.toggle('hidden', !data.connected);
  },

  async connectGoogleCalendar() {
    const client = window.SupabaseConfig?.getClient();
    if (window.SystemLoader) {
      window.SystemLoader.show('Đang kết nối Google Calendar…', 'Đang khởi tạo phiên xác thực Google OAuth…');
    }
    try {
      const { data, error } = client ? await client.functions.invoke('google-calendar', { body: { action: 'connect' } }) : { error: true };
      if (error || !data?.url) return Toast.show(data?.error || 'Chưa cấu hình Google OAuth trên máy chủ.', 'error');
      window.location.assign(data.url);
    } finally {
      if (window.SystemLoader) window.SystemLoader.hide();
    }
  },

  async disconnectGoogleCalendar() {
    const client = window.SupabaseConfig?.getClient();
    if (window.SystemLoader) {
      window.SystemLoader.show('Đang ngắt kết nối Google Calendar…', 'Đang cập nhật trạng thái đồng bộ trên máy chủ…');
    }
    try {
      const { data, error } = client ? await client.functions.invoke('google-calendar', { body: { action: 'disconnect' } }) : { error: true };
      if (error || data?.error) return Toast.show(data?.error || 'Không thể ngắt kết nối.', 'error');
      Toast.show('Đã ngắt kết nối Google Calendar.', 'success');
      this.loadGoogleCalendarStatus();
    } finally {
      if (window.SystemLoader) window.SystemLoader.hide();
    }
  },

  updateProfileAvatarPreview(url, name = '') {
    const previewEl = document.getElementById('profile-avatar-preview');
    if (!previewEl) return;
    if (url && (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:image/'))) {
      previewEl.innerHTML = `<img src="${url}" alt="Avatar" class="w-full h-full object-cover">`;
    } else {
      const initials = (name || BookingData.currentUser?.full_name || 'U').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
      previewEl.innerHTML = `<span>${initials}</span>`;
    }
  },

  handleAvatarFileUpload(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    // Check size limit: Max 5MB raw image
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
        // Smart Canvas Resize & Center Square Crop (256x256)
        const targetSize = 256;
        const canvas = document.createElement('canvas');
        canvas.width = targetSize;
        canvas.height = targetSize;
        const ctx = canvas.getContext('2d');

        // Center square crop calculations (object-fit: cover)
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

        // Export to optimized JPEG (quality 0.88 -> ~20KB)
        const compressedBase64 = canvas.toDataURL('image/jpeg', 0.88);
        const approxKb = (compressedBase64.length * 0.75 / 1024).toFixed(1);

        const input = document.getElementById('profile-avatar-input');
        if (input) input.value = compressedBase64;
        this.syncProfileAvatarInputState(compressedBase64);
        this.updateProfileAvatarPreview(compressedBase64);
        Toast.show(`Đã nén và tối ưu ảnh avatar sắc nét (~${approxKb} KB)! Bấm "Lưu Thay Đổi" để hoàn tất.`, 'success');
      };
      img.onerror = () => {
        Toast.show('Không thể xử lý định dạng ảnh này. Vui lòng chọn file PNG, JPG hoặc WebP!', 'error');
      };
      img.src = uploadEvent.target.result;
    };
    reader.onerror = () => {
      Toast.show('Không thể đọc file ảnh, vui lòng thử lại!', 'error');
    };
    reader.readAsDataURL(file);
  },

  onProfileAvatarInput(url) {
    this.syncProfileAvatarInputState(url);
    this.updateProfileAvatarPreview(url);
  },

  syncProfileAvatarInputState(value) {
    const wrapper = document.getElementById('profile-avatar-url-field-wrap');
    const status = document.getElementById('profile-avatar-upload-status');
    const isUploadedImage = (value || '').startsWith('data:image/');
    wrapper?.classList.toggle('hidden', isUploadedImage);
    status?.classList.toggle('hidden', !isUploadedImage);
  },

  selectProfilePresetAvatar(url) {
    const input = document.getElementById('profile-avatar-input');
    if (input) input.value = url;
    this.syncProfileAvatarInputState(url);
    this.updateProfileAvatarPreview(url);
  },

  clearProfileAvatar() {
    const input = document.getElementById('profile-avatar-input');
    if (input) input.value = '';
    this.syncProfileAvatarInputState('');
    const fileInput = document.getElementById('profile-avatar-file-input');
    if (fileInput) fileInput.value = '';
    this.updateProfileAvatarPreview('');
  },

  async saveUserProfile(e) {
    if (e && e.preventDefault) e.preventDefault();
    const email = this.profileTargetEmail || BookingData.currentUser?.email;
    if (!email) return;

    const name = document.getElementById('profile-name-input')?.value.trim();
    const phone = document.getElementById('profile-phone-input')?.value.trim();
    const dept = document.getElementById('profile-dept-input')?.value.trim();
    const avatar = document.getElementById('profile-avatar-input')?.value.trim();

    if (!name) {
      Toast.show('Họ và tên không được để trống!', 'error');
      return;
    }

    const payload = {
      full_name: name,
      phone,
      department: dept,
      avatar
    };

    // If admin edited email or referrer
    if (BookingData.isSuperAdmin()) {
      const emailInput = document.getElementById('profile-email-input');
      const refInput = document.getElementById('profile-referrer-input');
      if (emailInput && emailInput.value.trim()) payload.new_email = emailInput.value.trim().toLowerCase();
      if (refInput && refInput.value !== undefined) payload.referrer_email = refInput.value.trim().toLowerCase();
    }

    // Password change check
    const oldPass = document.getElementById('profile-old-password')?.value || '';
    const newPass = document.getElementById('profile-new-password')?.value || '';
    const confirmPass = document.getElementById('profile-confirm-password')?.value || '';

    if (newPass) {
      if (newPass.length < 6) {
        Toast.show('Mật khẩu mới phải có tối thiểu 6 ký tự!', 'error');
        return;
      }
      if (newPass !== confirmPass) {
        Toast.show('Mật khẩu mới và xác nhận mật khẩu không trùng khớp!', 'error');
        return;
      }
      payload.old_password = oldPass;
      payload.new_password = newPass;
    }

    // UI Loading indicator on submit button + SystemLoader
    const submitBtn = document.querySelector('#profile-form button[type="submit"]');
    const origBtnHtml = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.classList.add('opacity-75', 'cursor-not-allowed');
    }
    if (window.SystemLoader) {
      window.SystemLoader.show('Đang lưu hồ sơ cá nhân…', 'Đang đồng bộ thông tin và bảo mật lên máy chủ…');
    }

    try {
      const res = await BookingData.updateUserProfile(email, payload);
      if (!res.success) {
        Toast.show(res.error, 'error');
        return;
      }

      Toast.show('Đã cập nhật ảnh đại diện & thông tin hồ sơ thành công!', 'success');
      this.closeProfileModal();
      this.renderUsers();
      this.render(); // Re-render calendar, timeline, my-bookings & approval cards
      if (window.App) {
        App.updateUserBadge();
        App.updateStats();
      }
    } catch (err) {
      Toast.show('Có lỗi xảy ra khi lưu: ' + (err?.message || err), 'error');
    } finally {
      if (window.SystemLoader) window.SystemLoader.hide();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.classList.remove('opacity-75', 'cursor-not-allowed');
        submitBtn.innerHTML = origBtnHtml;
      }
    }
  },

  // ==========================================
  // FLOATING ROLE BUBBLE FOR ADMIN
  // ==========================================
  toggleRoleBubble(forceState = null) {
    const menu = document.getElementById('admin-role-bubble-menu');
    const chevron = document.getElementById('bubble-chevron');
    if (!menu) return;

    const willOpen = forceState !== null ? forceState : menu.classList.contains('hidden');
    if (willOpen) {
      menu.classList.remove('hidden');
      if (chevron) chevron.classList.add('rotate-180');
    } else {
      menu.classList.add('hidden');
      if (chevron) chevron.classList.remove('rotate-180');
    }
  },

  // ==========================================
  // GOOGLE SIGN-IN SYSTEM & SUPER ADMIN
  // ==========================================
  openGoogleLoginModal() {
    const modal = document.getElementById('google-login-modal');
    if (modal) {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }
  },

  closeGoogleLoginModal() {
    const modal = document.getElementById('google-login-modal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
  },

  async executeLogin(email, password) {
    const result = await BookingData.loginWithEmailPassword(email, password);
    if (!result.success) {
      // Display error on Gatekeeper Login Screen
      const gateErrBox = document.getElementById('gatekeeper-error-box');
      const gateErrMsg = document.getElementById('gatekeeper-error-msg');
      if (gateErrBox && gateErrMsg) {
        gateErrMsg.textContent = result.message;
        gateErrBox.classList.remove('hidden');
      }

      Toast.show(result.message, 'error', 'Từ Chối Đăng Nhập');
      return false;
    }

    // Success: Hide errors and hide gatekeeper screen immediately
    const gateErrBox = document.getElementById('gatekeeper-error-box');
    if (gateErrBox) gateErrBox.classList.add('hidden');

    const gatekeeper = document.getElementById('login-gatekeeper-screen');
    if (gatekeeper) {
      gatekeeper.classList.add('hidden');
      gatekeeper.classList.remove('flex');
      gatekeeper.style.display = 'none';
      gatekeeper.style.pointerEvents = 'none';
    }

    const appLayout = document.getElementById('app-layout');
    if (appLayout) {
      appLayout.classList.remove('hidden');
      appLayout.classList.add('flex');
      appLayout.style.display = 'flex';
    }

    if (window.App) {
      App.checkAuthGate();
      App.updateUserBadge();
      App.updateStats();
    }
    this.applyRolePermissions();
    this.switchTab('timeline');
    const authBadge = result.user?.auth_verified ? ' (Đã xác thực Supabase Auth)' : '';
    Toast.show(`Đăng nhập thành công: ${result.user.full_name}${authBadge}`, 'success', 'K-Workspace');
    return true;
  },

  async handleGatekeeperSubmit(event) {
    if (event && event.preventDefault) event.preventDefault();
    const emailInput = document.getElementById('gatekeeper-email-input');
    const passInput = document.getElementById('gatekeeper-password-input');

    const email = emailInput ? emailInput.value.trim().toLowerCase() : '';
    let password = passInput ? passInput.value.trim() : '';

    if (!email) {
      Toast.show('Vui lòng nhập địa chỉ email!', 'error');
      if (emailInput) emailInput.focus();
      return;
    }
    if (!password) {
      Toast.show('Vui lòng nhập mật khẩu tài khoản!', 'error');
      if (passInput) passInput.focus();
      return;
    }

    await this.executeLogin(email, password);
  },

  async quickLogin(email, password = '') {
    const emailInput = document.getElementById('gatekeeper-email-input');
    const passInput = document.getElementById('gatekeeper-password-input');
    if (emailInput) emailInput.value = email;
    if (passInput) passInput.value = password;
    if (!password) {
      Toast.show('Vui lòng nhập mật khẩu!', 'info');
      if (passInput) passInput.focus();
      return;
    }
    await this.executeLogin(email, password);
  },

  togglePasswordVisibility(inputId = 'gatekeeper-password-input', iconId = 'gatekeeper-eye-icon') {
    const input = document.getElementById(inputId);
    const icon = document.getElementById(iconId);
    if (!input) return;

    if (input.type === 'password') {
      input.type = 'text';
      if (icon) {
        icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18"/>';
      }
    } else {
      input.type = 'password';
      if (icon) {
        icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>';
      }
    }
  },

  executeGatekeeperCustomLogin() {
    this.handleGatekeeperSubmit();
  },

  async loginWithSupabaseGoogleOAuth() {
    // 1. Check if running on local file:/// protocol
    if (window.location.protocol === 'file:') {
      const notice = 'Lưu ý: Google OAuth không thể chuyển hướng về giao thức mở file cục bộ (file:///). Bạn hãy nhập email Google vào ô trên để hệ thống xác thực trực tiếp với Database, hoặc mở dự án qua Live Server (http://localhost:5500).';
      const gateErrBox = document.getElementById('gatekeeper-error-box');
      const gateErrMsg = document.getElementById('gatekeeper-error-msg');
      if (gateErrBox && gateErrMsg) {
        gateErrMsg.textContent = notice;
        gateErrBox.classList.remove('hidden');
      }
      Toast.show(notice, 'warning', 'Chế Độ Cục Bộ (file:///)');
      const input = document.getElementById('gatekeeper-email-input');
      if (input) input.focus();
      return;
    }

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client && client.auth) {
      try {
        const { error } = await client.auth.signInWithOAuth({
          provider: 'google',
          options: {
            redirectTo: window.location.origin + window.location.pathname
          }
        });
        if (error) throw error;
        return;
      } catch (err) {
        console.warn('OAuth redirect notice:', err);
        const notice = 'Chưa cấu hình Google Provider trên Supabase Dashboard. Vui lòng nhập email Google vào ô trên để đăng nhập trực tiếp.';
        const gateErrBox = document.getElementById('gatekeeper-error-box');
        const gateErrMsg = document.getElementById('gatekeeper-error-msg');
        if (gateErrBox && gateErrMsg) {
          gateErrMsg.textContent = notice;
          gateErrBox.classList.remove('hidden');
        }
        Toast.show(notice, 'error', 'Supabase Provider Notice');
        const input = document.getElementById('gatekeeper-email-input');
        if (input) input.focus();
      }
    } else {
      const input = document.getElementById('gatekeeper-email-input');
      if (input) input.focus();
    }
  },
  });
}
