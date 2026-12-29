// Global App Shell & Multi-App Router Controller
const App = {
  currentView: 'intro-hub', // 'intro-hub' | 'booking-module'

  async init() {
    this.bindGlobalEvents();
    if (window.BookingData && typeof BookingData.initSession === 'function' && !BookingData.currentUser) {
      BookingData.initSession();
    }
    await this.checkSupabaseAuthCallback();

    // Khôi phục phiên Supabase Auth ngầm nếu chưa có dữ liệu user cục bộ
    if (window.BookingData && !BookingData.isAuthenticated() && window.SupabaseConfig) {
      const client = SupabaseConfig.getClient();
      if (client?.auth) {
        try {
          const { data: { session } } = await client.auth.getSession();
          if (session?.user) {
            await BookingData.establishAuthenticatedUser(session.user);
          }
        } catch (_) {}
      }
    }

    this.checkAuthGate();
    this.startClock();

    // Initialize Toast
    if (window.Toast) Toast.init();

    // Initialize Custom Role Dropdown
    this.initRoleDropdown();

    // Initialize Events Data (before BookingUI so initial #events render has local records ready)
    if (window.EventsData && typeof window.EventsData.init === 'function') {
      window.EventsData.init();
      if (window.EventsData._syncPromise && typeof window.EventsData._syncPromise.then === 'function') {
        window.EventsData._syncPromise.then(() => {
          if (String(window.BookingUI?.activeTab || '').startsWith('event-') && window.EventsUI) {
            EventsUI.render(window.BookingUI.activeTab);
          }
        });
      }
    }

    // Initialize Booking UI
    if (window.BookingUI) BookingUI.init();

    // Trigger Supabase Cloud Sync
    if (window.BookingData && typeof window.BookingData.syncWithSupabase === 'function') {
      window.BookingData.syncWithSupabase();
    }
  },

  checkAuthGate() {
    const isAuth = BookingData.isAuthenticated();
    const isLoginPage = window.location.pathname.endsWith('login.html');

    if (!isAuth) {
      if (!isLoginPage) {
        const params = new URLSearchParams(window.location.search || '');
        const loginHint = params.get('login_hint');
        window.location.replace(loginHint ? `login.html?login_hint=${encodeURIComponent(loginHint)}` : 'login.html');
      }
      return;
    }

    if (isLoginPage) {
      window.location.replace('index.html');
      return;
    }

    const appLayout = document.getElementById('app-layout');
    if (appLayout) {
      appLayout.classList.add('app-authenticated');
      appLayout.classList.remove('hidden');
      appLayout.classList.add('flex');
      appLayout.style.display = 'flex';
    }
    this.updateUserBadge();
    this.updateStats();
    if (window.BookingUI) {
      BookingUI.applyRolePermissions();
      BookingUI.render();
    }
  },

  async checkSupabaseAuthCallback() {
    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client && client.auth) {
      try {
        const hash = window.location.hash || '';
        const search = window.location.search || '';
        const hasAuthParams = hash.includes('access_token=') || hash.includes('type=recovery') || search.includes('code=');

        const { data: { session }, error } = await client.auth.getSession();
        if (session && session.user && session.user.email) {
          const recoveryFromUrl = new URLSearchParams(hash.slice(1)).get('type') === 'recovery';
          BookingData.passwordRecoverySession = recoveryFromUrl || sessionStorage.getItem('k_password_recovery') === '1';
          sessionStorage.removeItem('k_password_recovery');

          // Nếu đã đăng nhập với đúng tài khoản này rồi thì không cần gọi re-login lại tránh lỗi mạng làm mất phiên
          if (BookingData.currentUser && BookingData.currentUser.email?.toLowerCase() === session.user.email.toLowerCase()) {
            return;
          }

          const googleEmail = session.user.email;
          const result = await BookingData.loginWithGoogle(googleEmail);
          if (!result.success) {
            await client.auth.signOut();
            BookingData.currentUser = null;
            localStorage.removeItem('k_workspace_session');
            localStorage.removeItem('kcoffee_current_email');
            localStorage.removeItem('kcoffee_current_role');
            if (hasAuthParams && window.Toast) {
              Toast.show(result.message, 'error', 'Từ Chối Truy Cập');
            }
          } else {
            if (window.history && window.history.replaceState) {
              const cleanUrl = new URL(window.location.href);
              cleanUrl.searchParams.delete('code');
              cleanUrl.hash = '';
              window.history.replaceState(null, '', cleanUrl.pathname + cleanUrl.search);
            }
            this.checkAuthGate();
            if (BookingData.passwordRecoverySession && window.Toast) {
              Toast.show('Mở Hồ sơ cá nhân để đặt mật khẩu mới. Trong phiên khôi phục, có thể bỏ trống mật khẩu hiện tại.', 'info', 'Khôi phục mật khẩu');
            }
          }
        }
      } catch (err) {
        console.warn('Supabase auth session check notice:', err);
      }
    }
  },

  startClock() {
    const clockEl = document.getElementById('clock-display');
    const updateTime = () => {
      if (!clockEl) return;
      const now = new Date();
      const h = String(now.getHours()).padStart(2, '0');
      const m = String(now.getMinutes()).padStart(2, '0');
      clockEl.textContent = `${h}:${m}`;
    };
    updateTime();
    setInterval(updateTime, 1000);
  },

  bindGlobalEvents() {
    // App Launcher Toggle (9-dots menu)
    const launcherBtn = document.getElementById('btn-app-launcher');
    const launcherDropdown = document.getElementById('app-launcher-dropdown');

    if (launcherBtn && launcherDropdown) {
      launcherBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        launcherDropdown.classList.toggle('hidden');
      });

      document.addEventListener('click', (e) => {
        if (!launcherDropdown.contains(e.target) && !launcherBtn.contains(e.target)) {
          launcherDropdown.classList.add('hidden');
        }
      });
    }

    // Global Shortcut: Ctrl+K or Cmd+K to focus search input; Escape to close topmost popover/drawer/modal
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        const searchInput = document.getElementById('global-search-input');
        if (searchInput && searchInput.type !== 'hidden') {
          e.preventDefault();
          searchInput.focus();
          searchInput.select();
        }
        return;
      }

      if (e.key === 'Escape') {
        this.closeTopMostOverlay();
      }
    });

    // Browser / Android PWA Back Gesture Coordination
    window.addEventListener('popstate', () => {
      if (this.closeTopMostOverlay({ onlyBackdropLayers: true })) {
        if (window.BookingUI?.activeTab && window.history?.pushState) {
          const keepHash = `#${BookingUI.activeTab}`;
          if (window.location.hash !== keepHash) {
            try {
              window.history.pushState({ kTab: BookingUI.activeTab }, '', `${window.location.pathname}${window.location.search}${keepHash}`);
            } catch (_) {}
          }
        }
        return;
      }
      if (window.BookingUI && typeof BookingUI.switchTab === 'function') {
        const hashTab = (window.location.hash || '').replace(/^#/, '');
        const validTabs = ['overview', 'timeline', 'approval', 'my-bookings', 'technicians', 'users', 'companies', 'warehouse-labels', 'qr-studio', 'event-list', 'event-calls', 'event-invite', 'event-guests'];
        const targetTab = validTabs.includes(hashTab) ? hashTab : 'overview';
        if (BookingUI.activeTab !== targetTab) {
          BookingUI.switchTab(targetTab, { isBack: true, skipHistory: true });
        }
      }
    });

    // Network Connectivity Resilience (Field Mobile / PWA Offline <-> Online)
    window.addEventListener('offline', () => {
      if (window.BookingData && typeof BookingData.updateCloudStatus === 'function') {
        BookingData.updateCloudStatus(false, 'Mất kết nối mạng');
      }
      if (window.Toast) {
        Toast.show('Đang ở chế độ ngoại tuyến. Dữ liệu đã đồng bộ vẫn xem được.', 'warning', 'Mất kết nối mạng');
      }
    });

    window.addEventListener('online', () => {
      if (window.BookingData && typeof BookingData.syncWithSupabase === 'function') {
        BookingData.syncWithSupabase({ silent: true });
      }
      if (window.Toast) {
        Toast.show('Đã kết nối lại mạng và đồng bộ dữ liệu trực tiếp.', 'success', 'Đã trực tuyến');
      }
    });

    // Role Switcher Select
    const roleSelector = document.getElementById('role-select-input');
    if (roleSelector) {
      roleSelector.addEventListener('change', (e) => {
        const newRole = e.target.value;
        BookingData.switchRole(newRole);
        this.updateUserBadge();
        this.updateStats();
        Toast.show(`Đã chuyển vai trò sang: ${BookingData.currentUser.role_label}`, 'info');

        // Apply role permissions to tabs and views, and re-render calendar with new permissions!
        if (window.BookingUI) {
          BookingUI.applyRolePermissions();
          BookingUI.switchTab(BookingUI.activeTab);
          BookingUI.render();
          BookingUI.renderOverview();
          BookingUI.renderNotifications();
        }
      });
    }

    // Mobile Navigation Drawer Toggle (< 1024px)
    const drawerOpenBtn = document.getElementById('btn-mobile-menu-open');
    const drawerCloseBtn = document.getElementById('btn-mobile-menu-close');
    const drawerBackdrop = document.getElementById('mobile-drawer-backdrop');
    const drawerPanel = document.getElementById('mobile-drawer-panel');
    const dockMenuBtn = document.getElementById('btn-bottom-dock-menu');

    const openDrawer = () => {
      if (!drawerBackdrop || !drawerPanel) return;
      drawerBackdrop.classList.remove('hidden');
      this.syncBodyScrollLock();
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          drawerBackdrop.classList.remove('opacity-0');
          drawerBackdrop.classList.add('opacity-100');
          drawerPanel.classList.remove('-translate-x-full');
          drawerPanel.classList.add('is-open');
          this.syncBodyScrollLock();
        });
      });
    };

    const closeDrawer = () => {
      if (!drawerBackdrop || !drawerPanel) return;
      drawerBackdrop.classList.remove('opacity-100');
      drawerBackdrop.classList.add('opacity-0');
      drawerPanel.classList.add('-translate-x-full');
      drawerPanel.classList.remove('is-open');
      setTimeout(() => {
        if (drawerPanel.classList.contains('-translate-x-full')) {
          drawerBackdrop.classList.add('hidden');
          this.syncBodyScrollLock();
        }
      }, 300);
    };

    this.toggleMobileDrawer = (open) => {
      if (open) openDrawer();
      else closeDrawer();
    };

    if (drawerOpenBtn) drawerOpenBtn.addEventListener('click', openDrawer);
    if (dockMenuBtn) dockMenuBtn.addEventListener('click', openDrawer);
    if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', (e) => {
      if (e.target === drawerBackdrop) closeDrawer();
    });

    // Swipe-left gesture to close Mobile Drawer naturally on touch devices
    if (drawerPanel) {
      let touchStartX = 0;
      let touchStartY = 0;
      drawerPanel.addEventListener('touchstart', (e) => {
        if (e.touches && e.touches[0]) {
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
        }
      }, { passive: true });
      drawerPanel.addEventListener('touchend', (e) => {
        if (!e.changedTouches || !e.changedTouches[0]) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = Math.abs(e.changedTouches[0].clientY - touchStartY);
        if (dx < -60 && dy < 50) {
          closeDrawer();
        }
      }, { passive: true });
    }
  },

  // ROUTER: Switch between Overview Hub and Booking Modules
  navigateTo(viewName) {
    if (viewName === 'intro-hub' || viewName === 'overview') {
      if (window.BookingUI) BookingUI.switchTab('overview');
    } else {
      if (window.BookingUI) BookingUI.switchTab('timeline');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  updateStats() {
    const totalTechs = BookingData.technicians.length;
    const todayStr = BookingData.formatDateStr(new Date());

    // Active bookings today
    const busyTodayTechIds = new Set(
      BookingData.bookings
        .filter(b => b.booking_date === todayStr && (b.status === 'APPROVED' || b.status === 'PENDING'))
        .map(b => b.tech_id)
    );

    const availableCount = totalTechs - busyTodayTechIds.size;
    const pendingCount = BookingData.bookings.filter(b => b.status === 'PENDING').length;
    const userRole = BookingData.currentUser?.role;
    const isTechnician = userRole === 'technician' || Boolean(BookingData.currentUser?.is_technician);
    const isApprover = userRole === 'approver' || userRole === 'admin' || userRole === 'manager';
    const curEmailLower = (BookingData.currentUser?.email || '').toLowerCase().trim();
    const myBookingsCount = isTechnician
      ? (BookingData.bookings || []).filter(b => b.tech_id === BookingData.currentUser?.tech_id).length
      : isApprover
        ? (BookingData.bookings || []).length
        : (BookingData.bookings || []).filter(b =>
            ((b.requester_email || '').toLowerCase().trim() === curEmailLower) ||
            ((b.created_by || '').toLowerCase().trim() === curEmailLower)
          ).length;

    const elAvail = document.getElementById('stat-available-techs');
    const elPending = document.getElementById('stat-pending-approvals');
    const elMy = document.getElementById('stat-my-bookings');

    if (elAvail) elAvail.textContent = `${availableCount}/${totalTechs}`;
    if (elPending) elPending.textContent = pendingCount;
    if (elMy) elMy.textContent = myBookingsCount;

    // Hub mini indicator
    const elHubBadge = document.getElementById('hub-booking-badge');
    if (elHubBadge) {
      elHubBadge.textContent = `${availableCount} Kỹ sư sẵn sàng`;
    }
  },

  updateUserBadge() {
    const u = BookingData.currentUser;
    if (!u) return;

    const nameEl = document.getElementById('user-display-name');
    const roleEl = document.getElementById('user-display-role');
    const avatarEl = document.getElementById('user-avatar-badge');

    const topNameEl = document.getElementById('top-user-name');
    const topRoleEl = document.getElementById('top-user-role');
    const topAvatarEl = document.getElementById('top-user-avatar-badge');

    // Check if current user is root admin (eligible to see debug bubble and preserve identity during tests)
    const canAccessBubble = (typeof BookingData !== 'undefined' && BookingData.canAccessDebugRoleSwitcher)
      ? BookingData.canAccessDebugRoleSwitcher()
      : false;

    const isSuper = (typeof BookingData !== 'undefined' && BookingData.isSuperAdmin)
      ? BookingData.isSuperAdmin()
      : (u.role === 'admin');
    const isAdmin = u.role === 'admin';
    const isApprover = u.role === 'approver';
    const isTechnician = u.role === 'technician' || Boolean(u.is_technician);
    const isTestMode = Boolean(u.test_mode);

    let roleLabel = 'User PM';
    let displayName = BookingData.cleanUserName ? BookingData.cleanUserName(u.full_name) : (u.full_name || 'Người dùng');
    let avatarInitials = u.avatar_text || (displayName.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'U');

    if (canAccessBubble) {
      if (isAdmin) {
        roleLabel = 'Admin';
      } else if (isApprover) {
        roleLabel = 'Test: Vận hành';
      } else if (isTechnician) {
        roleLabel = 'Test: Kỹ sư';
      } else {
        roleLabel = 'Test: User PM';
      }
    } else if (isAdmin) {
      roleLabel = 'Admin';
    } else if (isApprover) {
      roleLabel = 'Vận hành';
      avatarInitials = u.avatar_text || (displayName.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'AT');
    } else if (isTechnician) {
      roleLabel = u.tech_id ? `Kỹ Sư (${u.tech_id})` : 'Kỹ Sư Hiện Trường';
      avatarInitials = u.avatar_text || (displayName.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'KS');
    } else {
      roleLabel = 'User PM';
      avatarInitials = u.avatar_text || (displayName.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'PM');
    }

    if (nameEl) nameEl.textContent = displayName;
    if (avatarEl) {
      if (u.avatar) {
        avatarEl.innerHTML = `<img src="${u.avatar}" alt="" class="w-full h-full rounded-full object-cover">`;
      } else {
        avatarEl.textContent = avatarInitials;
      }
      if (isSuper || isAdmin) {
        avatarEl.className = 'w-8 h-8 rounded-full bg-amber-500 text-white font-bold flex items-center justify-center text-xs border border-amber-600 flex-shrink-0 shadow-2xs overflow-hidden';
      } else if (isApprover) {
        avatarEl.className = 'w-8 h-8 rounded-full bg-slate-100 text-slate-800 font-bold flex items-center justify-center text-xs border border-slate-200/80 flex-shrink-0 shadow-2xs overflow-hidden';
      } else if (isTechnician) {
        avatarEl.className = 'w-8 h-8 rounded-full bg-accent-600 text-white font-bold flex items-center justify-center text-xs border border-accent-700 flex-shrink-0 shadow-2xs overflow-hidden';
      } else {
        avatarEl.className = 'w-8 h-8 rounded-full bg-slate-200 text-slate-700 font-bold flex items-center justify-center text-xs border border-slate-300 flex-shrink-0 shadow-2xs overflow-hidden';
      }
    }

    if (roleEl) {
      if (isTestMode) {
        roleEl.textContent = isApprover ? 'Test: Người vận hành' : (isTechnician ? 'Test: Kỹ sư' : 'Test: User bình thường');
        roleEl.className = 'text-[10px] font-extrabold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full inline-block mt-0.5 border border-amber-300 animate-pulse';
      } else if (isAdmin) {
        roleEl.textContent = 'Admin cấp cao';
        roleEl.className = 'text-[10px] font-extrabold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full inline-block mt-0.5 border border-amber-300';
      } else if (isApprover) {
        roleEl.textContent = 'Người vận hành';
        roleEl.className = 'text-[10px] font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded-full inline-block mt-0.5 border border-slate-200/80';
      } else if (isTechnician) {
        roleEl.textContent = roleLabel;
        roleEl.className = 'text-[10px] font-bold text-accent-800 bg-accent-50 px-2 py-0.5 rounded-full inline-block mt-0.5 border border-accent-300';
      } else {
        roleEl.textContent = 'User bình thường';
        roleEl.className = 'text-[10px] font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-full inline-block mt-0.5 border border-slate-200';
      }
    }

    if (topNameEl) topNameEl.textContent = displayName;
    if (topAvatarEl) {
      if (u.avatar) {
        topAvatarEl.innerHTML = `<img src="${u.avatar}" alt="" class="w-full h-full rounded-full object-cover">`;
      } else {
        topAvatarEl.textContent = avatarInitials;
      }
      if (isSuper || isAdmin) {
        topAvatarEl.className = 'w-9 h-9 rounded-full bg-amber-500 text-white font-display font-semibold flex items-center justify-center text-xs flex-shrink-0 border border-slate-200/80 shadow-xs overflow-hidden transition-transform group-hover:scale-105';
      } else if (isApprover) {
        topAvatarEl.className = 'w-9 h-9 rounded-full bg-slate-900 text-white font-display font-semibold flex items-center justify-center text-xs flex-shrink-0 border border-slate-200/80 shadow-xs overflow-hidden transition-transform group-hover:scale-105';
      } else if (isTechnician) {
        topAvatarEl.className = 'w-9 h-9 rounded-full bg-emerald-600 text-white font-display font-semibold flex items-center justify-center text-xs flex-shrink-0 border border-slate-200/80 shadow-xs overflow-hidden transition-transform group-hover:scale-105';
      } else {
        topAvatarEl.className = 'w-9 h-9 rounded-full bg-slate-200 text-slate-700 font-display font-semibold flex items-center justify-center text-xs flex-shrink-0 border border-slate-200/80 shadow-xs overflow-hidden transition-transform group-hover:scale-105';
      }
    }
    if (topRoleEl) {
      topRoleEl.textContent = roleLabel;
      topRoleEl.className = 'sr-only';
    }

    // Sync Orven Left Sidebar User Cell
    const sideNameEl = document.getElementById('sidebar-user-name');
    const sideRoleEl = document.getElementById('sidebar-user-role');
    const sideAvatarEl = document.getElementById('sidebar-user-avatar');
    if (sideNameEl) sideNameEl.textContent = displayName;
    if (sideRoleEl) sideRoleEl.textContent = roleLabel;
    if (sideAvatarEl) {
      if (u.avatar) {
        sideAvatarEl.innerHTML = `<img src="${u.avatar}" alt="" class="w-full h-full rounded-lg object-cover">`;
      } else {
        sideAvatarEl.textContent = avatarInitials;
      }
    }

    const roleSelector = document.getElementById('role-select-input');
    if (roleSelector) roleSelector.value = u.role;

    // Floating Debug Bubble kept hidden (available safely in Top User Menu dropdown)
    const bubbleContainer = document.getElementById('admin-role-bubble-container');
    if (bubbleContainer) {
      bubbleContainer.classList.add('hidden');
      bubbleContainer.classList.remove('flex');
    }

    // Sync Floating Bubble Active Role Name & Checkmarks
    const bubbleActiveRole = document.getElementById('bubble-active-role-name');
    if (bubbleActiveRole) {
      bubbleActiveRole.textContent = isAdmin ? 'Admin' : (isApprover ? 'Vận hành' : (isTechnician ? 'Kỹ sư' : 'User PM'));
    }
    const bubbleCheckAdmin = document.getElementById('bubble-check-admin');
    const bubbleCheckApp = document.getElementById('bubble-check-approver');
    const bubbleCheckReq = document.getElementById('bubble-check-requester');
    const bubbleCheckTech = document.getElementById('bubble-check-technician');
    if (bubbleCheckAdmin) bubbleCheckAdmin.classList.toggle('hidden', !isAdmin);
    if (bubbleCheckApp) bubbleCheckApp.classList.toggle('hidden', !isApprover);
    if (bubbleCheckReq) bubbleCheckReq.classList.toggle('hidden', isAdmin || isApprover || isTechnician);
    if (bubbleCheckTech) bubbleCheckTech.classList.toggle('hidden', !isTechnician);

    // Update Top Menu Flyout User Card
    const topMenuAvatar = document.getElementById('top-menu-user-avatar');
    const topMenuName = document.getElementById('top-menu-user-name');
    const topMenuEmail = document.getElementById('top-menu-user-email');
    const topMenuRole = document.getElementById('top-menu-user-role');
    if (topMenuAvatar) {
      if (u.avatar) {
        topMenuAvatar.innerHTML = `<img src="${u.avatar}" alt="" class="w-full h-full rounded-full object-cover">`;
      } else {
        topMenuAvatar.textContent = avatarInitials;
      }
    }
    if (topMenuName) topMenuName.textContent = displayName;
    if (topMenuEmail) topMenuEmail.textContent = u.email;
    if (topMenuRole) topMenuRole.textContent = roleLabel;

    const topMenuRoleSection = document.getElementById('top-menu-role-section');
    if (topMenuRoleSection) {
      topMenuRoleSection.classList.toggle('hidden', !canAccessBubble);
    }

    // Update Mobile Drawer User Card
    const mobAvatar = document.getElementById('mobile-user-avatar-badge');
    const mobName = document.getElementById('mobile-user-name');
    const mobRole = document.getElementById('mobile-user-role');
    const mobEmail = document.getElementById('mobile-user-email');
    if (mobAvatar) {
      if (u.avatar) {
        mobAvatar.innerHTML = `<img src="${u.avatar}" alt="" class="w-full h-full rounded-full object-cover">`;
      } else {
        mobAvatar.textContent = avatarInitials;
      }
    }
    if (mobName) mobName.textContent = displayName;
    if (mobRole) mobRole.textContent = roleLabel;
    if (mobEmail) mobEmail.textContent = u.email;

    // Sync Custom Role Dropdown Trigger Label with SVG Line Icons
    const roleLabelEl = document.getElementById('role-selected-label');
    if (roleLabelEl) {
      if (isAdmin) {
        roleLabelEl.innerHTML = '<svg class="w-4 h-4 text-amber-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg> <span>Admin cấp cao</span>';
      } else if (isApprover) {
        roleLabelEl.innerHTML = '<svg class="w-4 h-4 text-slate-800 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg> <span>Người vận hành (Lead)</span>';
      } else if (isTechnician) {
        roleLabelEl.innerHTML = '<svg class="w-4 h-4 text-accent-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg> <span>' + roleLabel + '</span>';
      } else {
        roleLabelEl.innerHTML = '<svg class="w-4 h-4 text-slate-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg> <span>User bình thường (PM)</span>';
      }
    }

    // Sync Bottom Sidebar Checkmarks (admin, approver, requester)
    const checkAdmin = document.getElementById('role-check-admin');
    const checkApp = document.getElementById('role-check-approver');
    const checkReq = document.getElementById('role-check-requester');

    if (checkAdmin) checkAdmin.classList.toggle('hidden', !isAdmin);
    if (checkApp) checkApp.classList.toggle('hidden', !isApprover);
    if (checkReq) checkReq.classList.toggle('hidden', isAdmin || isApprover);

    // Sync permissions count badge
    const permBadge = document.getElementById('top-perm-count-badge');
    if (permBadge) {
      const perms = u.permissions || BookingData.ROLE_PERMISSIONS[u.role] || [];
      permBadge.textContent = `${perms.length}/${BookingData.ALL_PERMISSIONS.length} quyền`;
    }
  },

  syncBodyScrollLock() {
    const overlayIds = [
      'booking-modal',
      'detail-modal',
      'tech-modal',
      'user-profile-modal',
      'signature-picker-modal',
      'tool-preview-modal',
      'event-call-modal',
      'event-form-modal',
      'guest-form-modal',
      'event-pick-guests-modal',
      'guest-import-modal',
      'pwa-install-guide-modal',
      'mobile-drawer-backdrop'
    ];
    const hasOpenOverlay = overlayIds.some((id) => {
      const el = document.getElementById(id);
      return el && !el.classList.contains('hidden');
    });
    document.body.classList.toggle('overflow-hidden', hasOpenOverlay);
  },

  closeTopMostOverlay(options = {}) {
    const isVisible = (id) => {
      const el = document.getElementById(id);
      return el && !el.classList.contains('hidden');
    };

    if (isVisible('pwa-install-guide-modal')) {
      if (window.PWANotificationManager) PWANotificationManager.closeInstallGuideModal();
      return true;
    }
    if (window.EventsUI) {
      for (const evModalId of ['event-call-modal', 'event-form-modal', 'guest-form-modal', 'event-pick-guests-modal', 'guest-import-modal']) {
        if (isVisible(evModalId)) {
          EventsUI.closeModal(evModalId);
          return true;
        }
      }
    }
    if (isVisible('tool-preview-modal')) {
      this.closeToolPreview();
      return true;
    }
    if (isVisible('signature-picker-modal')) {
      this.closeSignaturePicker();
      return true;
    }
    if (isVisible('tech-modal') && window.BookingUI) {
      BookingUI.closeTechModal();
      return true;
    }
    if (isVisible('detail-modal') && window.BookingUI) {
      BookingUI.closeDetailModal();
      return true;
    }
    if (isVisible('booking-modal') && window.BookingUI) {
      BookingUI.closeBookingModal();
      return true;
    }
    if (isVisible('user-profile-modal') && window.BookingUI) {
      BookingUI.closeProfileModal();
      return true;
    }
    if (isVisible('mobile-drawer-backdrop') && typeof this.toggleMobileDrawer === 'function') {
      this.toggleMobileDrawer(false);
      return true;
    }

    if (options.onlyBackdropLayers) return false;

    let closedPopover = false;
    const notifDropdown = document.getElementById('notification-dropdown');
    if (notifDropdown && !notifDropdown.classList.contains('hidden')) {
      this.togglePopoverEl(notifDropdown, false);
      const bell = document.getElementById('btn-notification-bell');
      if (bell) bell.setAttribute('aria-expanded', 'false');
      closedPopover = true;
    }
    const userMenuDropdown = document.getElementById('top-user-menu-dropdown');
    if (userMenuDropdown && !userMenuDropdown.classList.contains('hidden')) {
      this.toggleTopUserMenu(false);
      closedPopover = true;
    }
    const calDropdown = document.getElementById('calendar-month-dropdown');
    if (calDropdown && !calDropdown.classList.contains('hidden')) {
      calDropdown.classList.add('hidden');
      const btn = document.getElementById('btn-calendar-month-dropdown');
      const chev = document.getElementById('calendar-dropdown-chevron');
      if (btn) btn.setAttribute('aria-expanded', 'false');
      if (chev) chev.classList.remove('rotate-180');
      closedPopover = true;
    }
    const bubbleMenu = document.getElementById('admin-role-bubble-menu');
    if (bubbleMenu && !bubbleMenu.classList.contains('hidden') && window.BookingUI?.toggleRoleBubble) {
      BookingUI.toggleRoleBubble(false);
      closedPopover = true;
    }
    return closedPopover;
  },

  openModalEl(modal, onAfterOpen = null) {
    if (!modal) return;
    if (modal._closeTimer) {
      clearTimeout(modal._closeTimer);
      modal._closeTimer = null;
    }
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    this.syncBodyScrollLock();
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        modal.classList.add('is-modal-open');
        if (typeof onAfterOpen === 'function') onAfterOpen();
      });
    });
  },

  closeModalEl(modal, onAfterClose = null) {
    if (!modal) return;
    if (modal._closeTimer) clearTimeout(modal._closeTimer);
    modal.classList.remove('is-modal-open');
    modal._closeTimer = setTimeout(() => {
      if (!modal.classList.contains('is-modal-open')) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        this.syncBodyScrollLock();
        if (typeof onAfterClose === 'function') onAfterClose();
      }
      modal._closeTimer = null;
    }, 240);
  },

  togglePopoverEl(dropdown, show) {
    if (!dropdown) return;
    if (dropdown._closeTimer) {
      clearTimeout(dropdown._closeTimer);
      dropdown._closeTimer = null;
    }
    if (show) {
      dropdown.classList.remove('hidden');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          dropdown.classList.add('is-popover-open');
        });
      });
    } else {
      dropdown.classList.remove('is-popover-open');
      dropdown._closeTimer = setTimeout(() => {
        if (!dropdown.classList.contains('is-popover-open')) {
          dropdown.classList.add('hidden');
        }
        dropdown._closeTimer = null;
      }, 180);
    }
  },

  toggleTopUserMenu(forceOpen = null) {
    const dropdown = document.getElementById('top-user-menu-dropdown');
    const chevron = document.getElementById('top-user-chevron');
    if (!dropdown) return;

    const isHidden = dropdown.classList.contains('hidden');
    const shouldOpen = forceOpen !== null ? forceOpen : isHidden;

    this.togglePopoverEl(dropdown, shouldOpen);
    if (chevron) chevron.classList.toggle('rotate-180', shouldOpen);
    if (shouldOpen && window.PWANotificationManager && typeof PWANotificationManager.renderProfilePushStatus === 'function') {
      PWANotificationManager.renderProfilePushStatus();
    }
  },

  initRoleDropdown() {
    const btn = document.getElementById('btn-role-dropdown');
    const menu = document.getElementById('role-custom-menu');
    const chevron = document.getElementById('role-chevron');
    const wrapper = document.getElementById('role-dropdown-wrapper');

    // Close top user menu on outside click
    document.addEventListener('click', (e) => {
      const topWrapper = document.getElementById('top-user-menu-wrapper');
      if (topWrapper && !topWrapper.contains(e.target)) {
        this.toggleTopUserMenu(false);
      }
      const bubbleContainer = document.getElementById('admin-role-bubble-container');
      if (bubbleContainer && !bubbleContainer.contains(e.target)) {
        if (window.BookingUI && typeof BookingUI.toggleRoleBubble === 'function') {
          BookingUI.toggleRoleBubble(false);
        }
      }
    });

    if (btn && menu) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = menu.classList.contains('hidden');
        if (isHidden) {
          menu.classList.remove('hidden');
          btn.setAttribute('aria-expanded', 'true');
          if (chevron) chevron.classList.add('rotate-180');
        } else {
          menu.classList.add('hidden');
          btn.setAttribute('aria-expanded', 'false');
          if (chevron) chevron.classList.remove('rotate-180');
        }
      });

      document.addEventListener('click', (e) => {
        if (wrapper && !wrapper.contains(e.target)) {
          menu.classList.add('hidden');
          btn.setAttribute('aria-expanded', 'false');
          if (chevron) chevron.classList.remove('rotate-180');
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          if (!menu.classList.contains('hidden')) {
            menu.classList.add('hidden');
            btn.setAttribute('aria-expanded', 'false');
            if (chevron) chevron.classList.remove('rotate-180');
          }
          const sigModal = document.getElementById('signature-picker-modal');
          if (sigModal && !sigModal.classList.contains('hidden')) {
            App.closeSignaturePicker();
          }
        }
      });
    }
  },

  selectRoleCustom(role) {
    const roleSelector = document.getElementById('role-select-input');
    if (roleSelector) {
      roleSelector.value = role;
    }

    if (window.BookingData) {
      BookingData.switchRole(role);
      this.updateUserBadge();
      this.updateStats();
      Toast.show(`Đã chuyển vai trò sang: ${BookingData.currentUser.role_label}`, 'info');

      // Apply role permissions to tabs and views, and re-render calendar with new permissions!
      if (window.BookingUI) {
        BookingUI.applyRolePermissions();
        BookingUI.switchTab(BookingUI.activeTab);
        BookingUI.render();
        BookingUI.renderOverview();
        BookingUI.renderNotifications();
      }
    }

    const menu = document.getElementById('role-custom-menu');
    const btn = document.getElementById('btn-role-dropdown');
    const chevron = document.getElementById('role-chevron');
    if (menu) menu.classList.add('hidden');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (chevron) chevron.classList.remove('rotate-180');

    // Also close role bubble popover and top user dropdown if open
    if (window.BookingUI && typeof BookingUI.toggleRoleBubble === 'function') {
      BookingUI.toggleRoleBubble(false);
    }
    App.toggleTopUserMenu(false);
  },

  // Live Tool Filtering in Intro Hub
  filterHubTools(query) {
    const q = (query || '').trim().toLowerCase();
    const shortcuts = document.querySelectorAll('.hub-tool-shortcut');
    const noResults = document.getElementById('hub-no-results');
    let visibleCount = 0;

    shortcuts.forEach(el => {
      const keywords = (el.getAttribute('data-keywords') || '').toLowerCase();
      const title = (el.querySelector('.hub-tool-title')?.textContent || '').toLowerCase();
      const match = !q || keywords.includes(q) || title.includes(q);

      if (match) {
        el.classList.remove('hidden');
        visibleCount++;
      } else {
        el.classList.add('hidden');
      }
    });

    if (noResults) {
      if (visibleCount === 0 && q.length > 0) {
        noResults.classList.remove('hidden');
        const queryDisplay = document.getElementById('hub-search-query-display');
        if (queryDisplay) queryDisplay.textContent = query;
      } else {
        noResults.classList.add('hidden');
      }
    }
  },

  // Handle Enter or Click Search
  handleHubSearchSubmit() {
    const input = document.getElementById('hub-search-input');
    const q = (input ? input.value : '').trim().toLowerCase();
    if (!q) {
      this.navigateTo('booking-module');
      return;
    }

    const shortcuts = Array.from(document.querySelectorAll('.hub-tool-shortcut:not(.hidden)'));
    if (shortcuts.length > 0) {
      // Click first matched shortcut
      shortcuts[0].click();
    } else {
      if (window.Toast) Toast.show(`Không tìm thấy tiện ích phù hợp với "${q}"`, 'info');
    }
  },

  openToolPreview(toolKey) {
    const modal = document.getElementById('tool-preview-modal');
    const titleEl = document.getElementById('preview-tool-title');
    const descEl = document.getElementById('preview-tool-desc');
    const badgeEl = document.getElementById('preview-tool-badge');
    const iconContainer = document.getElementById('preview-tool-icon-container');

    const tools = {
      signature: {
        title: 'Tạo Chữ Ký Email - Đa Công Ty Con',
        badge: 'Đang phát triển • Sắp ra mắt',
        iconSvg: `<svg class="w-10 h-10 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>`,
        desc: 'Công cụ giúp nhân viên tạo chữ ký email chuẩn nhận diện thương hiệu theo từng công ty con, xuất file hình ảnh (PNG) hoặc mã HTML nhúng trực tiếp vào Outlook/Gmail. Module này đang trong giai đoạn phát triển và sẽ sớm sẵn sàng.'
      },
      welcome: {
        title: 'Tạo Hình Chào Đón Nhân Sự Mới',
        badge: 'Đang phát triển • Sắp ra mắt',
        iconSvg: `<svg class="w-10 h-10 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>`,
        desc: 'Tự động ghép avatar, chức danh và thông điệp chào mừng vào các khung hình thiết kế sẵn, xuất ảnh chất lượng cao để đăng tải nội bộ và mạng xã hội. Module này đang trong giai đoạn phát triển và sẽ sớm sẵn sàng.'
      }
    };

    const target = tools[toolKey];
    if (target && modal) {
      if (titleEl) titleEl.textContent = target.title;
      if (descEl) descEl.textContent = target.desc;
      if (badgeEl) badgeEl.textContent = target.badge;
      if (iconContainer) iconContainer.innerHTML = target.iconSvg;

      this.openModalEl(modal);
    }

    const launcherDropdown = document.getElementById('app-launcher-dropdown');
    if (launcherDropdown) launcherDropdown.classList.add('hidden');
  },

  closeToolPreview() {
    const modal = document.getElementById('tool-preview-modal');
    if (modal) this.closeModalEl(modal);
  },

  openSignaturePicker() {
    if (window.BookingData) {
      const user = BookingData.currentUser;
      const isTech = user?.role === 'technician' || user?.is_technician;
      if (isTech) {
        if (window.Toast) Toast.show('Kỹ sư không có quyền sử dụng Tiện ích mở rộng', 'warning');
        return;
      }
    }
    const modal = document.getElementById('signature-picker-modal');
    if (!modal) return;
    const searchInput = document.getElementById('modal-signature-search');
    if (searchInput) {
      searchInput.value = '';
      this.filterSignatureCompanies('');
    }
    this.openModalEl(modal, () => {
      if (searchInput) setTimeout(() => searchInput.focus(), 80);
    });
  },

  closeSignaturePicker() {
    const modal = document.getElementById('signature-picker-modal');
    if (modal) this.closeModalEl(modal);
  },

  selectSignatureCompany(url) {
    if (!url) return;
    this.closeSignaturePicker();
    // Chuyển trang trực tiếp trong tab hiện tại (không mở tab mới)
    window.location.href = url;
  },

  filterSignatureCompanies(query) {
    const removeAccents = (str) => {
      if (!str) return '';
      return str.normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd').replace(/Đ/g, 'D')
        .toLowerCase();
    };
    const q = removeAccents((query || '').trim());
    const cards = document.querySelectorAll('#signature-picker-modal .signature-company-item');
    let visibleCount = 0;
    cards.forEach(card => {
      const text = removeAccents(card.innerText + ' ' + (card.getAttribute('data-search') || ''));
      const match = !q || text.includes(q);
      card.classList.toggle('hidden', !match);
      card.classList.toggle('flex', match);
      if (match) visibleCount++;
    });
    const emptyState = document.getElementById('signature-picker-empty');
    if (emptyState) emptyState.classList.toggle('hidden', visibleCount > 0);
  }
};

window.App = App;

document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
