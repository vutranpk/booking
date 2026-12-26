/**
 * Onboarding Poster Studio UI Module (Tiện ích -> Ảnh onboarding)
 * 100% native K-Workspace Design System UI on the left;
 * isolated A4 Poster DOM + poster.css + html-to-image + jsPDF in #onboarding-poster-iframe (poster-embed.html) on the right
 * so exported JPG (2480x3508px) & PDF (A4) remain 100% pixel-accurate.
 */
const OnboardingUI = {
  companies: [],
  selectedCompanyId: '',
  _posterApi: null,
  _loading: true,
  _loadError: '',
  _exporting: false,
  _companyDropdownOpen: false,
  _companyOutsideBound: false,
  _photoMeta: null,
  mobilePane: 'form', // 'form' | 'preview' (used on < 1024px)

  state: {
    salutation: 'mr', // 'mr' | 'ms' | ''
    name: '',
    titleVi: '',
    titleEn: '',
    dept: '',
    start: '',
    phone: '',
    ext: '',
    email: '',
    emailEdited: false,
    manager: '',
    autoMsg: true,
    msgVi: '',
    msgEn: ''
  },

  _esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  },

  _stripAccents(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[đĐ]/g, m => (m === 'đ' ? 'd' : 'D'));
  },

  _suggestEmail(fullName, domain) {
    const clean = this._stripAccents(fullName).toLowerCase().replace(/[^a-z\s]/g, ' ').trim();
    if (!clean || !domain) return '';
    const parts = clean.split(/\s+/).filter(Boolean);
    if (!parts.length) return '';
    const given = parts[parts.length - 1];
    const initials = parts.slice(0, -1).map(w => w[0]).join('');
    return `${given}${initials}@${domain}`;
  },

  getActiveCompany() {
    return this.companies.find(c => c.id === this.selectedCompanyId) || this.companies[0] || null;
  },

  async render() {
    const panel = document.getElementById('panel-onboarding');
    if (!panel) return;

    const headerActions = document.getElementById('page-header-actions');
    if (headerActions && window.BookingUI && BookingUI.activeTab === 'onboarding') {
      headerActions.innerHTML = '';
    }

    if (!panel.dataset.built) {
      panel.dataset.built = '1';
      this._buildLayout(panel);
    } else if (this._posterApi) {
      this._posterApi.fitScale();
    }
  },

  setMobilePane(pane) {
    this.mobilePane = pane === 'preview' ? 'preview' : 'form';
    const isPreview = this.mobilePane === 'preview';
    const left = document.getElementById('onb-left-pane');
    const right = document.getElementById('onb-right-pane');
    const btnForm = document.getElementById('onb-mob-tab-form');
    const btnPrev = document.getElementById('onb-mob-tab-preview');
    const activeCls = 'min-h-[38px] px-3 rounded-lg text-xs transition-colors cursor-pointer bg-white text-slate-900 font-semibold shadow-2xs';
    const idleCls = 'min-h-[38px] px-3 rounded-lg text-xs transition-colors cursor-pointer text-slate-600 hover:text-slate-900 font-medium';
    if (left) {
      left.classList.toggle('hidden', isPreview);
      left.classList.toggle('lg:block', isPreview);
    }
    if (right) {
      right.classList.toggle('hidden', !isPreview);
      right.classList.toggle('flex', isPreview);
    }
    if (btnForm) {
      btnForm.className = !isPreview ? activeCls : idleCls;
      btnForm.setAttribute('aria-selected', !isPreview ? 'true' : 'false');
    }
    if (btnPrev) {
      btnPrev.className = isPreview ? activeCls : idleCls;
      btnPrev.setAttribute('aria-selected', isPreview ? 'true' : 'false');
    }
    if (isPreview) {
      if (this._posterApi) {
        requestAnimationFrame(() => this._posterApi.fitScale());
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  },

  _buildLayout(panel) {
    panel.innerHTML = `
      <div class="-mx-4 sm:-mx-6 border-t border-slate-100">
        <!-- Mobile Segmented Switcher (< 1024px) -->
        <div class="lg:hidden px-4 py-2.5 bg-slate-50/80 border-b border-slate-100">
          <div role="tablist" aria-label="Chế độ nhập thông tin và xem Poster A4" class="p-1 rounded-xl bg-slate-200/70 grid grid-cols-2 gap-1">
            <button type="button" role="tab" id="onb-mob-tab-form" aria-selected="true" onclick="OnboardingUI.setMobilePane('form')"
              class="min-h-[38px] px-3 rounded-lg text-xs transition-colors cursor-pointer bg-white text-slate-900 font-semibold shadow-2xs">
              1. Nhập thông tin
            </button>
            <button type="button" role="tab" id="onb-mob-tab-preview" aria-selected="false" onclick="OnboardingUI.setMobilePane('preview')"
              class="min-h-[38px] px-3 rounded-lg text-xs transition-colors cursor-pointer text-slate-600 hover:text-slate-900 font-medium">
              2. Xem Poster &amp; Xuất file
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-slate-100">
        <!-- Left: Native K-Workspace Form -->
        <div id="onb-left-pane" class="lg:col-span-6 divide-y divide-slate-100 text-xs">

          <!-- 1. Chọn công ty -->
          <div class="px-5 py-4 sm:p-6 space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <div>
                <h3 class="text-xs font-semibold text-slate-900">1. Chọn công ty</h3>
                <p class="text-[11px] text-slate-500 mt-0.5">Tự động áp dụng logo, ảnh nền A4, màu sắc và font chuẩn thương hiệu.</p>
              </div>
              <span id="onb-company-source" class="text-[10.5px] font-medium text-slate-400">Đang tải…</span>
            </div>

            <div class="relative" id="onb-company-dropdown-wrap">
              <button type="button" id="onb-company-dropdown-trigger" onclick="OnboardingUI.toggleCompanyDropdown()" aria-expanded="false"
                class="w-full h-10 px-3 rounded-xl bg-slate-100/80 hover:bg-white border border-transparent hover:border-slate-200 focus:bg-white focus:border-slate-300 focus:outline-none flex items-center justify-between gap-2 text-left transition-colors cursor-pointer">
                <span id="onb-company-trigger-label" class="flex items-center gap-2.5 min-w-0">
                  <span class="text-xs text-slate-500">Đang tải danh sách công ty…</span>
                </span>
                <svg id="onb-company-dropdown-chevron" class="w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
              </button>

              <div id="onb-company-dropdown-menu" class="hidden absolute left-0 right-0 top-full mt-1.5 bg-white rounded-2xl border border-slate-200/90 shadow-xl z-40 overflow-hidden">
                <div class="p-2 border-b border-slate-100 bg-slate-50/60">
                  <div class="relative">
                    <svg class="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"/></svg>
                    <input id="onb-company-search-input" type="text" oninput="OnboardingUI.filterCompanyDropdown(this.value)" placeholder="Tìm nhanh công ty..."
                      class="w-full h-8 pl-8 pr-2.5 rounded-lg bg-white border border-slate-200/80 focus:border-slate-400 focus:outline-none text-xs text-slate-800 placeholder:text-slate-400">
                  </div>
                </div>
                <div id="onb-company-dropdown-list" class="max-h-56 overflow-y-auto divide-y divide-slate-100"></div>
              </div>
            </div>
          </div>

          <!-- 2. Ảnh chân dung -->
          <div class="px-5 py-4 sm:p-6 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-xs font-semibold text-slate-900">2. Ảnh chân dung</h3>
              <div class="flex items-center gap-1.5">
                <label class="h-9 sm:h-8 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors">
                  <svg class="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
                  <span id="onb-photo-btn-text">Tải ảnh lên</span>
                  <input type="file" accept="image/*" onchange="OnboardingUI.handlePhotoUpload(event)" class="hidden">
                </label>
                <button type="button" id="onb-photo-center-btn" onclick="OnboardingUI.centerPhoto()" class="hidden h-9 sm:h-8 px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/70 text-slate-700 text-xs font-medium cursor-pointer transition-colors">Căn giữa</button>
                <button type="button" id="onb-photo-clear-btn" onclick="OnboardingUI.clearPhoto()" class="hidden h-9 sm:h-8 px-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-medium cursor-pointer transition-colors">Xóa</button>
              </div>
            </div>

            <div id="onb-photo-controls" class="hidden space-y-1.5 pt-1">
              <div class="flex items-center justify-between text-[11px] font-medium text-slate-600">
                <span>Phóng to / Thu nhỏ (kéo trực tiếp trên ảnh để căn mặt)</span>
                <span id="onb-photo-zoom-val" class="font-mono">100%</span>
              </div>
              <input id="onb-photo-zoom" type="range" min="1" max="2.4" step="0.02" value="1" oninput="OnboardingUI.zoomPhoto(Number(this.value))" class="w-full accent-slate-900 cursor-pointer">
            </div>
          </div>

          <!-- 3. Thông tin nhân sự mới -->
          <div class="px-5 py-4 sm:p-6 space-y-3">
            <h3 class="text-xs font-semibold text-slate-900">3. Thông tin nhân sự</h3>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Danh xưng *</label>
                <div class="min-h-[46px] sm:min-h-0 sm:h-10 p-1 rounded-xl bg-slate-100 grid grid-cols-2 gap-1">
                  <button type="button" id="onb-sal-mr" onclick="OnboardingUI.setSalutation('mr')"
                    class="min-h-[38px] sm:min-h-0 rounded-lg text-xs transition-colors cursor-pointer bg-white text-slate-900 font-semibold shadow-2xs">
                    Anh / Mr.
                  </button>
                  <button type="button" id="onb-sal-ms" onclick="OnboardingUI.setSalutation('ms')"
                    class="min-h-[38px] sm:min-h-0 rounded-lg text-xs transition-colors cursor-pointer text-slate-600 hover:text-slate-900 font-medium">
                    Chị / Ms.
                  </button>
                </div>
              </div>
              <div class="sm:col-span-2">
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Họ và tên *</label>
                <input id="onb-f-name" type="text" oninput="OnboardingUI.updateName(this.value)" placeholder="VD: NGUYỄN VĂN A" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs font-medium">
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Chức vụ (Tiếng Việt)</label>
                <input type="text" oninput="OnboardingUI.updateField('titleVi', this.value)" placeholder="VD: Trưởng phòng Kinh doanh" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs">
              </div>
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Chức vụ (English)</label>
                <input type="text" oninput="OnboardingUI.updateField('titleEn', this.value)" placeholder="VD: Sales Manager" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs">
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Phòng ban / Department</label>
                <input type="text" oninput="OnboardingUI.updateField('dept', this.value)" placeholder="VD: Kinh Doanh / Sales" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs">
              </div>
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Ngày nhận việc</label>
                <input type="date" oninput="OnboardingUI.updateField('start', this.value)" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs">
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">ĐTDD / Mobile</label>
                <input type="tel" oninput="OnboardingUI.updateField('phone', this.value)" placeholder="09xx xxx xxx" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs font-mono">
              </div>
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Số nội bộ / Ext</label>
                <input type="text" oninput="OnboardingUI.updateField('ext', this.value)" placeholder="VD: 108" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs font-mono">
              </div>
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Email</label>
                <input id="onb-f-email" type="email" oninput="OnboardingUI.updateEmail(this.value)" placeholder="ten@phucsinh.com" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs font-mono">
              </div>
            </div>

            <div>
              <label class="block text-[11px] font-medium text-slate-600 mb-1">Quản lý trực tiếp (để trống = Tổng Giám Đốc / President)</label>
              <input id="f-manager" type="text" oninput="OnboardingUI.updateField('manager', this.value)" placeholder="Tổng Giám Đốc / President" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs">
            </div>

            <div class="pt-1 space-y-2">
              <label class="inline-flex items-center gap-2 cursor-pointer select-none">
                <input type="checkbox" checked onchange="OnboardingUI.toggleAutoMsg(this.checked)" class="w-4 h-4 rounded accent-slate-900">
                <span class="text-xs font-medium text-slate-700">Tự động viết lời chúc theo danh xưng</span>
              </label>
              <div id="onb-custom-msg-wrap" class="hidden grid grid-cols-1 gap-2 pt-1">
                <input type="text" oninput="OnboardingUI.updateField('msgVi', this.value)" placeholder="Lời chúc tiếng Việt..." class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs">
                <input type="text" oninput="OnboardingUI.updateField('msgEn', this.value)" placeholder="English wishes..." class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs">
              </div>
            </div>
          </div>

          <div class="lg:hidden px-5 py-4 bg-slate-50/50">
            <button type="button" onclick="OnboardingUI.setMobilePane('preview')" class="w-full h-11 rounded-xl bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white text-xs font-semibold shadow-2xs inline-flex items-center justify-center gap-2 cursor-pointer transition-colors">
              <span>Xem Poster A4 &amp; Xuất file</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
            </button>
          </div>

        </div>

        <!-- Right: Isolated A4 Poster Preview + Native Export Controls -->
        <div id="onb-right-pane" class="hidden lg:flex lg:col-span-6 bg-slate-50/60 px-4 py-5 sm:p-6 flex-col items-center gap-4">
          <div class="w-full max-w-[440px] flex flex-wrap items-center justify-between gap-2">
            <div class="text-xs font-semibold text-slate-800">
              Xem trước A4 <span class="text-[11px] font-normal text-slate-500">· 2480 × 3508 px</span>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" onclick="OnboardingUI.exportFile('jpg')" class="h-9 px-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 text-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors shadow-2xs">
                <svg class="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
                <span>Tải ảnh JPG</span>
              </button>
              <button type="button" onclick="OnboardingUI.exportFile('pdf')" class="h-9 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors shadow-2xs">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                <span>Xuất PDF A4</span>
              </button>
            </div>
          </div>

          <div class="w-full max-w-[440px]">
            <iframe id="onboarding-poster-iframe" src="new-personnel/poster-embed.html?v=2" title="Xem trước Poster A4"
              class="w-full border-0 block bg-transparent" style="height: 630px;"></iframe>
          </div>
        </div>
        </div>
      </div>
    `;
  },

  async _onPosterFrameReady(api) {
    this._posterApi = api;
    try {
      const res = await api.loadCompanies();
      this.companies = res.companies || [];
      this._loading = false;
      const srcEl = document.getElementById('onb-company-source');
      if (srcEl) srcEl.textContent = res.source === 'sheet' ? 'Google Sheet Live' : 'Dữ liệu chuẩn';

      if (!this.selectedCompanyId && this.companies.length) {
        this.selectedCompanyId = this.companies[0].id;
      }
      this._syncCompanyUI();
      this._applyCompanyAndRender();
    } catch (err) {
      this._loading = false;
      this._loadError = err?.message || 'Không tải được danh sách công ty';
      const lbl = document.getElementById('onb-company-trigger-label');
      if (lbl) lbl.innerHTML = `<span class="text-xs text-rose-600">${this._esc(this._loadError)}</span>`;
    }
  },

  _onIframePhotoChange(photo) {
    this._photoMeta = photo;
    const zoomEl = document.getElementById('onb-photo-zoom');
    const zoomVal = document.getElementById('onb-photo-zoom-val');
    const controls = document.getElementById('onb-photo-controls');
    const centerBtn = document.getElementById('onb-photo-center-btn');
    const clearBtn = document.getElementById('onb-photo-clear-btn');
    const btnText = document.getElementById('onb-photo-btn-text');
    const has = Boolean(photo);

    if (controls) controls.classList.toggle('hidden', !has);
    if (centerBtn) centerBtn.classList.toggle('hidden', !has);
    if (clearBtn) clearBtn.classList.toggle('hidden', !has);
    if (btnText) btnText.textContent = has ? 'Đổi ảnh' : 'Tải ảnh lên';
    if (photo && zoomEl && zoomVal) {
      zoomEl.value = String(photo.zoom || 1);
      zoomVal.textContent = `${Math.round((photo.zoom || 1) * 100)}%`;
    }
  },

  _syncCompanyUI() {
    const active = this.getActiveCompany();
    const lbl = document.getElementById('onb-company-trigger-label');
    if (lbl && active) {
      const logoSrc = active.logo ? `new-personnel/${active.logo}` : '';
      lbl.innerHTML = `
        ${logoSrc ? `<img src="${this._esc(logoSrc)}" alt="" class="w-5 h-5 object-contain shrink-0">` : ''}
        <span class="text-xs font-medium text-slate-900 truncate">${this._esc(active.name)}</span>
      `;
    }
    this.filterCompanyDropdown('');
  },

  _renderCompanyOptionsHtml(query = '') {
    const q = this._stripAccents(query).toLowerCase();
    const filtered = this.companies.filter(c => !q || this._stripAccents(c.name).toLowerCase().includes(q));
    if (!filtered.length) {
      return `<div class="px-3.5 py-4 text-center text-[11px] text-slate-400">Không tìm thấy công ty phù hợp</div>`;
    }
    return filtered.map(c => {
      const isSelected = c.id === this.selectedCompanyId;
      const logoSrc = c.logo ? `new-personnel/${c.logo}` : '';
      return `
        <button type="button" onclick="OnboardingUI.selectCompany('${this._esc(c.id)}')"
          class="w-full px-3 py-2.5 text-left hover:bg-slate-50 flex items-center justify-between gap-2.5 transition-colors cursor-pointer ${isSelected ? 'bg-slate-50/90' : ''}">
          <div class="flex items-center gap-2.5 min-w-0">
            ${logoSrc
              ? `<img src="${this._esc(logoSrc)}" alt="" class="w-5 h-5 object-contain shrink-0">`
              : `<span class="w-5 h-5 rounded-md bg-slate-100 text-slate-700 font-bold text-[10px] flex items-center justify-center shrink-0">${this._esc((c.name || 'C').slice(0, 2).toUpperCase())}</span>`
            }
            <span class="text-xs font-semibold text-slate-900 truncate">${this._esc(c.name)}</span>
          </div>
          ${isSelected ? `<svg class="w-4 h-4 text-emerald-600 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>` : ''}
        </button>
      `;
    }).join('');
  },

  toggleCompanyDropdown(force = null) {
    this._companyDropdownOpen = force !== null ? Boolean(force) : !this._companyDropdownOpen;
    const menu = document.getElementById('onb-company-dropdown-menu');
    const chev = document.getElementById('onb-company-dropdown-chevron');
    const trig = document.getElementById('onb-company-dropdown-trigger');
    if (menu) menu.classList.toggle('hidden', !this._companyDropdownOpen);
    if (chev) chev.classList.toggle('rotate-180', this._companyDropdownOpen);
    if (trig) trig.setAttribute('aria-expanded', this._companyDropdownOpen ? 'true' : 'false');

    if (this._companyDropdownOpen) {
      const inp = document.getElementById('onb-company-search-input');
      if (inp) {
        inp.value = '';
        this.filterCompanyDropdown('');
        setTimeout(() => inp.focus(), 30);
      }
    }

    if (!this._companyOutsideBound) {
      this._companyOutsideBound = true;
      document.addEventListener('click', (e) => {
        if (!this._companyDropdownOpen) return;
        const wrap = document.getElementById('onb-company-dropdown-wrap');
        if (wrap && !wrap.contains(e.target)) this.toggleCompanyDropdown(false);
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this._companyDropdownOpen) this.toggleCompanyDropdown(false);
      });
    }
  },

  filterCompanyDropdown(q) {
    const list = document.getElementById('onb-company-dropdown-list');
    if (list) list.innerHTML = this._renderCompanyOptionsHtml(q);
  },

  selectCompany(id) {
    this.selectedCompanyId = id;
    this._companyDropdownOpen = false;
    this.toggleCompanyDropdown(false);
    this._syncCompanyUI();
    if (!this.state.emailEdited && this.state.name) {
      const comp = this.getActiveCompany();
      const suggested = this._suggestEmail(this.state.name, comp?.emailDomain);
      if (suggested) {
        this.state.email = suggested;
        const el = document.getElementById('onb-f-email');
        if (el) el.value = suggested;
      }
    }
    this._applyCompanyAndRender();
  },

  _applyCompanyAndRender() {
    const comp = this.getActiveCompany();
    if (!this._posterApi || !comp) return;
    this._posterApi.applyCompany(comp);
    this._posterApi.render(this.state, comp);
  },

  setSalutation(val) {
    this.state.salutation = val === 'ms' ? 'ms' : 'mr';
    const mrBtn = document.getElementById('onb-sal-mr');
    const msBtn = document.getElementById('onb-sal-ms');
    const activeCls = 'min-h-[38px] sm:min-h-0 rounded-lg text-xs transition-colors cursor-pointer bg-white text-slate-900 font-semibold shadow-2xs';
    const idleCls = 'min-h-[38px] sm:min-h-0 rounded-lg text-xs transition-colors cursor-pointer text-slate-600 hover:text-slate-900 font-medium';
    if (mrBtn) mrBtn.className = this.state.salutation === 'mr' ? activeCls : idleCls;
    if (msBtn) msBtn.className = this.state.salutation === 'ms' ? activeCls : idleCls;
    const comp = this.getActiveCompany();
    if (this._posterApi && comp) this._posterApi.render(this.state, comp);
  },

  updateField(key, val) {
    this.state[key] = val;
    const comp = this.getActiveCompany();
    if (this._posterApi && comp) this._posterApi.render(this.state, comp);
  },

  updateName(val) {
    this.state.name = val;
    if (!this.state.emailEdited) {
      const comp = this.getActiveCompany();
      const suggested = this._suggestEmail(val, comp?.emailDomain);
      this.state.email = suggested;
      const el = document.getElementById('onb-f-email');
      if (el) el.value = suggested;
    }
    const comp = this.getActiveCompany();
    if (this._posterApi && comp) this._posterApi.render(this.state, comp);
  },

  updateEmail(val) {
    this.state.email = val;
    this.state.emailEdited = Boolean(String(val || '').trim());
    const comp = this.getActiveCompany();
    if (this._posterApi && comp) this._posterApi.render(this.state, comp);
  },

  toggleAutoMsg(checked) {
    this.state.autoMsg = Boolean(checked);
    const wrap = document.getElementById('onb-custom-msg-wrap');
    if (wrap) wrap.classList.toggle('hidden', this.state.autoMsg);
    const comp = this.getActiveCompany();
    if (this._posterApi && comp) this._posterApi.render(this.state, comp);
  },

  handlePhotoUpload(e) {
    const file = e.target?.files?.[0];
    e.target.value = '';
    if (!file || !this._posterApi) return;
    const reader = new FileReader();
    reader.onload = () => {
      const src = String(reader.result || '');
      const img = new Image();
      img.onload = () => {
        this._posterApi.setPhoto(src, img.naturalWidth || 800, img.naturalHeight || 800);
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  },

  zoomPhoto(z) {
    if (this._posterApi) this._posterApi.zoomPhoto(z);
  },

  centerPhoto() {
    if (this._posterApi) this._posterApi.centerPhoto();
  },

  clearPhoto() {
    if (this._posterApi) this._posterApi.clearPhoto();
  },

  async exportFile(format) {
    if (!this._posterApi || this._exporting) return;
    this._exporting = true;
    const comp = this.getActiveCompany();
    const rawName = this._stripAccents(this.state.name || 'nhan-su-moi').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const basename = `onboarding-${comp?.id || 'ps'}-${rawName || 'poster'}`;
    try {
      if (window.SystemLoader) SystemLoader.show('Đang xuất file A4…', '', true);
      await this._posterApi.exportFile(format, basename);
      if (window.Toast) Toast.show(`Đã xuất file ${format.toUpperCase()} A4 chuẩn 300 DPI!`, 'success');
    } catch (err) {
      if (window.Toast) Toast.show(err?.message || 'Lỗi khi xuất file A4.', 'error');
    } finally {
      if (window.SystemLoader) SystemLoader.hide(150);
      this._exporting = false;
    }
  }
};

window.OnboardingUI = OnboardingUI;
