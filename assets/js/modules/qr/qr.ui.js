/**
 * Branded QR Studio UI Module (Tiện ích -> Tạo QR Code)
 * Two inline views inside #panel-qr-studio (no popup modal):
 *  1) 'create': Pick Company -> Enter Content -> Export Vector SVG / PNG
 *  2) 'config': Configure per-company QR style with a live Demo QR preview side-by-side
 */
const QrStudioUI = {
  CDN_URL: 'https://cdn.jsdelivr.net/npm/qr-code-styling@1.9.2/lib/qr-code-styling.js',
  STORAGE_KEY: 'k_workspace_qr_company_profiles_v1',
  _libPromise: null,
  _qrInstance: null,
  _dataUrlCache: {},

  viewMode: 'create', // 'create' | 'config'
  mobilePane: 'form', // 'form' | 'preview' (used on < 1024px)

  state: {
    selectedCompanyId: 'ps-corp',
    contentType: 'url', // 'url' | 'wifi' | 'bank'
    url: 'https://kcoffee.vn',
    wifiSsid: 'K-Coffee_Guest',
    wifiPassword: '',
    wifiSecurity: 'WPA',
    bankBin: '970436',
    bankAccount: '',
    bankAmount: '',
    bankNote: '',
    logoPresetOverride: null,
    logoSizeOverride: null,
    logoMarginOverride: null
  },

  VIETQR_BANKS: [
    { bin: '970436', short: 'VCB', name: 'Vietcombank' },
    { bin: '970407', short: 'TCB', name: 'Techcombank' },
    { bin: '970422', short: 'MB', name: 'MB Bank' },
    { bin: '970416', short: 'ACB', name: 'ACB' },
    { bin: '970418', short: 'BIDV', name: 'BIDV' },
    { bin: '970415', short: 'CTG', name: 'VietinBank' },
    { bin: '970432', short: 'VPB', name: 'VPBank' },
    { bin: '970423', short: 'TPB', name: 'TPBank' },
    { bin: '970403', short: 'STB', name: 'Sacombank' },
    { bin: '970437', short: 'HDB', name: 'HDBank' },
    { bin: '970441', short: 'VIB', name: 'VIB' },
    { bin: '970443', short: 'SHB', name: 'SHB' },
    { bin: '970405', short: 'AGR', name: 'Agribank' },
    { bin: '970426', short: 'MSB', name: 'MSB' },
    { bin: '970448', short: 'OCB', name: 'OCB' },
    { bin: '970431', short: 'EIB', name: 'Eximbank' },
    { bin: '970440', short: 'SEAB', name: 'SeABank' },
    { bin: '970449', short: 'LPB', name: 'LPBank' },
    { bin: '970428', short: 'NAB', name: 'Nam A Bank' },
    { bin: '970424', short: 'SHBVN', name: 'Shinhan Bank' },
    { bin: '458761', short: 'HSBC', name: 'HSBC' },
    { bin: '970410', short: 'SC', name: 'Standard Chartered' }
  ],
  WIFI_SECURITIES: [
    { id: 'WPA', label: 'WPA / WPA2' },
    { id: 'WEP', label: 'WEP' },
    { id: 'nopass', label: 'Không mật khẩu' }
  ],
  _bankDropdownOpen: false,
  _bankOutsideBound: false,
  _companyDropdownOpen: false,
  _companyOutsideBound: false,
  _wifiSecDropdownOpen: false,
  _wifiSecOutsideBound: false,

  cfgDraft: {
    id: 'ps-corp',
    isNew: false,
    name: 'Phúc Sinh Corp',
    dotType: 'dots',
    cornerStyle: 'squircle-square',
    dotColor: '#163362',
    cornerSquareColor: '#43b02a',
    cornerDotColor: '#163362',
    logoPreset: 'globe-green',
    customLogoDataUrl: '',
    logoSize: 0.28,
    logoMargin: 8
  },

  DEFAULT_COMPANIES: [
    {
      id: 'ps-corp',
      name: 'Phúc Sinh Corp',
      dotType: 'dots',
      cornerStyle: 'squircle-square',
      dotColor: '#163362',
      cornerSquareColor: '#43b02a',
      cornerDotColor: '#163362',
      logoPreset: 'globe-green',
      customLogoDataUrl: '',
      logoSize: 0.28,
      logoMargin: 8
    },
    {
      id: 'k-coffee',
      name: 'K-Coffee',
      dotType: 'dots',
      cornerStyle: 'squircle-square',
      dotColor: '#991b1b',
      cornerSquareColor: '#0f172a',
      cornerDotColor: '#991b1b',
      logoPreset: 'images/symbol.png',
      customLogoDataUrl: '',
      logoSize: 0.28,
      logoMargin: 8
    },
    {
      id: 'ps-consumer',
      name: 'Phúc Sinh Consumer',
      dotType: 'dots',
      cornerStyle: 'squircle-square',
      dotColor: '#163362',
      cornerSquareColor: '#43b02a',
      cornerDotColor: '#163362',
      logoPreset: 'images/icon-192.png',
      customLogoDataUrl: '',
      logoSize: 0.28,
      logoMargin: 8
    },
    {
      id: 'viet-spices',
      name: 'Viet Spices',
      dotType: 'rounded',
      cornerStyle: 'squircle-square',
      dotColor: '#047857',
      cornerSquareColor: '#0f172a',
      cornerDotColor: '#047857',
      logoPreset: 'globe-green',
      customLogoDataUrl: '',
      logoSize: 0.28,
      logoMargin: 8
    }
  ],

  LOGO_PRESETS: [
    { id: 'globe-green', label: 'Icon theo loại', src: '' }
  ],

  DOT_TYPES: [
    { id: 'dots', label: 'Chấm tròn' },
    { id: 'rounded', label: 'Bo mềm' },
    { id: 'extra-rounded', label: 'Siêu bo' },
    { id: 'classy', label: 'Cổ điển' },
    { id: 'classy-rounded', label: 'Vát mềm' },
    { id: 'square', label: 'Vuông' }
  ],

  CORNER_STYLES: [
    { id: 'squircle-square', label: 'Chuẩn Cty', sq: 'extra-rounded', dot: 'square' },
    { id: 'dot', label: 'Mắt tròn', sq: 'dot', dot: 'dot' },
    { id: 'rounded', label: 'Bo + Tròn', sq: 'extra-rounded', dot: 'dot' },
    { id: 'square', label: 'Vuông sắc', sq: 'square', dot: 'square' }
  ],

  _esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  },

  getCompanies() {
    if (window.CompaniesData) {
      return CompaniesData.getAll().map(c => ({
        id: c.id,
        name: c.short_name || c.name,
        website: c.website || '',
        brand_logo: c.brand_logo || '',
        ...(c.qr_config || {})
      }));
    }
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {}
    return this.DEFAULT_COMPANIES.map(c => ({ ...c }));
  },

  saveCompanies(list) {
    if (window.CompaniesData) {
      (list || []).forEach(item => {
        const existing = CompaniesData.getById(item.id);
        CompaniesData.save({
          ...(existing || {}),
          id: item.id,
          name: existing?.name || item.name,
          short_name: item.name,
          qr_config: item
        });
      });
      return;
    }
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(list || []));
    } catch (_) {}
  },

  getActiveCompany() {
    const list = this.getCompanies();
    return list.find(c => c.id === this.state.selectedCompanyId) || list[0];
  },

  getEffectiveCompany() {
    const comp = this.getActiveCompany();
    if (!comp) return null;
    return {
      ...comp,
      logoPreset: this.state.logoPresetOverride !== null ? this.state.logoPresetOverride : (comp.logoPreset ?? 'globe-green'),
      logoSize: this.state.logoSizeOverride !== null ? this.state.logoSizeOverride : (comp.logoSize ?? 0.28),
      logoMargin: this.state.logoMarginOverride !== null ? this.state.logoMarginOverride : (comp.logoMargin ?? 8)
    };
  },

  _getGlobeBadgeDataUrl(bgColor = '#43b02a', contentType = 'url') {
    let iconSvg = '';
    if (contentType === 'wifi') {
      iconSvg = `<g fill="none" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 42a40 40 0 0 1 56 0"/><path d="M32 54a26 26 0 0 1 36 0"/><path d="M42 66a12 12 0 0 1 16 0"/><circle cx="50" cy="76" r="3.5" fill="#ffffff" stroke="none"/></g>`;
    } else if (contentType === 'bank') {
      iconSvg = `<g fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 41L50 24l28 17H22z"/><line x1="31" y1="41" x2="31" y2="66"/><line x1="43.5" y1="41" x2="43.5" y2="66"/><line x1="56.5" y1="41" x2="56.5" y2="66"/><line x1="69" y1="41" x2="69" y2="66"/><line x1="22" y1="74" x2="78" y2="74"/></g>`;
    } else {
      iconSvg = `<g fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="50" cy="50" r="28"/><ellipse cx="50" cy="50" rx="13" ry="28"/><line x1="22" y1="50" x2="78" y2="50"/><path d="M26 35h48M26 65h48"/></g>`;
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="18" fill="${bgColor}"/>${iconSvg}</svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  },

  _getCompanyLogoThumb(company) {
    if (!company) return '';
    if (company.logoPreset === 'company-logo') return company.brand_logo || company.customLogoDataUrl || '';
    if (company.logoPreset === 'custom') return company.customLogoDataUrl || company.brand_logo || '';
    if (company.logoPreset === 'globe-green') return this._getGlobeBadgeDataUrl(company.badgeBgColor || company.cornerSquareColor || '#43b02a', this.state.contentType);
    return company.logoPreset || '';
  },

  ensureLib() {
    if (window.QRCodeStyling) return Promise.resolve(window.QRCodeStyling);
    if (this._libPromise) return this._libPromise;
    this._libPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = this.CDN_URL;
      script.async = true;
      script.onload = () => {
        if (window.QRCodeStyling) resolve(window.QRCodeStyling);
        else reject(new Error('QRCodeStyling failed to initialize'));
      };
      script.onerror = () => {
        this._libPromise = null;
        reject(new Error('Không tải được thư viện QR Code (kiểm tra kết nối mạng).'));
      };
      document.head.appendChild(script);
    });
    return this._libPromise;
  },

  async _toDataUrl(src) {
    if (!src) return '';
    if (src.startsWith('data:')) return src;
    if (this._dataUrlCache[src]) return this._dataUrlCache[src];
    try {
      const res = await fetch(src);
      if (!res.ok) return src;
      const blob = await res.blob();
      const dataUrl = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || src));
        reader.onerror = () => resolve(src);
        reader.readAsDataURL(blob);
      });
      this._dataUrlCache[src] = dataUrl;
      return dataUrl;
    } catch (_) {
      return src;
    }
  },

  _tlv(tag, val) {
    const s = String(val ?? '');
    return `${tag}${String(s.length).padStart(2, '0')}${s}`;
  },

  _stripAccents(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[đĐ]/g, m => (m === 'đ' ? 'd' : 'D'))
      .replace(/[^\x20-\x7E]/g, '')
      .trim();
  },

  _crc16Ccitt(payload) {
    let crc = 0xffff;
    for (let i = 0; i < payload.length; i++) {
      crc ^= payload.charCodeAt(i) << 8;
      for (let j = 0; j < 8; j++) {
        crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
        crc &= 0xffff;
      }
    }
    return crc.toString(16).toUpperCase().padStart(4, '0');
  },

  _buildVietQrPayload(bin, account, amountRaw, noteRaw) {
    const cleanBin = String(bin || '970436').replace(/\D/g, '').slice(0, 6);
    const cleanAcc = String(account || '').replace(/\s+/g, '').replace(/[^a-zA-Z0-9]/g, '');
    const cleanAmount = String(amountRaw || '').replace(/\D/g, '').replace(/^0+/, '');
    const cleanNote = this._stripAccents(noteRaw).slice(0, 50);

    const beneficiary = this._tlv('00', cleanBin) + this._tlv('01', cleanAcc || '0000000000');
    const merchantInfo = this._tlv('00', 'A000000727') + this._tlv('01', beneficiary) + this._tlv('02', 'QRIBFTTA');

    let body = '';
    body += this._tlv('00', '01');
    body += this._tlv('01', cleanAmount ? '12' : '11');
    body += this._tlv('38', merchantInfo);
    body += this._tlv('53', '704');
    if (cleanAmount) body += this._tlv('54', cleanAmount);
    body += this._tlv('58', 'VN');
    if (cleanNote) body += this._tlv('62', this._tlv('08', cleanNote));
    body += '6304';

    return body + this._crc16Ccitt(body);
  },

  _buildQrPayload() {
    const s = this.state;
    if (s.contentType === 'wifi') {
      const escWifi = (v) => String(v || '').replace(/([\\;,:""])/g, '\\$1');
      return `WIFI:T:${s.wifiSecurity || 'WPA'};S:${escWifi(s.wifiSsid)};P:${escWifi(s.wifiPassword)};;`;
    }
    if (s.contentType === 'bank') {
      return this._buildVietQrPayload(s.bankBin, s.bankAccount, s.bankAmount, s.bankNote);
    }
    return (s.url || '').trim() || 'https://kcoffee.vn';
  },

  setViewMode(mode) {
    this.viewMode = mode === 'config' ? 'config' : 'create';
    if (this.viewMode === 'config') {
      const active = this.getActiveCompany();
      this._loadCompanyIntoDraft(active?.id);
    }
    this.render();
  },

  _loadCompanyIntoDraft(companyId) {
    const list = this.getCompanies();
    const comp = list.find(c => c.id === companyId) || list[0];
    this.cfgDraft = {
      id: comp?.id || '',
      isNew: false,
      name: comp?.name || '',
      dotType: comp?.dotType || 'dots',
      cornerStyle: comp?.cornerStyle || 'squircle-square',
      dotColor: comp?.dotColor || '#163362',
      cornerSquareColor: comp?.cornerSquareColor || '#43b02a',
      cornerDotColor: comp?.cornerDotColor || '#163362',
      logoPreset: comp?.logoPreset ?? 'globe-green',
      customLogoDataUrl: comp?.customLogoDataUrl || '',
      logoSize: comp?.logoSize || 0.28,
      logoMargin: 8
    };
  },

  async render() {
    const panel = document.getElementById('panel-qr-studio');
    if (!panel) return;
    if (window.CompaniesData && !CompaniesData.cloudSynced) {
      CompaniesData.syncWithSupabase();
    }

    const headerActions = document.getElementById('page-header-actions');
    if (headerActions && window.BookingUI && BookingUI.activeTab === 'qr-studio') {
      const canManageCompanies = window.BookingData && (
        BookingData.isSuperAdmin() ||
        (BookingData.currentUser?.role || '').toLowerCase() === 'admin' ||
        BookingData.hasPermission('manage_companies')
      );
      if (this.viewMode === 'config' || !canManageCompanies) {
        headerActions.innerHTML = '';
      } else {
        headerActions.innerHTML = `
          <button type="button" onclick="BookingUI.switchTab('companies')" class="h-9 px-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 text-slate-700 text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors">
            <svg class="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            <span>Quản lý công ty</span>
          </button>
        `;
      }
      const strip = document.getElementById('mobile-page-heading-strip');
      if (strip) {
        const hasActions = Boolean(headerActions.innerHTML.trim());
        strip.classList.toggle('hidden', !hasActions);
        strip.classList.toggle('flex', hasActions);
      }
    }

    if (this.viewMode === 'config') {
      await this._renderConfigView(panel);
    } else {
      await this._renderCreateView(panel);
    }
  },

  setMobilePane(pane) {
    this.mobilePane = pane === 'preview' ? 'preview' : 'form';
    const isPreview = this.mobilePane === 'preview';
    const left = document.getElementById('qr-create-left-pane');
    const right = document.getElementById('qr-create-right-pane');
    const btnForm = document.getElementById('qr-mob-tab-form');
    const btnPrev = document.getElementById('qr-mob-tab-preview');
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
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  },

  async _renderCreateView(panel) {
    const companies = this.getCompanies();
    const activeCompany = this.getActiveCompany();
    if (activeCompany && this.state.selectedCompanyId !== activeCompany.id) {
      this.state.selectedCompanyId = activeCompany.id;
    }

    const s = this.state;
    const isPreview = this.mobilePane === 'preview';
    panel.innerHTML = `
      <div class="-mx-4 sm:-mx-6 border-t border-slate-100">
        <!-- Mobile Segmented Switcher (< 1024px) -->
        <div class="lg:hidden px-4 py-2.5 bg-slate-50/80 border-b border-slate-100">
          <div role="tablist" aria-label="Chế độ nhập liệu và xem mã QR" class="p-1 rounded-xl bg-slate-200/70 grid grid-cols-2 gap-1">
            <button type="button" role="tab" id="qr-mob-tab-form" aria-selected="${!isPreview}" onclick="QrStudioUI.setMobilePane('form')"
              class="min-h-[38px] px-3 rounded-lg text-xs transition-colors cursor-pointer ${!isPreview ? 'bg-white text-slate-900 font-semibold shadow-2xs' : 'text-slate-600 hover:text-slate-900 font-medium'}">
              1. Nhập nội dung
            </button>
            <button type="button" role="tab" id="qr-mob-tab-preview" aria-selected="${isPreview}" onclick="QrStudioUI.setMobilePane('preview')"
              class="min-h-[38px] px-3 rounded-lg text-xs transition-colors cursor-pointer ${isPreview ? 'bg-white text-slate-900 font-semibold shadow-2xs' : 'text-slate-600 hover:text-slate-900 font-medium'}">
              2. Xem mã QR &amp; Tải file
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-slate-100">
        <!-- Left: Pick Company & Enter Content -->
        <div id="qr-create-left-pane" class="${isPreview ? 'hidden lg:block ' : ''}lg:col-span-7 divide-y divide-slate-100">

          <!-- 1. Chọn công ty -->
          <div class="px-5 py-4 sm:p-6 space-y-3">
            <div>
              <h3 class="text-xs font-semibold text-slate-900">1. Chọn công ty / thương hiệu</h3>
              <p class="text-[11px] text-slate-500 mt-0.5">Kiểu chấm, màu sắc và logo được áp tự động theo chuẩn từng công ty.</p>
            </div>

            <div class="relative" id="qr-company-dropdown-wrap">
              ${(() => {
                const activeLogo = activeCompany?.brand_logo || this._getCompanyLogoThumb(activeCompany);
                return `
                  <button type="button" id="qr-company-dropdown-trigger" onclick="QrStudioUI.toggleCompanyDropdown()" aria-expanded="false"
                    class="w-full h-10 px-3 rounded-xl bg-slate-100/80 hover:bg-white border border-transparent hover:border-slate-200 focus:bg-white focus:border-slate-300 focus:outline-none flex items-center justify-between gap-2 text-left transition-colors cursor-pointer">
                    <span class="flex items-center gap-2.5 min-w-0">
                      ${activeLogo
                        ? `<img src="${activeLogo}" alt="" class="w-5 h-5 object-contain shrink-0">`
                        : `<span class="w-5 h-5 rounded-md bg-white border border-slate-200/80 text-slate-700 font-bold text-[10px] flex items-center justify-center shrink-0">${this._esc((activeCompany?.name || 'C').slice(0, 2).toUpperCase())}</span>`
                      }
                      <span class="text-sm sm:text-xs font-medium text-slate-900 truncate">${this._esc(activeCompany?.name || 'Chọn công ty')}</span>
                      <span class="inline-flex items-center gap-1 shrink-0">
                        <span class="w-2 h-2 rounded-full" style="background:${this._esc(activeCompany?.dotColor || '#163362')};"></span>
                        <span class="w-2 h-2 rounded-full" style="background:${this._esc(activeCompany?.cornerSquareColor || '#43b02a')};"></span>
                      </span>
                    </span>
                    <svg id="qr-company-dropdown-chevron" class="w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                  </button>

                  <div id="qr-company-dropdown-menu" class="hidden absolute left-0 right-0 top-full mt-1.5 bg-white rounded-2xl border border-slate-200/90 shadow-xl z-40 overflow-hidden">
                    <div class="p-2 border-b border-slate-100 bg-slate-50/60">
                      <div class="relative">
                        <svg class="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"/></svg>
                        <input id="qr-company-search-input" type="text" oninput="QrStudioUI.filterCompanyDropdown(this.value)" placeholder="Tìm nhanh công ty / thương hiệu..."
                          class="w-full h-8 pl-8 pr-2.5 rounded-lg bg-white border border-slate-200/80 focus:border-slate-400 focus:outline-none text-xs text-slate-800 placeholder:text-slate-400">
                      </div>
                    </div>
                    <div id="qr-company-dropdown-list" class="max-h-56 overflow-y-auto divide-y divide-slate-100">
                      ${this._renderCompanyOptionsHtml('')}
                    </div>
                  </div>
                `;
              })()}
            </div>
          </div>

          <!-- 2. Nội dung QR -->
          <div class="px-5 py-4 sm:p-6 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h3 class="text-xs font-semibold text-slate-900">2. Điền nội dung mã QR</h3>
              <div class="inline-flex p-1 rounded-xl bg-slate-100 gap-0.5">
                ${[
                  { id: 'url', label: 'Link URL' },
                  { id: 'wifi', label: 'Wi-Fi' },
                  { id: 'bank', label: 'Ngân hàng' }
                ].map(t => `
                  <button type="button" onclick="QrStudioUI.setContentType('${t.id}')"
                    class="min-h-[38px] sm:min-h-0 px-3 sm:px-2.5 py-1.5 rounded-lg text-[11.5px] inline-flex items-center transition-colors cursor-pointer ${s.contentType === t.id ? 'bg-white text-slate-900 font-semibold shadow-2xs' : 'text-slate-600 hover:text-slate-900 font-medium'}">
                    ${t.label}
                  </button>
                `).join('')}
              </div>
            </div>

            <div id="qr-content-fields" class="space-y-2.5 text-xs">
              ${this._renderContentFieldsHtml()}
            </div>
          </div>

          <!-- 3. Tùy chỉnh logo ở tâm mã QR -->
          <div class="px-5 py-4 sm:p-6 space-y-3.5">
            ${(() => {
              const eff = this.getEffectiveCompany();
              const isStd = eff?.logoPreset !== 'company-logo' && eff?.logoPreset !== 'custom';
              const isCompLogo = !isStd;
              const stdThumb = this._getGlobeBadgeDataUrl(eff?.badgeBgColor || eff?.cornerSquareColor || '#43b02a', s.contentType);
              const compLogoSrc = activeCompany?.brand_logo || activeCompany?.customLogoDataUrl || '';
              const effSize = Math.min(0.34, Math.max(0.24, Number(eff?.logoSize || 0.28)));
              const effMargin = Math.min(16, Math.max(0, Number(eff?.logoMargin ?? 8)));
              const hasOverride = s.logoPresetOverride !== null || s.logoSizeOverride !== null || s.logoMarginOverride !== null;
              return `
                <div class="flex items-center justify-between gap-2">
                  <span class="block text-xs font-semibold text-slate-900">3. Logo ở tâm mã QR</span>
                  ${hasOverride ? `
                    <button type="button" onclick="QrStudioUI.resetCreateLogoOverrides()" class="min-h-[36px] sm:min-h-0 px-1 inline-flex items-center text-[11px] font-medium text-slate-500 hover:text-slate-900 underline underline-offset-2 cursor-pointer">
                      Khôi phục chuẩn Cty
                    </button>
                  ` : ''}
                </div>

                <div class="inline-flex p-1 rounded-xl bg-slate-100 gap-1 max-w-full overflow-x-auto">
                  <button type="button" onclick="QrStudioUI.setCreateLogoPreset('globe-green')"
                    class="h-9 px-3 rounded-lg text-xs inline-flex items-center gap-2 transition-colors cursor-pointer shrink-0 ${isStd ? 'bg-white text-slate-900 font-semibold shadow-2xs' : 'text-slate-600 hover:text-slate-900 font-medium'}">
                    ${stdThumb ? `<img src="${stdThumb}" alt="" class="w-4 h-4 object-contain shrink-0">` : ''}
                    <span>Icon theo loại</span>
                  </button>
                  <button type="button" onclick="QrStudioUI.setCreateLogoPreset('company-logo')"
                    class="h-9 px-3 rounded-lg text-xs inline-flex items-center gap-2 transition-colors cursor-pointer shrink-0 ${isCompLogo ? 'bg-white text-slate-900 font-semibold shadow-2xs' : 'text-slate-600 hover:text-slate-900 font-medium'}">
                    ${compLogoSrc ? `<img src="${compLogoSrc}" alt="" class="w-5 h-5 object-contain shrink-0">` : ''}
                    <span>Logo công ty</span>
                  </button>
                </div>

                ${(isCompLogo && !compLogoSrc)
                  ? `<p class="text-[11px] text-amber-700">Công ty này chưa có logo riêng — hãy tải logo ở mục Quản lý công ty.</p>`
                  : `<p class="text-[11px] text-slate-400">Logo công ty hiển thị trực tiếp không có nền màu bao quanh.</p>`
                }

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-0.5">
                  <div>
                    <div class="flex items-center justify-between text-[11px] font-medium text-slate-600 mb-1">
                      <span>Kích thước logo</span>
                      <span id="qr-create-size-val" class="font-mono">${Math.round(effSize * 100)}%</span>
                    </div>
                    <input type="range" min="0.24" max="0.34" step="0.02" value="${effSize}"
                      oninput="QrStudioUI.updateCreateLogoMetric('logoSizeOverride', Number(this.value))"
                      class="w-full accent-slate-900 cursor-pointer">
                  </div>
                  <div>
                    <div class="flex items-center justify-between text-[11px] font-medium text-slate-600 mb-1">
                      <span>Khoảng trắng quanh logo</span>
                      <span id="qr-create-margin-val" class="font-mono">${effMargin}px</span>
                    </div>
                    <input type="range" min="0" max="16" step="1" value="${effMargin}"
                      oninput="QrStudioUI.updateCreateLogoMetric('logoMarginOverride', Number(this.value))"
                      class="w-full accent-slate-900 cursor-pointer">
                  </div>
                </div>
              `;
            })()}
          </div>

          <div class="lg:hidden px-5 py-4 bg-slate-50/50">
            <button type="button" onclick="QrStudioUI.setMobilePane('preview')" class="w-full h-11 rounded-xl bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white text-xs font-semibold shadow-2xs inline-flex items-center justify-center gap-2 cursor-pointer transition-colors">
              <span>Xem mã QR &amp; Tải file</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
            </button>
          </div>

        </div>

        <!-- Right: White-Background Live Preview & Export -->
        <div id="qr-create-right-pane" class="${isPreview ? 'flex ' : 'hidden '}lg:flex lg:col-span-5 bg-slate-50/60 px-5 py-5 sm:p-6 flex-col items-center justify-start gap-4">
          <div class="w-full max-w-[320px] flex items-center justify-between gap-2">
            <span class="text-xs font-semibold text-slate-800 truncate">${this._esc(activeCompany?.name || 'Phúc Sinh')}</span>
            <span class="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2.5 py-0.5 rounded-full shrink-0">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              <span>Chuẩn đồng bộ · ECC H</span>
            </span>
          </div>

          <div class="w-full max-w-[320px] aspect-square rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-center p-5">
            <div id="qr-studio-canvas" class="w-full h-full flex items-center justify-center [&>svg]:w-full [&>svg]:h-full [&>svg]:max-w-full [&>svg]:max-h-full">
              <span class="text-xs text-slate-400">Đang khởi tạo QR Vector…</span>
            </div>
          </div>

          <div class="w-full max-w-[320px] space-y-2">
            <button type="button" onclick="QrStudioUI.downloadSvg()" class="w-full h-11 rounded-xl bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white text-xs font-semibold shadow-2xs inline-flex items-center justify-center gap-2 transition-colors cursor-pointer">
              <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
              <span>Tải file SVG (Vector chuẩn in)</span>
            </button>
            <button type="button" onclick="QrStudioUI.downloadPng()" class="w-full h-10 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 text-slate-700 text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer">
              <svg class="w-3.5 h-3.5 shrink-0 text-slate-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
              <span>Tải PNG (2048px)</span>
            </button>
          </div>
        </div>
        </div>
      </div>
    `;

    await this._renderQrToContainer('qr-studio-canvas', this.getEffectiveCompany(), this._buildQrPayload(), this.state.contentType);
  },

  async _renderConfigView(panel) {
    const companies = this.getCompanies();
    const d = this.cfgDraft;

    panel.innerHTML = `
      <div class="-mx-4 sm:-mx-6 border-t border-slate-100">
        <!-- Unified Detail Header (Matches #user-detail-view) -->
        <div class="px-4 sm:px-6 py-3 border-b border-slate-100 flex items-center justify-between gap-3">
          <div class="flex items-center gap-2.5 min-w-0">
            <button type="button" onclick="QrStudioUI.setViewMode('create')" class="w-9 h-9 sm:w-8 sm:h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer flex items-center justify-center shrink-0" title="Quay lại tạo QR" aria-label="Quay lại tạo QR">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
            </button>
            <div class="min-w-0">
              <nav class="flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
                <span onclick="QrStudioUI.setViewMode('create')" class="hover:text-slate-900 cursor-pointer">Tạo QR Code</span>
                <span>/</span>
                <span class="text-slate-700 truncate">Cấu hình công ty</span>
              </nav>
              <h3 class="text-sm font-semibold font-display tracking-tight text-slate-900 truncate">${this._esc(d.isNew ? 'Thêm công ty mới' : `Cấu hình: ${d.name || 'Công ty'}`)}</h3>
            </div>
          </div>
          <button type="button" onclick="QrStudioUI.startNewCompanyProfile()" class="h-9 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium cursor-pointer transition-colors shrink-0">
            + Thêm công ty
          </button>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
          <!-- Left: Company Style Config Form -->
          <form onsubmit="QrStudioUI.handleSaveCompanyConfig(event)" class="lg:col-span-7 divide-y divide-slate-100 text-xs">
            <!-- Company Tabs -->
            <div class="px-5 py-4 sm:p-6 space-y-2.5">
              <span class="block text-[11px] font-medium text-slate-500">Chọn công ty đang cấu hình</span>
              <div class="flex flex-wrap gap-1.5">
                ${companies.map(c => {
                  const active = !d.isNew && c.id === d.id;
                  return `
                    <button type="button" onclick="QrStudioUI.selectConfigCompany('${this._esc(c.id)}')"
                      class="h-9 px-3 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${active ? 'bg-slate-900 text-white border-slate-900' : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'}">
                      ${this._esc(c.name)}
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Form Fields -->
            <div class="px-5 py-4 sm:p-6 space-y-4">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label class="block text-[11px] font-medium text-slate-600 mb-1">Tên công ty *</label>
                  <input id="qr-cfg-name" type="text" required value="${this._esc(d.name)}" oninput="QrStudioUI.updateCfgDraft('name', this.value)" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs" placeholder="VD: Phúc Sinh Corp">
                </div>
                <div>
                  <label class="block text-[11px] font-medium text-slate-600 mb-1">Kiểu 3 góc định vị</label>
                  <select onchange="QrStudioUI.updateCfgDraft('cornerStyle', this.value)" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs">
                    ${this.CORNER_STYLES.map(cs => `<option value="${cs.id}" ${d.cornerStyle === cs.id ? 'selected' : ''}>${cs.label}</option>`).join('')}
                  </select>
                </div>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label class="block text-[11px] font-medium text-slate-600 mb-1">Kiểu chấm</label>
                  <select onchange="QrStudioUI.updateCfgDraft('dotType', this.value)" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs">
                    ${this.DOT_TYPES.map(dt => `<option value="${dt.id}" ${d.dotType === dt.id ? 'selected' : ''}>${dt.label}</option>`).join('')}
                  </select>
                </div>
                <div>
                  <label class="block text-[11px] font-medium text-slate-600 mb-1.5">Màu chấm</label>
                  <div class="flex items-center gap-2.5 h-10 px-2 rounded-xl bg-white border border-slate-200/90 hover:border-slate-300 transition-all shadow-2xs">
                    <label class="relative w-6 h-6 rounded-lg shrink-0 cursor-pointer ring-1 ring-inset ring-black/10 shadow-2xs" style="background-color: ${this._esc(d.dotColor)};">
                      <input type="color" value="${this._esc(d.dotColor)}" oninput="this.parentElement.style.backgroundColor=this.value; this.parentElement.nextElementSibling.textContent=this.value.toUpperCase(); QrStudioUI.updateCfgDraft('dotColor', this.value)" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer">
                    </label>
                    <span class="font-mono text-[11.5px] font-medium text-slate-800 uppercase">${this._esc(d.dotColor)}</span>
                  </div>
                </div>
                <div>
                  <label class="block text-[11px] font-medium text-slate-600 mb-1.5">Viền 3 góc</label>
                  <div class="flex items-center gap-2.5 h-10 px-2 rounded-xl bg-white border border-slate-200/90 hover:border-slate-300 transition-all shadow-2xs">
                    <label class="relative w-6 h-6 rounded-lg shrink-0 cursor-pointer ring-1 ring-inset ring-black/10 shadow-2xs" style="background-color: ${this._esc(d.cornerSquareColor)};">
                      <input type="color" value="${this._esc(d.cornerSquareColor)}" oninput="this.parentElement.style.backgroundColor=this.value; this.parentElement.nextElementSibling.textContent=this.value.toUpperCase(); QrStudioUI.updateCfgDraft('cornerSquareColor', this.value)" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer">
                    </label>
                    <span class="font-mono text-[11.5px] font-medium text-slate-800 uppercase">${this._esc(d.cornerSquareColor)}</span>
                  </div>
                </div>
                <div>
                  <label class="block text-[11px] font-medium text-slate-600 mb-1.5">Tâm 3 góc</label>
                  <div class="flex items-center gap-2.5 h-10 px-2 rounded-xl bg-white border border-slate-200/90 hover:border-slate-300 transition-all shadow-2xs">
                    <label class="relative w-6 h-6 rounded-lg shrink-0 cursor-pointer ring-1 ring-inset ring-black/10 shadow-2xs" style="background-color: ${this._esc(d.cornerDotColor)};">
                      <input type="color" value="${this._esc(d.cornerDotColor)}" oninput="this.parentElement.style.backgroundColor=this.value; this.parentElement.nextElementSibling.textContent=this.value.toUpperCase(); QrStudioUI.updateCfgDraft('cornerDotColor', this.value)" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer">
                    </label>
                    <span class="font-mono text-[11.5px] font-medium text-slate-800 uppercase">${this._esc(d.cornerDotColor)}</span>
                  </div>
                </div>
              </div>

              <div class="space-y-2 pt-1">
                <span class="block text-[11px] font-medium text-slate-600">Logo ở tâm mã QR</span>
                <div class="flex flex-wrap items-center gap-2">
                  ${this.LOGO_PRESETS.map(lp => {
                    const thumbSrc = lp.id === 'globe-green' ? this._getGlobeBadgeDataUrl(d.cornerSquareColor || '#43b02a') : lp.src;
                    const active = d.logoPreset === lp.id;
                    return `
                      <button type="button" onclick="QrStudioUI.selectDraftLogo('${lp.id}')"
                        class="h-9 px-2.5 rounded-xl border text-[11px] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${active ? 'bg-slate-900 text-white border-slate-900' : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'}">
                        ${thumbSrc ? `<img src="${thumbSrc}" alt="" class="w-4 h-4 rounded object-contain bg-white">` : ''}
                        <span>${lp.label}</span>
                      </button>`;
                  }).join('')}
                  <label class="h-9 px-2.5 rounded-xl border border-dashed ${d.logoPreset === 'custom' ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'} text-[11px] font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors">
                    <span>${d.logoPreset === 'custom' ? 'Đã chọn logo riêng' : '+ Tải logo (SVG / PNG)'}</span>
                    <input type="file" accept="image/svg+xml,.svg,image/png,image/jpeg,image/webp,image/*" onchange="QrStudioUI.handleDraftLogoUpload(event)" class="hidden">
                  </label>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                <div>
                  <div class="flex items-center justify-between text-[11px] font-medium text-slate-600 mb-1">
                    <span>Kích thước logo (chuẩn an toàn)</span>
                    <span id="qr-cfg-size-val" class="font-mono">${Math.round(d.logoSize * 100)}%</span>
                  </div>
                  <input type="range" min="0.24" max="0.34" step="0.02" value="${Math.min(0.34, Math.max(0.24, d.logoSize || 0.28))}" oninput="QrStudioUI.updateCfgDraft('logoSize', Number(this.value))" class="w-full accent-slate-900 cursor-pointer">
                </div>
                <div class="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/75 text-[11px] text-slate-600">
                  <span class="font-semibold text-slate-800 block">Khoảng trắng quanh logo: Chuẩn 8px</span>
                  <span class="text-slate-500">Tự động khoét chấm nền an toàn (ECC H · 30%).</span>
                </div>
              </div>

              <div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                ${(!d.isNew && companies.length > 1) ? `
                  <button type="button" onclick="QrStudioUI.deleteEditingCompany()" class="h-9 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-medium cursor-pointer transition-colors">
                    Xóa công ty
                  </button>
                ` : '<span></span>'}
                <div class="flex items-center gap-2">
                  <button type="button" onclick="QrStudioUI.setViewMode('create')" class="h-9 px-3.5 rounded-xl bg-slate-100/80 hover:bg-slate-200/70 text-slate-700 text-xs font-medium cursor-pointer transition-colors">Hủy</button>
                  <button type="submit" class="h-9 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer transition-colors shadow-2xs">Lưu cấu hình</button>
                </div>
              </div>
            </div>
          </form>

          <!-- Right: Live Demo Result -->
          <div class="lg:col-span-5 bg-slate-50/60 px-5 py-5 sm:p-6 flex flex-col items-center justify-start gap-3">
            <div class="w-full max-w-[300px] flex items-center justify-between gap-2">
              <span class="text-xs font-semibold text-slate-800 truncate">Demo kết quả: ${this._esc(d.name || 'Công ty mới')}</span>
              <span class="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2 py-0.5 rounded-full shrink-0">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <span>Live</span>
              </span>
            </div>

            <div class="w-full max-w-[300px] aspect-square rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-center p-5">
              <div id="qr-cfg-demo-canvas" class="w-full h-full flex items-center justify-center [&>svg]:w-full [&>svg]:h-full [&>svg]:max-w-full [&>svg]:max-h-full">
                <span class="text-xs text-slate-400">Đang cập nhật demo…</span>
              </div>
            </div>

            <p class="text-[11px] text-slate-500 text-center max-w-[280px] leading-relaxed">
              Thay đổi màu sắc, kiểu chấm, góc định vị hoặc logo ở bên trái để xem ngay kết quả QR thực tế trên nền trắng.
            </p>
          </div>
        </div>
        </div>
      </div>
    `;

    await this._renderQrToContainer('qr-cfg-demo-canvas', d, 'https://kcoffee.vn');
  },

  _renderContentFieldsHtml() {
    const s = this.state;
    if (s.contentType === 'wifi') {
      return `
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div>
            <label class="block text-[11px] font-medium text-slate-600 mb-1">Tên Wi-Fi (SSID)</label>
            <input type="text" value="${this._esc(s.wifiSsid)}" oninput="QrStudioUI.updateField('wifiSsid', this.value)" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs">
          </div>
          <div>
            <label class="block text-[11px] font-medium text-slate-600 mb-1">Mật khẩu</label>
            <input type="text" value="${this._esc(s.wifiPassword)}" oninput="QrStudioUI.updateField('wifiPassword', this.value)" placeholder="Để trống nếu mở" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs">
          </div>
          <div class="relative" id="qr-wifisec-dropdown-wrap">
            <label class="block text-[11px] font-medium text-slate-600 mb-1">Bảo mật</label>
            ${(() => {
              const activeSec = this.WIFI_SECURITIES.find(item => item.id === s.wifiSecurity) || this.WIFI_SECURITIES[0];
              return `
                <button type="button" id="qr-wifisec-dropdown-trigger" onclick="QrStudioUI.toggleWifiSecDropdown()" aria-expanded="false"
                  class="w-full h-10 px-3 rounded-xl bg-slate-100/80 hover:bg-white border border-transparent hover:border-slate-200 focus:bg-white focus:border-slate-300 focus:outline-none flex items-center justify-between gap-2 text-left transition-colors cursor-pointer">
                  <span class="text-sm sm:text-xs font-medium text-slate-900 truncate">${this._esc(activeSec.label)}</span>
                  <svg id="qr-wifisec-dropdown-chevron" class="w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                </button>
                <div id="qr-wifisec-dropdown-menu" class="hidden absolute left-0 right-0 top-full mt-1.5 bg-white rounded-2xl border border-slate-200/90 shadow-xl z-40 overflow-hidden divide-y divide-slate-100">
                  ${this.WIFI_SECURITIES.map(item => {
                    const isSelected = item.id === activeSec.id;
                    return `
                      <button type="button" onclick="QrStudioUI.selectWifiSec('${item.id}')"
                        class="w-full px-3 py-2.5 text-left hover:bg-slate-50 flex items-center justify-between gap-2 transition-colors cursor-pointer ${isSelected ? 'bg-slate-50/90' : ''}">
                        <span class="text-xs font-semibold text-slate-900 truncate">${this._esc(item.label)}</span>
                        ${isSelected ? `<svg class="w-4 h-4 text-emerald-600 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>` : ''}
                      </button>
                    `;
                  }).join('')}
                </div>
              `;
            })()}
          </div>
        </div>
      `;
    }
    if (s.contentType === 'bank') {
      const selectedBank = this.VIETQR_BANKS.find(b => b.bin === s.bankBin) || this.VIETQR_BANKS[0];
      return `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div class="relative" id="qr-bank-dropdown-wrap">
            <label class="block text-[11px] font-medium text-slate-600 mb-1">Ngân hàng (NAPAS 247)</label>
            <button type="button" id="qr-bank-dropdown-trigger" onclick="QrStudioUI.toggleBankDropdown()" aria-expanded="false"
              class="w-full h-10 px-3 rounded-xl bg-slate-100/80 hover:bg-white border border-transparent hover:border-slate-200 focus:bg-white focus:border-slate-300 focus:outline-none flex items-center justify-between gap-2 text-left transition-colors cursor-pointer">
              <span class="flex items-center gap-2 min-w-0">
                <span class="px-1.5 py-0.5 rounded-md bg-white border border-slate-200/80 text-[10px] font-bold text-slate-700 font-mono shrink-0">${this._esc(selectedBank.short)}</span>
                <span class="text-sm sm:text-xs font-medium text-slate-900 truncate">${this._esc(selectedBank.name)}</span>
              </span>
              <svg id="qr-bank-dropdown-chevron" class="w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
            </button>

            <div id="qr-bank-dropdown-menu" class="hidden absolute left-0 right-0 top-full mt-1.5 bg-white rounded-2xl border border-slate-200/90 shadow-xl z-40 overflow-hidden">
              <div class="p-2 border-b border-slate-100 bg-slate-50/60">
                <div class="relative">
                  <svg class="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"/></svg>
                  <input id="qr-bank-search-input" type="text" oninput="QrStudioUI.filterBankDropdown(this.value)" placeholder="Tìm tên, mã (VCB, MB) hoặc BIN..."
                    class="w-full h-8 pl-8 pr-2.5 rounded-lg bg-white border border-slate-200/80 focus:border-slate-400 focus:outline-none text-xs text-slate-800 placeholder:text-slate-400">
                </div>
              </div>
              <div id="qr-bank-dropdown-list" class="max-h-56 overflow-y-auto divide-y divide-slate-100">
                ${this._renderBankOptionsHtml('')}
              </div>
            </div>
          </div>
          <div>
            <label class="block text-[11px] font-medium text-slate-600 mb-1">Số tài khoản *</label>
            <input type="text" inputmode="numeric" value="${this._esc(s.bankAccount)}" oninput="QrStudioUI.updateField('bankAccount', this.value)" placeholder="VD: 0071001234567" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs font-mono">
          </div>
          <div>
            <label class="block text-[11px] font-medium text-slate-600 mb-1">Số tiền VNĐ (tùy chọn)</label>
            <input type="number" min="0" step="1000" value="${this._esc(s.bankAmount)}" oninput="QrStudioUI.updateField('bankAmount', this.value)" placeholder="Để trống nếu khách tự nhập" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs font-mono">
          </div>
          <div>
            <label class="block text-[11px] font-medium text-slate-600 mb-1">Nội dung CK (tùy chọn)</label>
            <input type="text" maxlength="50" value="${this._esc(s.bankNote)}" oninput="QrStudioUI.updateField('bankNote', this.value)" placeholder="VD: Thanh toan don hang" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs">
          </div>
        </div>
        <p class="text-[11px] text-slate-400">Chuẩn VietQR EMVCo — quét trực tiếp trên mọi app ngân hàng &amp; ví điện tử tại Việt Nam.</p>
      `;
    }
    return `
      <input type="url" value="${this._esc(s.url)}" oninput="QrStudioUI.updateField('url', this.value)" placeholder="https://kcoffee.vn" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs font-mono">
    `;
  },

  _renderCompanyOptionsHtml(query = '') {
    const q = this._stripAccents(query).toLowerCase();
    const companies = this.getCompanies();
    const activeCompany = this.getActiveCompany();
    const filtered = companies.filter(c => {
      if (!q) return true;
      return this._stripAccents(c.name).toLowerCase().includes(q)
        || this._stripAccents(c.website || '').toLowerCase().includes(q);
    });
    if (!filtered.length) {
      return `<div class="px-3.5 py-4 text-center text-[11px] text-slate-400">Không tìm thấy công ty phù hợp</div>`;
    }
    return filtered.map(c => {
      const isSelected = c.id === activeCompany?.id;
      const cLogo = c.brand_logo || this._getCompanyLogoThumb(c);
      return `
        <button type="button" onclick="QrStudioUI.selectCompany('${this._esc(c.id)}')"
          class="w-full px-3 py-2.5 text-left hover:bg-slate-50 flex items-center justify-between gap-2.5 transition-colors cursor-pointer ${isSelected ? 'bg-slate-50/90' : ''}">
          <div class="flex items-center gap-2.5 min-w-0">
            ${cLogo
              ? `<img src="${cLogo}" alt="" class="w-5 h-5 object-contain shrink-0">`
              : `<span class="w-5 h-5 rounded-md bg-slate-100 text-slate-700 font-bold text-[10px] flex items-center justify-center shrink-0">${this._esc((c.name || 'C').slice(0, 2).toUpperCase())}</span>`
            }
            <div class="min-w-0">
              <div class="text-xs font-semibold text-slate-900 truncate">${this._esc(c.name)}</div>
              <div class="flex items-center gap-1.5 text-[10.5px] text-slate-400">
                <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background:${this._esc(c.dotColor || '#163362')};"></span>
                <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background:${this._esc(c.cornerSquareColor || '#43b02a')};"></span>
                <span class="truncate">${this._esc(c.website || 'Chuẩn thương hiệu')}</span>
              </div>
            </div>
          </div>
          ${isSelected ? `<svg class="w-4 h-4 text-emerald-600 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>` : ''}
        </button>
      `;
    }).join('');
  },

  toggleCompanyDropdown(force = null) {
    this._companyDropdownOpen = force !== null ? Boolean(force) : !this._companyDropdownOpen;
    const menu = document.getElementById('qr-company-dropdown-menu');
    const chev = document.getElementById('qr-company-dropdown-chevron');
    const trig = document.getElementById('qr-company-dropdown-trigger');
    if (menu) menu.classList.toggle('hidden', !this._companyDropdownOpen);
    if (chev) chev.classList.toggle('rotate-180', this._companyDropdownOpen);
    if (trig) trig.setAttribute('aria-expanded', this._companyDropdownOpen ? 'true' : 'false');

    if (this._companyDropdownOpen) {
      const searchEl = document.getElementById('qr-company-search-input');
      if (searchEl) {
        searchEl.value = '';
        this.filterCompanyDropdown('');
        setTimeout(() => searchEl.focus(), 30);
      }
    }

    if (!this._companyOutsideBound) {
      this._companyOutsideBound = true;
      document.addEventListener('click', (e) => {
        if (!this._companyDropdownOpen) return;
        const wrap = document.getElementById('qr-company-dropdown-wrap');
        if (wrap && !wrap.contains(e.target)) {
          this.toggleCompanyDropdown(false);
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this._companyDropdownOpen) {
          this.toggleCompanyDropdown(false);
        }
      });
    }
  },

  filterCompanyDropdown(query) {
    const listEl = document.getElementById('qr-company-dropdown-list');
    if (listEl) listEl.innerHTML = this._renderCompanyOptionsHtml(query);
  },

  selectCompany(companyId) {
    this.state.selectedCompanyId = companyId;
    this.state.logoPresetOverride = null;
    this.state.logoSizeOverride = null;
    this.state.logoMarginOverride = null;
    this._companyDropdownOpen = false;
    this.render();
  },

  setCreateLogoPreset(preset) {
    this.state.logoPresetOverride = preset === 'company-logo' ? 'company-logo' : 'globe-green';
    this.render();
  },

  updateCreateLogoMetric(key, val) {
    this.state[key] = val;
    const eff = this.getEffectiveCompany();
    const sizeEl = document.getElementById('qr-create-size-val');
    if (sizeEl && eff) sizeEl.textContent = `${Math.round((eff.logoSize || 0.28) * 100)}%`;
    const marginEl = document.getElementById('qr-create-margin-val');
    if (marginEl && eff) marginEl.textContent = `${eff.logoMargin ?? 8}px`;
    this._renderQrToContainer('qr-studio-canvas', eff, this._buildQrPayload(), this.state.contentType);
  },

  resetCreateLogoOverrides() {
    this.state.logoPresetOverride = null;
    this.state.logoSizeOverride = null;
    this.state.logoMarginOverride = null;
    this.render();
  },

  _renderBankOptionsHtml(query = '') {
    const q = this._stripAccents(query).toLowerCase();
    const filtered = this.VIETQR_BANKS.filter(b => {
      if (!q) return true;
      return b.name.toLowerCase().includes(q) || b.short.toLowerCase().includes(q) || b.bin.includes(q);
    });
    if (!filtered.length) {
      return `<div class="px-3.5 py-4 text-center text-[11px] text-slate-400">Không tìm thấy ngân hàng phù hợp</div>`;
    }
    return filtered.map(b => {
      const isSelected = b.bin === this.state.bankBin;
      return `
        <button type="button" onclick="QrStudioUI.selectBank('${b.bin}')"
          class="w-full px-3 py-2.5 text-left hover:bg-slate-50 flex items-center justify-between gap-2.5 transition-colors cursor-pointer ${isSelected ? 'bg-slate-50/90' : ''}">
          <div class="flex items-center gap-2.5 min-w-0">
            <span class="px-1.5 py-0.5 rounded-md bg-slate-100 border border-slate-200/70 text-[10px] font-bold text-slate-700 font-mono shrink-0 min-w-[40px] text-center">${this._esc(b.short)}</span>
            <div class="min-w-0">
              <div class="text-xs font-semibold text-slate-900 truncate">${this._esc(b.name)}</div>
              <div class="text-[10.5px] font-mono text-slate-400">BIN ${this._esc(b.bin)}</div>
            </div>
          </div>
          ${isSelected ? `<svg class="w-4 h-4 text-emerald-600 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>` : ''}
        </button>
      `;
    }).join('');
  },

  toggleBankDropdown(force = null) {
    this._bankDropdownOpen = force !== null ? Boolean(force) : !this._bankDropdownOpen;
    const menu = document.getElementById('qr-bank-dropdown-menu');
    const chev = document.getElementById('qr-bank-dropdown-chevron');
    const trig = document.getElementById('qr-bank-dropdown-trigger');
    if (menu) menu.classList.toggle('hidden', !this._bankDropdownOpen);
    if (chev) chev.classList.toggle('rotate-180', this._bankDropdownOpen);
    if (trig) trig.setAttribute('aria-expanded', this._bankDropdownOpen ? 'true' : 'false');

    if (this._bankDropdownOpen) {
      const searchEl = document.getElementById('qr-bank-search-input');
      if (searchEl) {
        searchEl.value = '';
        this.filterBankDropdown('');
        setTimeout(() => searchEl.focus(), 30);
      }
    }

    if (!this._bankOutsideBound) {
      this._bankOutsideBound = true;
      document.addEventListener('click', (e) => {
        if (!this._bankDropdownOpen) return;
        const wrap = document.getElementById('qr-bank-dropdown-wrap');
        if (wrap && !wrap.contains(e.target)) {
          this.toggleBankDropdown(false);
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this._bankDropdownOpen) {
          this.toggleBankDropdown(false);
        }
      });
    }
  },

  filterBankDropdown(query) {
    const listEl = document.getElementById('qr-bank-dropdown-list');
    if (listEl) listEl.innerHTML = this._renderBankOptionsHtml(query);
  },

  selectBank(bin) {
    this.state.bankBin = bin;
    this._bankDropdownOpen = false;
    this.render();
  },

  toggleWifiSecDropdown(force = null) {
    this._wifiSecDropdownOpen = force !== null ? Boolean(force) : !this._wifiSecDropdownOpen;
    const menu = document.getElementById('qr-wifisec-dropdown-menu');
    const chev = document.getElementById('qr-wifisec-dropdown-chevron');
    const trig = document.getElementById('qr-wifisec-dropdown-trigger');
    if (menu) menu.classList.toggle('hidden', !this._wifiSecDropdownOpen);
    if (chev) chev.classList.toggle('rotate-180', this._wifiSecDropdownOpen);
    if (trig) trig.setAttribute('aria-expanded', this._wifiSecDropdownOpen ? 'true' : 'false');

    if (!this._wifiSecOutsideBound) {
      this._wifiSecOutsideBound = true;
      document.addEventListener('click', (e) => {
        if (!this._wifiSecDropdownOpen) return;
        const wrap = document.getElementById('qr-wifisec-dropdown-wrap');
        if (wrap && !wrap.contains(e.target)) {
          this.toggleWifiSecDropdown(false);
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this._wifiSecDropdownOpen) {
          this.toggleWifiSecDropdown(false);
        }
      });
    }
  },

  selectWifiSec(sec) {
    this.state.wifiSecurity = sec;
    this._wifiSecDropdownOpen = false;
    this.render();
  },

  setContentType(type) {
    this._bankDropdownOpen = false;
    this._companyDropdownOpen = false;
    this._wifiSecDropdownOpen = false;
    this.state.contentType = type;
    this.render();
  },

  updateField(key, val) {
    this.state[key] = val;
    this._renderQrToContainer('qr-studio-canvas', this.getEffectiveCompany(), this._buildQrPayload(), this.state.contentType);
  },

  // Config draft handlers (updates live demo immediately)
  selectConfigCompany(companyId) {
    this._loadCompanyIntoDraft(companyId);
    this.render();
  },

  startNewCompanyProfile() {
    this.cfgDraft = {
      id: '',
      isNew: true,
      name: '',
      dotType: 'dots',
      cornerStyle: 'squircle-square',
      dotColor: '#163362',
      cornerSquareColor: '#43b02a',
      cornerDotColor: '#163362',
      logoPreset: 'globe-green',
      customLogoDataUrl: '',
      logoSize: 0.28,
      logoMargin: 8
    };
    this.render();
  },

  updateCfgDraft(key, val) {
    this.cfgDraft[key] = val;
    if (key === 'logoSize') {
      const el = document.getElementById('qr-cfg-size-val');
      if (el) el.textContent = `${Math.round(val * 100)}%`;
    } else if (key === 'logoMargin') {
      const el = document.getElementById('qr-cfg-margin-val');
      if (el) el.textContent = `${val}px`;
    }
    this._renderQrToContainer('qr-cfg-demo-canvas', this.cfgDraft, 'https://kcoffee.vn');
  },

  selectDraftLogo(id) {
    this.cfgDraft.logoPreset = id;
    if (id !== 'custom') this.cfgDraft.customLogoDataUrl = '';
    this.render();
  },

  async handleDraftLogoUpload(e) {
    const file = e?.target?.files?.[0];
    if (!file) return;
    const isSvg = file.type === 'image/svg+xml' || /\.svg$/i.test(file.name || '');
    if (isSvg) {
      try {
        let svgText = await file.text();
        svgText = svgText
          .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
          .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
          .trim();
        if (!/<svg[\s>]/i.test(svgText)) {
          if (window.Toast) Toast.show('File SVG không hợp lệ!', 'error');
          return;
        }
        if (!/xmlns\s*=/i.test(svgText)) {
          svgText = svgText.replace(/<svg/i, '<svg xmlns="http://www.w3.org/2000/svg"');
        }
        this.cfgDraft.customLogoDataUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgText);
        this.cfgDraft.logoPreset = 'custom';
        this.render();
      } catch (_) {
        if (window.Toast) Toast.show('Không thể đọc file SVG.', 'error');
      }
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      this.cfgDraft.customLogoDataUrl = String(reader.result || '');
      this.cfgDraft.logoPreset = 'custom';
      this.render();
    };
    reader.readAsDataURL(file);
  },

  handleSaveCompanyConfig(e) {
    e.preventDefault();
    const name = String(this.cfgDraft.name || '').trim();
    if (!name) return;

    const list = this.getCompanies();
    const id = this.cfgDraft.isNew || !this.cfgDraft.id ? `comp-${Date.now().toString(36)}` : this.cfgDraft.id;
    const record = {
      id,
      name,
      dotType: this.cfgDraft.dotType || 'dots',
      cornerStyle: this.cfgDraft.cornerStyle || 'squircle-square',
      dotColor: this.cfgDraft.dotColor || '#163362',
      cornerSquareColor: this.cfgDraft.cornerSquareColor || '#43b02a',
      cornerDotColor: this.cfgDraft.cornerDotColor || '#163362',
      logoPreset: this.cfgDraft.logoPreset ?? 'globe-green',
      customLogoDataUrl: this.cfgDraft.logoPreset === 'custom' ? this.cfgDraft.customLogoDataUrl : '',
      logoSize: Math.min(0.34, Math.max(0.24, Number(this.cfgDraft.logoSize || 0.28))),
      logoMargin: 8
    };

    const idx = list.findIndex(c => c.id === id);
    if (idx >= 0) list[idx] = record;
    else list.push(record);

    this.saveCompanies(list);
    this.state.selectedCompanyId = id;
    this.viewMode = 'create';
    if (window.Toast) Toast.show(`Đã lưu cấu hình QR cho ${name}!`, 'success');
    this.render();
  },

  deleteEditingCompany() {
    const list = this.getCompanies();
    if (list.length <= 1 || this.cfgDraft.isNew || !this.cfgDraft.id) return;
    const next = list.filter(c => c.id !== this.cfgDraft.id);
    this.saveCompanies(next);
    if (this.state.selectedCompanyId === this.cfgDraft.id) {
      this.state.selectedCompanyId = next[0]?.id || '';
    }
    this._loadCompanyIntoDraft(next[0]?.id);
    if (window.Toast) Toast.show('Đã xóa cấu hình công ty', 'info');
    this.render();
  },

  // ==========================================
  // SVG RENDERING & EXPORT (ALWAYS WHITE BG)
  // ==========================================
  async _renderQrToContainer(containerId, comp, dataStr, contentType = 'url') {
    const container = document.getElementById(containerId);
    if (!container || !comp) return;

    try {
      const QRCodeStyling = await this.ensureLib();
      const cornerCfg = this.CORNER_STYLES.find(c => c.id === comp.cornerStyle) || this.CORNER_STYLES[0];

      const rawLogo = comp.logoPreset === 'company-logo'
        ? (comp.brand_logo || comp.customLogoDataUrl || '')
        : (comp.logoPreset === 'custom'
            ? (comp.customLogoDataUrl || comp.brand_logo || '')
            : (comp.logoPreset === 'globe-green' || !comp.logoPreset
                ? this._getGlobeBadgeDataUrl(comp.badgeBgColor || comp.cornerSquareColor || '#43b02a', contentType)
                : comp.logoPreset));
      const logoDataUrl = rawLogo ? await this._toDataUrl(rawLogo) : '';

      const options = {
        width: 300,
        height: 300,
        type: 'svg',
        data: dataStr || 'https://kcoffee.vn',
        margin: 10,
        qrOptions: {
          errorCorrectionLevel: 'H'
        },
        dotsOptions: {
          type: comp.dotType || 'dots',
          color: comp.dotColor || '#163362'
        },
        cornersSquareOptions: {
          type: cornerCfg.sq,
          color: comp.cornerSquareColor || '#43b02a'
        },
        cornersDotOptions: {
          type: cornerCfg.dot,
          color: comp.cornerDotColor || '#163362'
        },
        backgroundOptions: {
          color: '#ffffff'
        },
        image: logoDataUrl || undefined,
        imageOptions: {
          hideBackgroundDots: true,
          imageSize: Math.min(0.34, Math.max(0.24, comp.logoSize || 0.28)),
          margin: Math.min(16, Math.max(0, Number(comp.logoMargin ?? 8))),
          crossOrigin: 'anonymous'
        }
      };

      container.innerHTML = '';
      const instance = new QRCodeStyling(options);
      this._qrInstance = instance;
      instance.append(container);
      if (instance._svgDrawingPromise) {
        await instance._svgDrawingPromise;
      }

      const svg = container.querySelector('svg');
      if (svg) {
        svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        svg.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink');
        if (comp.cornerStyle === 'squircle-square') {
          this._roundCornerDotsInSvg(svg);
        }
        this._inlineSvgLogoInQr(svg, logoDataUrl);
      }
    } catch (err) {
      container.innerHTML = `<div class="text-xs text-rose-600 text-center p-4">${this._esc(err?.message || 'Không thể tạo QR Code')}</div>`;
    }
  },

  _roundCornerDotsInSvg(svg) {
    if (!svg) return;
    const clips = Array.from(svg.querySelectorAll('defs > *')).filter(el => /^clip-path-corners-dot-color/i.test(el.id || ''));
    clips.forEach((clip) => {
      clip.querySelectorAll('rect').forEach((r) => {
        const w = parseFloat(r.getAttribute('width') || '0');
        if (w > 0) {
          const rad = (w * 0.24).toFixed(2);
          r.setAttribute('rx', rad);
          r.setAttribute('ry', rad);
        }
      });
    });
  },

  _decodeSvgDataUrl(dataUrl) {
    if (!dataUrl || typeof dataUrl !== 'string') return '';
    if (!/^data:image\/svg\+xml/i.test(dataUrl)) return '';
    const commaIdx = dataUrl.indexOf(',');
    if (commaIdx === -1) return '';
    const meta = dataUrl.slice(0, commaIdx);
    const body = dataUrl.slice(commaIdx + 1);
    try {
      if (/;base64/i.test(meta)) {
        const binary = atob(body.replace(/\s+/g, ''));
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        return new TextDecoder('utf-8').decode(bytes);
      }
      return decodeURIComponent(body);
    } catch (_) {
      return '';
    }
  },

  _inlineSvgLogoInQr(svg, fallbackDataUrl = '') {
    if (!svg) return;
    const imgEls = Array.from(svg.querySelectorAll('image'));
    if (!imgEls.length) return;
    imgEls.forEach((imgEl) => this._inlineSingleSvgImage(svg, imgEl, fallbackDataUrl));
  },

  _inlineSingleSvgImage(svg, imgEl, fallbackDataUrl = '') {
    if (!svg || !imgEl || !imgEl.parentNode) return;

    const href = imgEl.getAttribute('href') || imgEl.getAttribute('xlink:href') || fallbackDataUrl || '';
    const rawSvgText = this._decodeSvgDataUrl(href);
    if (!rawSvgText) return; // Keep raster PNG/JPG <image> as-is

    const parser = new DOMParser();
    const doc = parser.parseFromString(rawSvgText, 'image/svg+xml');
    if (doc.querySelector('parsererror')) return;
    const logoRoot = doc.documentElement;
    if (!logoRoot || logoRoot.tagName.toLowerCase() !== 'svg') return;

    const targetX = parseFloat(imgEl.getAttribute('x') || '0');
    const targetY = parseFloat(imgEl.getAttribute('y') || '0');
    const targetW = parseFloat(imgEl.getAttribute('width') || '0');
    const targetH = parseFloat(imgEl.getAttribute('height') || '0');
    if (!(targetW > 0 && targetH > 0)) return;

    // Parse logo viewBox or fallback to width/height
    let vbX = 0, vbY = 0, vbW = 100, vbH = 100;
    const vbAttr = logoRoot.getAttribute('viewBox');
    if (vbAttr) {
      const parts = vbAttr.trim().split(/[\s,]+/).map(Number);
      if (parts.length === 4 && parts.every(n => Number.isFinite(n)) && parts[2] > 0 && parts[3] > 0) {
        [vbX, vbY, vbW, vbH] = parts;
      }
    } else {
      const lw = parseFloat(logoRoot.getAttribute('width') || '0');
      const lh = parseFloat(logoRoot.getAttribute('height') || '0');
      if (lw > 0 && lh > 0) {
        vbW = lw;
        vbH = lh;
      }
    }

    // Scope IDs and CSS classes so Illustrator / CorelDRAW never hit collisions with QR <defs>
    const idPrefix = 'qrlogo-';
    const idMap = new Map();
    logoRoot.querySelectorAll('[id]').forEach((el) => {
      const oldId = el.getAttribute('id');
      if (!oldId) return;
      const newId = oldId.startsWith(idPrefix) ? oldId : `${idPrefix}${oldId}`;
      idMap.set(oldId, newId);
      el.setAttribute('id', newId);
    });

    if (idMap.size > 0) {
      const replaceUrlRefs = (val) => String(val).replace(/url\(\s*(['"]?)#([^'")\s]+)\1\s*\)/g, (m, q, id) => {
        return idMap.has(id) ? `url(#${idMap.get(id)})` : m;
      });
      logoRoot.querySelectorAll('*').forEach((el) => {
        Array.from(el.attributes).forEach((attr) => {
          let nextVal = attr.value;
          if (/url\(#/i.test(nextVal)) nextVal = replaceUrlRefs(nextVal);
          if ((attr.name === 'href' || attr.name === 'xlink:href') && nextVal.startsWith('#')) {
            const refId = nextVal.slice(1);
            if (idMap.has(refId)) nextVal = `#${idMap.get(refId)}`;
          }
          if (nextVal !== attr.value) el.setAttribute(attr.name, nextVal);
        });
      });
      logoRoot.querySelectorAll('style').forEach((styleEl) => {
        styleEl.textContent = replaceUrlRefs(styleEl.textContent || '');
      });
    }

    // Scope CSS class selectors inside <style> tags (common in Illustrator-exported SVGs)
    const classSet = new Set();
    logoRoot.querySelectorAll('style').forEach((styleEl) => {
      const css = styleEl.textContent || '';
      styleEl.textContent = css.replace(/\.([a-zA-Z_-][\w-]*)/g, (_, cls) => {
        classSet.add(cls);
        return `.${idPrefix}${cls}`;
      });
    });
    if (classSet.size > 0) {
      logoRoot.querySelectorAll('[class]').forEach((el) => {
        const next = (el.getAttribute('class') || '')
          .split(/\s+/)
          .filter(Boolean)
          .map(c => classSet.has(c) ? `${idPrefix}${c}` : c)
          .join(' ');
        el.setAttribute('class', next);
      });
    }

    // Remove non-vector metadata / scripts
    logoRoot.querySelectorAll('script, title, desc, metadata').forEach(el => el.remove());

    // Move logo <defs> (gradients, clipPaths, styles) into root QR <defs> for Illustrator compatibility
    let rootDefs = svg.querySelector(':scope > defs');
    if (!rootDefs) {
      rootDefs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
      svg.insertBefore(rootDefs, svg.firstChild);
    }
    logoRoot.querySelectorAll(':scope > defs').forEach((defsNode) => {
      Array.from(defsNode.childNodes).forEach((child) => {
        rootDefs.appendChild(document.importNode(child, true));
      });
      defsNode.remove();
    });
    logoRoot.querySelectorAll(':scope > style').forEach((styleNode) => {
      rootDefs.appendChild(document.importNode(styleNode, true));
      styleNode.remove();
    });

    // Uniform contain transform (matches preserveAspectRatio="xMidYMid meet")
    const scale = Math.min(targetW / vbW, targetH / vbH);
    const drawW = vbW * scale;
    const drawH = vbH * scale;
    const tx = targetX + (targetW - drawW) / 2 - vbX * scale;
    const ty = targetY + (targetH - drawH) / 2 - vbY * scale;

    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    group.setAttribute('id', 'qr-center-logo');
    group.setAttribute('transform', `translate(${tx.toFixed(3)} ${ty.toFixed(3)}) scale(${scale.toFixed(6)})`);

    // Copy inherited presentation attributes (e.g., fill="none", stroke, etc.) if present on logo <svg>
    ['fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin'].forEach((attr) => {
      const val = logoRoot.getAttribute(attr);
      if (val !== null) group.setAttribute(attr, val);
    });

    Array.from(logoRoot.childNodes).forEach((child) => {
      group.appendChild(document.importNode(child, true));
    });

    imgEl.parentNode.replaceChild(group, imgEl);
  },

  _getCurrentSvgString() {
    const svg = document.querySelector('#qr-studio-canvas svg');
    if (!svg) return '';
    // Clone & re-run vector inlining right at export time so async <image> draws can never leak into the file
    const clone = svg.cloneNode(true);
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink');
    this._inlineSvgLogoInQr(clone);
    const serialized = new XMLSerializer().serializeToString(clone);
    return serialized.startsWith('<?xml')
      ? serialized
      : `<?xml version="1.0" encoding="UTF-8"?>\n${serialized}`;
  },

  downloadSvg() {
    const svgStr = this._getCurrentSvgString();
    if (!svgStr) {
      if (window.Toast) Toast.show('Chưa có mã QR để xuất!', 'warning');
      return;
    }
    const comp = this.getActiveCompany();
    const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `qr-${comp?.id || 'company'}-${Date.now()}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    if (window.Toast) Toast.show('Đã tải file SVG Vector sắc nét!', 'success');
  },

  downloadPng() {
    const svgStr = this._getCurrentSvgString();
    if (!svgStr) {
      if (window.Toast) Toast.show('Chưa có mã QR để xuất!', 'warning');
      return;
    }
    const comp = this.getActiveCompany();
    const size = 2048;
    const img = new Image();
    const svgBlob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, size, size);
      ctx.drawImage(img, 0, 0, size, size);
      URL.revokeObjectURL(url);
      canvas.toBlob((pngBlob) => {
        if (!pngBlob) return;
        const pngUrl = URL.createObjectURL(pngBlob);
        const a = document.createElement('a');
        a.href = pngUrl;
        a.download = `qr-${comp?.id || 'company'}-${Date.now()}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(pngUrl);
        if (window.Toast) Toast.show('Đã tải ảnh PNG 2048×2048px!', 'success');
      }, 'image/png');
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      if (window.Toast) Toast.show('Không thể chuyển đổi sang PNG.', 'error');
    };
    img.src = url;
  }
};

window.QrStudioUI = QrStudioUI;
