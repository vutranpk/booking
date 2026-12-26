/**
 * Email Signature Studio UI Module (Tiện ích -> Chữ ký email)
 * 100% native K-Workspace UI on the left;
 * isolated #signatureCapture (700px table + html2canvas + rich HTML copy) on the right
 * with zero inner scrollbars, zero horizontal clipping, and pixel-accurate export.
 */
const SignatureUI = {
  COMPANIES: [
    { id: 'ps-consumers', name: 'CTCP Hàng Tiêu Dùng Phúc Sinh', sub: 'Phuc Sinh Consumer Corp', logo: 'signature/Logo Phuc Sinh Consumers.png', file: 'signature/Chu Ky Mail PHUCSINHCOSUMERS.html' },
    { id: 'ps-corp', name: 'Công Ty Cổ Phần Phúc Sinh', sub: 'Phuc Sinh Corporation', logo: 'signature/Logo Phuc Sinh Commodities.png', file: 'signature/Chu Ky Mail PHUCSINHCORP.html' },
    { id: 'ps-coffee', name: 'CTCP Cà Phê Phúc Sinh', sub: 'Phuc Sinh Coffee Corp', logo: 'signature/Logo Phuc Sinh Coffee.png', file: 'signature/Chu Ky Mail PHUC SINH COFFEE CORP.html' },
    { id: 'ps-essence', name: 'Phúc Sinh Coffee Essence', sub: 'Phuc Sinh Coffee Essence Corp', logo: 'signature/Logo PS COFFEE ESSENCE.png', file: 'signature/Chu Ky Mail PHUCSINHCOFFEEESSENCECORP.html' },
    { id: 'ps-daklak', name: 'Phúc Sinh Đắk Lắk', sub: 'Phuc Sinh Dak Lak', logo: 'signature/Logo Phuc Sinh Dak Lak.png', file: 'signature/Chu Ky Mail PHUCSINHDAKLAK.html' },
    { id: 'ps-daknong', name: 'Phúc Sinh Đắk Nông', sub: 'Phuc Sinh Dak Nong', logo: 'signature/Logo Phuc dak nong.png', file: 'signature/Chu Ky Mail PHUC SINH DAK NONG.html' },
    { id: 'ps-sonla', name: 'Phúc Sinh Sơn La', sub: 'Phuc Sinh Son La', logo: 'signature/Logo Phuc Sinh Son La.png', file: 'signature/Chu Ky Mail PHUCSINHSONLA.html' },
    { id: 'viet-spices', name: 'Viet Spices', sub: 'Viet Spices Co., Ltd', logo: 'signature/Logo Viet Spices.png', file: 'signature/Chu Ky Mail VietSpices.html' }
  ],

  selectedId: 'ps-consumers',
  _sigApi: null,
  _dropdownOpen: false,
  _outsideBound: false,
  _exporting: false,
  mobilePane: 'form', // 'form' | 'preview' (used on < 1024px)

  state: {
    name: '',
    hasJob: true,
    job: '',
    hasPhone: true,
    phone: '(+84) 909 111 222',
    hasLine: true,
    line: '771',
    email: '',
    scale: 2 // 1 = 700px, 2 = 1400px Retina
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
      .replace(/[đĐ]/g, m => (m === 'đ' ? 'd' : 'D'))
      .toLowerCase();
  },

  getActiveCompany() {
    return this.COMPANIES.find(c => c.id === this.selectedId) || this.COMPANIES[0];
  },

  render() {
    const panel = document.getElementById('panel-signature');
    if (!panel) return;

    const headerActions = document.getElementById('page-header-actions');
    if (headerActions && window.BookingUI && BookingUI.activeTab === 'signature') {
      headerActions.innerHTML = '';
    }

    if (!panel.dataset.built) {
      panel.dataset.built = '1';
      this._buildLayout(panel);
    } else if (this._sigApi) {
      this._sigApi.fitScale();
    }
  },

  setMobilePane(pane) {
    this.mobilePane = pane === 'preview' ? 'preview' : 'form';
    const isPreview = this.mobilePane === 'preview';
    const left = document.getElementById('sig-left-pane');
    const right = document.getElementById('sig-right-pane');
    const btnForm = document.getElementById('sig-mob-tab-form');
    const btnPrev = document.getElementById('sig-mob-tab-preview');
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
      if (this._sigApi) {
        requestAnimationFrame(() => this._sigApi.fitScale());
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  },

  _buildLayout(panel) {
    const active = this.getActiveCompany();
    const s = this.state;

    panel.innerHTML = `
      <div class="-mx-4 sm:-mx-6 border-t border-slate-100">
        <!-- Mobile Segmented Switcher (< 1024px) -->
        <div class="lg:hidden px-4 py-2.5 bg-slate-50/80 border-b border-slate-100">
          <div role="tablist" aria-label="Chế độ điền thông tin và xem chữ ký" class="p-1 rounded-xl bg-slate-200/70 grid grid-cols-2 gap-1">
            <button type="button" role="tab" id="sig-mob-tab-form" aria-selected="true" onclick="SignatureUI.setMobilePane('form')"
              class="min-h-[38px] px-3 rounded-lg text-xs transition-colors cursor-pointer bg-white text-slate-900 font-semibold shadow-2xs">
              1. Điền thông tin
            </button>
            <button type="button" role="tab" id="sig-mob-tab-preview" aria-selected="false" onclick="SignatureUI.setMobilePane('preview')"
              class="min-h-[38px] px-3 rounded-lg text-xs transition-colors cursor-pointer text-slate-600 hover:text-slate-900 font-medium">
              2. Xem chữ ký &amp; Xuất ảnh
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-slate-100">
        <!-- Left: 100% Native K-Workspace Controls -->
        <div id="sig-left-pane" class="lg:col-span-5 divide-y divide-slate-100 text-xs">

          <!-- 1. Chọn công ty -->
          <div class="px-5 py-4 sm:p-6 space-y-2.5">
            <div>
              <h3 class="text-xs font-semibold text-slate-900">1. Chọn công ty / chi nhánh</h3>
              <p class="text-[11px] text-slate-500 mt-0.5">Tự động áp dụng mẫu nhận diện và banner chuẩn của từng đơn vị.</p>
            </div>

            <div class="relative" id="sig-company-dropdown-wrap">
              <button type="button" id="sig-company-dropdown-trigger" onclick="SignatureUI.toggleDropdown()" aria-expanded="false"
                class="w-full h-10 px-3 rounded-xl bg-slate-100/80 hover:bg-white border border-transparent hover:border-slate-200 focus:bg-white focus:border-slate-300 focus:outline-none flex items-center justify-between gap-2 text-left transition-colors cursor-pointer">
                <span id="sig-company-trigger-label" class="flex items-center gap-2.5 min-w-0">
                  <img src="${this._esc(active.logo)}" alt="" class="w-5 h-5 object-contain shrink-0">
                  <span class="text-xs font-medium text-slate-900 truncate">${this._esc(active.name)}</span>
                </span>
                <svg id="sig-company-dropdown-chevron" class="w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
              </button>

              <div id="sig-company-dropdown-menu" class="hidden absolute left-0 right-0 top-full mt-1.5 bg-white rounded-2xl border border-slate-200/90 shadow-xl z-40 overflow-hidden">
                <div class="p-2 border-b border-slate-100 bg-slate-50/60">
                  <div class="relative">
                    <svg class="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"/></svg>
                    <input id="sig-company-search-input" type="text" oninput="SignatureUI.filterDropdown(this.value)" placeholder="Tìm nhanh công ty..."
                      class="w-full h-8 pl-8 pr-2.5 rounded-lg bg-white border border-slate-200/80 focus:border-slate-400 focus:outline-none text-xs text-slate-800 placeholder:text-slate-400">
                  </div>
                </div>
                <div id="sig-company-dropdown-list" class="max-h-60 overflow-y-auto divide-y divide-slate-100">
                  ${this._renderOptionsHtml('')}
                </div>
              </div>
            </div>
          </div>

          <!-- 2. Thông tin chữ ký -->
          <div class="px-5 py-4 sm:p-6 space-y-3">
            <h3 class="text-xs font-semibold text-slate-900">2. Điền thông tin chữ ký</h3>

            <div>
              <label class="block text-[11px] font-medium text-slate-600 mb-1">Họ và tên *</label>
              <input id="sig-f-name" type="text" value="${this._esc(s.name)}" oninput="SignatureUI.updateField('name', this.value)" placeholder="VD: NGUYỄN VĂN A" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs font-medium">
            </div>

            <div>
              <div class="flex items-center justify-between mb-1">
                <label class="text-[11px] font-medium text-slate-600">Bộ phận / Chức danh</label>
                <label class="inline-flex items-center gap-1.5 text-[11px] text-slate-600 cursor-pointer select-none">
                  <input type="checkbox" ${s.hasJob ? 'checked' : ''} onchange="SignatureUI.toggleField('hasJob', 'sig-f-job', this.checked)" class="w-3.5 h-3.5 rounded accent-slate-900">
                  <span>Hiển thị</span>
                </label>
              </div>
              <input id="sig-f-job" type="text" value="${this._esc(s.job)}" ${s.hasJob ? '' : 'disabled'} oninput="SignatureUI.updateField('job', this.value)" placeholder="VD: Phòng Kinh Doanh / Sales Dept" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs disabled:opacity-45 disabled:cursor-not-allowed">
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div id="sig-phone-col" class="sm:col-span-2">
                <div class="flex items-center justify-between mb-1">
                  <label class="text-[11px] font-medium text-slate-600">Số điện thoại</label>
                  <label class="inline-flex items-center gap-1.5 text-[11px] text-slate-600 cursor-pointer select-none">
                    <input type="checkbox" ${s.hasPhone ? 'checked' : ''} onchange="SignatureUI.toggleField('hasPhone', 'sig-f-phone', this.checked)" class="w-3.5 h-3.5 rounded accent-slate-900">
                    <span>Hiển thị</span>
                  </label>
                </div>
                <input id="sig-f-phone" type="text" value="${this._esc(s.phone)}" ${s.hasPhone ? '' : 'disabled'} oninput="SignatureUI.updateField('phone', this.value)" placeholder="(+84) 909 111 222" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs font-mono disabled:opacity-45 disabled:cursor-not-allowed">
              </div>

              <div id="sig-line-col">
                <div class="flex items-center justify-between mb-1">
                  <label class="text-[11px] font-medium text-slate-600">Line nội bộ</label>
                  <label class="inline-flex items-center gap-1.5 text-[11px] text-slate-600 cursor-pointer select-none">
                    <input type="checkbox" ${s.hasLine ? 'checked' : ''} onchange="SignatureUI.toggleField('hasLine', 'sig-f-line', this.checked)" class="w-3.5 h-3.5 rounded accent-slate-900">
                    <span>Hiện</span>
                  </label>
                </div>
                <input id="sig-f-line" type="text" value="${this._esc(s.line)}" ${s.hasLine ? '' : 'disabled'} oninput="SignatureUI.updateField('line', this.value)" placeholder="771" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs font-mono disabled:opacity-45 disabled:cursor-not-allowed">
              </div>
            </div>

            <div>
              <label class="block text-[11px] font-medium text-slate-600 mb-1">Email</label>
              <input id="sig-f-email" type="email" value="${this._esc(s.email)}" oninput="SignatureUI.updateField('email', this.value)" placeholder="bophan@kcoffee.vn" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs font-mono">
            </div>
          </div>

          <!-- 3. Độ phân giải ảnh -->
          <div class="px-5 py-4 sm:p-6 space-y-2.5">
            <span class="block text-xs font-semibold text-slate-900">3. Chất lượng xuất ảnh chữ ký</span>
            <div class="inline-flex p-1 rounded-xl bg-slate-100 gap-1">
              <button type="button" id="sig-scale-btn-1" onclick="SignatureUI.setScale(1)"
                class="min-h-[38px] sm:min-h-0 sm:h-8 px-3 rounded-lg text-xs inline-flex items-center transition-colors cursor-pointer ${s.scale === 1 ? 'bg-white text-slate-900 font-semibold shadow-2xs' : 'text-slate-600 hover:text-slate-900 font-medium'}">
                Chuẩn (1x · 700px)
              </button>
              <button type="button" id="sig-scale-btn-2" onclick="SignatureUI.setScale(2)"
                class="min-h-[38px] sm:min-h-0 sm:h-8 px-3 rounded-lg text-xs inline-flex items-center transition-colors cursor-pointer ${s.scale === 2 ? 'bg-white text-slate-900 font-semibold shadow-2xs' : 'text-slate-600 hover:text-slate-900 font-medium'}">
                Sắc nét Retina (2x · 1400px)
              </button>
            </div>
          </div>

          <div class="lg:hidden px-5 py-4 bg-slate-50/50">
            <button type="button" onclick="SignatureUI.setMobilePane('preview')" class="w-full h-11 rounded-xl bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white text-xs font-semibold shadow-2xs inline-flex items-center justify-center gap-2 cursor-pointer transition-colors">
              <span>Xem chữ ký &amp; Xuất ảnh</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
            </button>
          </div>

        </div>

        <!-- Right: Isolated 700px Signature Preview + Native Export Buttons -->
        <div id="sig-right-pane" class="hidden lg:flex lg:col-span-7 bg-slate-50/60 px-4 py-5 sm:p-6 flex-col items-center gap-4">
          <div class="w-full max-w-[744px] flex items-center justify-between gap-2">
            <span id="sig-preview-title" class="text-xs font-semibold text-slate-800 truncate">Xem trước: ${this._esc(active.name)}</span>
            <span class="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2.5 py-0.5 rounded-full shrink-0">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              <span>Chuẩn 700px · Outlook / Gmail</span>
            </span>
          </div>

          <div class="w-full max-w-[744px]">
            <iframe id="signature-builder-iframe" src="${encodeURI(active.file)}?embed=1" title="Bản xem trước chữ ký"
              class="w-full border-0 block bg-transparent" style="height: 360px;"></iframe>
          </div>

          <div class="w-full max-w-[744px] space-y-2 pt-1">
            <button type="button" onclick="SignatureUI.exportPng('copy')" class="w-full h-11 rounded-xl bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white text-xs font-semibold shadow-2xs inline-flex items-center justify-center gap-2 transition-colors cursor-pointer">
              <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"/></svg>
              <span>Copy ảnh chữ ký (Dán Ctrl + V vào Outlook / Gmail)</span>
            </button>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button type="button" onclick="SignatureUI.exportPng('download')" class="h-10 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 text-slate-700 text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer">
                <svg class="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
                <span>Tải file ảnh PNG</span>
              </button>
              <button type="button" onclick="SignatureUI.copyHtml()" class="h-10 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 text-slate-700 text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer">
                <svg class="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>
                <span>Copy chữ ký dạng HTML</span>
              </button>
            </div>
          </div>
        </div>
        </div>
      </div>
    `;
  },

  _onSigFrameReady(api) {
    this._sigApi = api;
    const meta = api.getMeta ? api.getMeta() : { hasLine: true };
    const lineCol = document.getElementById('sig-line-col');
    const phoneCol = document.getElementById('sig-phone-col');
    if (lineCol && phoneCol) {
      lineCol.classList.toggle('hidden', !meta.hasLine);
      phoneCol.className = meta.hasLine ? 'sm:col-span-2' : 'sm:col-span-3';
    }
    const emailInp = document.getElementById('sig-f-email');
    if (emailInp && meta.emailPlaceholder) {
      emailInp.placeholder = meta.emailPlaceholder;
    }
    api.sync(this.state);
  },

  updateField(key, val) {
    this.state[key] = val;
    if (this._sigApi) this._sigApi.sync(this.state);
  },

  toggleField(flagKey, inputId, checked) {
    this.state[flagKey] = Boolean(checked);
    const inp = document.getElementById(inputId);
    if (inp) inp.disabled = !checked;
    if (this._sigApi) this._sigApi.sync(this.state);
  },

  setScale(sc) {
    this.state.scale = sc === 1 ? 1 : 2;
    const b1 = document.getElementById('sig-scale-btn-1');
    const b2 = document.getElementById('sig-scale-btn-2');
    const activeCls = 'min-h-[38px] sm:min-h-0 sm:h-8 px-3 rounded-lg text-xs inline-flex items-center transition-colors cursor-pointer bg-white text-slate-900 font-semibold shadow-2xs';
    const idleCls = 'min-h-[38px] sm:min-h-0 sm:h-8 px-3 rounded-lg text-xs inline-flex items-center transition-colors cursor-pointer text-slate-600 hover:text-slate-900 font-medium';
    if (b1) b1.className = this.state.scale === 1 ? activeCls : idleCls;
    if (b2) b2.className = this.state.scale === 2 ? activeCls : idleCls;
    if (this._sigApi) this._sigApi.sync(this.state);
  },

  _renderOptionsHtml(query = '') {
    const q = this._stripAccents(query);
    const filtered = this.COMPANIES.filter(c => !q || this._stripAccents(c.name).includes(q) || this._stripAccents(c.sub).includes(q));
    if (!filtered.length) {
      return `<div class="px-3.5 py-4 text-center text-[11px] text-slate-400">Không tìm thấy công ty phù hợp</div>`;
    }
    return filtered.map(c => {
      const isSelected = c.id === this.selectedId;
      return `
        <button type="button" onclick="SignatureUI.selectCompany('${this._esc(c.id)}')"
          class="w-full px-3 py-2.5 text-left hover:bg-slate-50 flex items-center justify-between gap-2.5 transition-colors cursor-pointer ${isSelected ? 'bg-slate-50/90' : ''}">
          <div class="flex items-center gap-2.5 min-w-0">
            <img src="${this._esc(c.logo)}" alt="" class="w-5 h-5 object-contain shrink-0">
            <div class="min-w-0">
              <div class="text-xs font-semibold text-slate-900 truncate">${this._esc(c.name)}</div>
              <div class="text-[10.5px] text-slate-400 truncate">${this._esc(c.sub)}</div>
            </div>
          </div>
          ${isSelected ? `<svg class="w-4 h-4 text-emerald-600 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>` : ''}
        </button>
      `;
    }).join('');
  },

  toggleDropdown(force = null) {
    this._dropdownOpen = force !== null ? Boolean(force) : !this._dropdownOpen;
    const menu = document.getElementById('sig-company-dropdown-menu');
    const chev = document.getElementById('sig-company-dropdown-chevron');
    const trig = document.getElementById('sig-company-dropdown-trigger');
    if (menu) menu.classList.toggle('hidden', !this._dropdownOpen);
    if (chev) chev.classList.toggle('rotate-180', this._dropdownOpen);
    if (trig) trig.setAttribute('aria-expanded', this._dropdownOpen ? 'true' : 'false');

    if (this._dropdownOpen) {
      const inp = document.getElementById('sig-company-search-input');
      if (inp) {
        inp.value = '';
        this.filterDropdown('');
        setTimeout(() => inp.focus(), 30);
      }
    }

    if (!this._outsideBound) {
      this._outsideBound = true;
      document.addEventListener('click', (e) => {
        if (!this._dropdownOpen) return;
        const wrap = document.getElementById('sig-company-dropdown-wrap');
        if (wrap && !wrap.contains(e.target)) this.toggleDropdown(false);
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this._dropdownOpen) this.toggleDropdown(false);
      });
    }
  },

  filterDropdown(q) {
    const list = document.getElementById('sig-company-dropdown-list');
    if (list) list.innerHTML = this._renderOptionsHtml(q);
  },

  selectCompany(id) {
    this.selectedId = id;
    this._dropdownOpen = false;
    this.toggleDropdown(false);
    const active = this.getActiveCompany();
    const lbl = document.getElementById('sig-company-trigger-label');
    if (lbl) {
      lbl.innerHTML = `
        <img src="${this._esc(active.logo)}" alt="" class="w-5 h-5 object-contain shrink-0">
        <span class="text-xs font-medium text-slate-900 truncate">${this._esc(active.name)}</span>
      `;
    }
    const prevTitle = document.getElementById('sig-preview-title');
    if (prevTitle) prevTitle.textContent = `Xem trước: ${active.name}`;
    this.filterDropdown('');

    this._sigApi = null;
    const frame = document.getElementById('signature-builder-iframe');
    if (frame) frame.src = `${encodeURI(active.file)}?embed=1`;
  },

  async exportPng(mode) {
    if (!this._sigApi || this._exporting) return;
    this._exporting = true;
    try {
      if (window.SystemLoader) SystemLoader.show('Đang xuất ảnh chữ ký…', '', true);
      const res = await this._sigApi.exportPng(mode);
      if (window.Toast) {
        if (mode === 'copy' && res?.copied) {
          Toast.show('Đã sao chép ảnh chữ ký! Mở Outlook/Gmail nhấn Ctrl + V để dán.', 'success');
        } else {
          Toast.show(`Đã tải file ảnh chữ ký ${res?.filename || 'PNG'}!`, 'success');
        }
      }
    } catch (err) {
      if (window.Toast) Toast.show(err?.message || 'Lỗi khi xuất ảnh chữ ký.', 'error');
    } finally {
      if (window.SystemLoader) SystemLoader.hide(150);
      this._exporting = false;
    }
  },

  copyHtml() {
    if (!this._sigApi) return;
    const res = this._sigApi.copyHtml();
    if (window.Toast) {
      if (res?.ok) Toast.show('Đã sao chép chữ ký dạng HTML! Nhấn Ctrl + V để dán.', 'success');
      else Toast.show('Trình duyệt chặn copy HTML tự động, hãy dùng Copy ảnh chữ ký.', 'warning');
    }
  }
};

window.SignatureUI = SignatureUI;
