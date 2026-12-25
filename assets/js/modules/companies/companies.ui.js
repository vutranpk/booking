/**
 * Companies Management UI (Cài đặt -> Công ty)
 * Supports List View (search, add, delete) and Inline Detail View (enterprise info + live QR Code setup).
 */
const CompaniesUI = {
  viewMode: 'list', // 'list' | 'detail'
  searchQuery: '',
  draft: null,

  _esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  },

  _emptyDraft() {
    return {
      id: '',
      isNew: true,
      name: '',
      short_name: '',
      code: '',
      tax_code: '',
      phone: '',
      email: '',
      website: 'https://kcoffee.vn',
      address: '',
      brand_logo: '',
      qr_config: {
        dotType: 'dots',
        cornerStyle: 'squircle-square',
        dotColor: '#163362',
        cornerSquareColor: '#43b02a',
        cornerDotColor: '#163362',
        badgeBgColor: '#43b02a',
        logoPreset: 'globe-green',
        customLogoDataUrl: '',
        logoSize: 0.28,
        logoMargin: 8
      }
    };
  },

  openDetail(companyId = null) {
    if (companyId) {
      const found = CompaniesData.getById(companyId);
      if (!found) return;
      this.draft = JSON.parse(JSON.stringify(found));
      this.draft.isNew = false;
    } else {
      this.draft = this._emptyDraft();
    }
    this.viewMode = 'detail';
    this.render();
  },

  backToList() {
    this.viewMode = 'list';
    this.draft = null;
    this.render();
  },

  setSearch(q) {
    this.searchQuery = q || '';
    this.render();
  },

  async render() {
    const panel = document.getElementById('panel-companies');
    if (!panel) return;
    if (window.CompaniesData && !CompaniesData.cloudSynced) {
      CompaniesData.syncWithSupabase();
    }

    if (this.viewMode === 'detail' && this.draft) {
      await this._renderDetailView(panel);
    } else {
      this._renderListView(panel);
    }
  },

  _renderListView(panel) {
    const headerActions = document.getElementById('page-header-actions');
    if (headerActions && window.BookingUI && BookingUI.activeTab === 'companies') {
      headerActions.innerHTML = `
        <div class="flex items-center gap-2 w-full sm:w-auto">
          <div class="relative flex-1 sm:flex-initial">
            <input type="text" oninput="CompaniesUI.setSearch(this.value)" value="${this._esc(this.searchQuery)}" placeholder="Tìm tên công ty, mã, MST..."
              class="w-full sm:w-60 h-9 text-sm sm:text-xs bg-slate-100/80 border border-transparent hover:bg-slate-100 rounded-xl pl-8 pr-3 text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10">
            <svg class="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          </div>
          <button type="button" onclick="CompaniesUI.openDetail(null)" class="h-9 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white text-xs font-medium shadow-2xs inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer shrink-0 transition-colors">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>
            <span>Thêm công ty</span>
          </button>
        </div>
      `;
      const strip = document.getElementById('mobile-page-heading-strip');
      if (strip) {
        strip.classList.remove('hidden');
        strip.classList.add('flex');
      }
    }

    const q = this.searchQuery.trim().toLowerCase();
    const all = CompaniesData.getAll();
    const list = all.filter(c => {
      if (!q) return true;
      return `${c.name} ${c.short_name} ${c.code} ${c.tax_code} ${c.website}`.toLowerCase().includes(q);
    });

    if (!list.length) {
      panel.innerHTML = `
        <div class="-mx-4 sm:-mx-6 border-t border-slate-100 py-12 px-6 text-center">
          <p class="text-xs font-semibold text-slate-700">Không tìm thấy công ty nào</p>
          <p class="text-[11px] text-slate-400 mt-1">Thêm công ty mới để quản lý thông tin doanh nghiệp và mẫu QR Code riêng.</p>
          <button type="button" onclick="CompaniesUI.openDetail(null)" class="mt-3.5 h-9 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors">
            + Thêm công ty mới
          </button>
        </div>
      `;
      return;
    }

    const desktopRows = list.map(c => {
      const qr = c.qr_config || {};
      const logoThumb = c.brand_logo || (window.QrStudioUI ? QrStudioUI._getCompanyLogoThumb(qr) : '');
      return `
        <tr onclick="CompaniesUI.openDetail('${this._esc(c.id)}')" class="hover:bg-slate-50/70 transition-colors cursor-pointer group">
          <td class="py-3.5 pl-6 pr-3">
            <div class="flex items-center gap-3">
              ${logoThumb
                ? `<div class="w-7 h-7 flex items-center justify-center shrink-0"><img src="${logoThumb}" alt="" class="w-full h-full object-contain"></div>`
                : `<div class="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 font-bold text-[10px] flex items-center justify-center shrink-0">${this._esc((c.code || c.short_name || 'C').slice(0, 3))}</div>`
              }
              <div class="min-w-0">
                <div class="text-xs font-semibold text-slate-900 truncate">${this._esc(c.short_name || c.name)}</div>
                <div class="text-[11px] text-slate-500 truncate">${this._esc(c.name)}</div>
              </div>
            </div>
          </td>
          <td class="py-3.5 px-3 text-xs font-mono text-slate-600">${this._esc(c.code || '—')}</td>
          <td class="py-3.5 px-3 text-xs text-slate-600 truncate max-w-[200px]">${this._esc(c.website || c.email || '—')}</td>
          <td class="py-3.5 px-3">
            <div class="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-slate-50 border border-slate-200/75 text-[11px] text-slate-700">
              <span class="w-2.5 h-2.5 rounded-full border border-black/10" style="background:${this._esc(qr.dotColor)};"></span>
              <span class="w-2.5 h-2.5 rounded-full border border-black/10" style="background:${this._esc(qr.cornerSquareColor)};"></span>
              <span>${qr.dotType === 'dots' ? 'Chấm tròn' : 'Bo mềm'}</span>
            </div>
          </td>
          <td class="py-3.5 pl-3 pr-6 text-right" onclick="event.stopPropagation()">
            <div class="inline-flex items-center justify-end gap-1.5">
              <button type="button" onclick="CompaniesUI.openDetail('${this._esc(c.id)}')" class="h-8 px-3 rounded-xl bg-slate-100/80 hover:bg-slate-200/70 text-slate-700 text-xs font-medium cursor-pointer transition-colors">
                Chi tiết &amp; QR
              </button>
              ${all.length > 1 ? `
                <button type="button" onclick="CompaniesUI.deleteCompany('${this._esc(c.id)}')" class="w-8 h-8 rounded-xl bg-rose-50/80 hover:bg-rose-100 text-rose-600 inline-flex items-center justify-center cursor-pointer transition-colors" title="Xóa công ty" aria-label="Xóa công ty">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                </button>
              ` : ''}
            </div>
          </td>
        </tr>
      `;
    }).join('');

    const mobileRows = list.map(c => {
      const qr = c.qr_config || {};
      const logoThumb = c.brand_logo || (window.QrStudioUI ? QrStudioUI._getCompanyLogoThumb(qr) : '');
      return `
        <div onclick="CompaniesUI.openDetail('${this._esc(c.id)}')" class="px-5 py-4 hover:bg-slate-50/70 active:bg-slate-100/70 transition-colors space-y-2.5 cursor-pointer">
          <div class="flex items-center justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              ${logoThumb
                ? `<div class="w-7 h-7 flex items-center justify-center shrink-0"><img src="${logoThumb}" alt="" class="w-full h-full object-contain"></div>`
                : `<div class="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 font-bold text-[10px] flex items-center justify-center shrink-0">${this._esc((c.code || 'C').slice(0, 3))}</div>`
              }
              <div class="min-w-0">
                <div class="text-sm font-semibold text-slate-900 truncate">${this._esc(c.short_name || c.name)}</div>
                <div class="text-[11px] text-slate-500 truncate">${this._esc(c.website || c.name)}</div>
              </div>
            </div>
            <svg class="w-4 h-4 text-slate-300 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
          </div>
          <div class="flex items-center justify-between gap-2 pt-0.5">
            <div class="inline-flex items-center gap-1.5 text-[11px] text-slate-600">
              <span class="w-2.5 h-2.5 rounded-full border border-black/10" style="background:${this._esc(qr.dotColor)};"></span>
              <span class="w-2.5 h-2.5 rounded-full border border-black/10" style="background:${this._esc(qr.cornerSquareColor)};"></span>
              <span>QR ${qr.dotType === 'dots' ? 'Chấm tròn' : 'Bo mềm'}</span>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" onclick="event.stopPropagation(); CompaniesUI.openDetail('${this._esc(c.id)}')" class="h-9 px-3 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs font-medium cursor-pointer">
                Sửa &amp; QR
              </button>
              ${all.length > 1 ? `
                <button type="button" onclick="event.stopPropagation(); CompaniesUI.deleteCompany('${this._esc(c.id)}')" class="h-9 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-medium cursor-pointer">
                  Xóa
                </button>
              ` : ''}
            </div>
          </div>
        </div>
      `;
    }).join('');

    panel.innerHTML = `
      <div class="-mx-4 sm:-mx-6 border-t border-slate-100 overflow-hidden">
        <div class="hidden lg:block overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-50/70 border-b border-slate-100 text-[11px] font-medium text-slate-500">
                <th class="py-2.5 pl-6 pr-3">Công ty / Đơn vị</th>
                <th class="py-2.5 px-3">Mã</th>
                <th class="py-2.5 px-3">Website / Email</th>
                <th class="py-2.5 px-3">Chuẩn QR Code</th>
                <th class="py-2.5 pl-3 pr-6 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">${desktopRows}</tbody>
          </table>
        </div>
        <div class="lg:hidden divide-y divide-slate-100">${mobileRows}</div>
      </div>
    `;
  },

  async _renderDetailView(panel) {
    const d = this.draft;
    const qr = d.qr_config;
    const allCount = CompaniesData.getAll().length;

    const headerActions = document.getElementById('page-header-actions');
    if (headerActions && window.BookingUI && BookingUI.activeTab === 'companies') {
      headerActions.innerHTML = '';
    }

    const dotTypes = window.QrStudioUI ? QrStudioUI.DOT_TYPES : [{ id: 'dots', label: 'Chấm tròn' }];
    const cornerStyles = window.QrStudioUI ? QrStudioUI.CORNER_STYLES : [{ id: 'squircle-square', label: 'Chuẩn Cty' }];
    const logoPresets = window.QrStudioUI ? QrStudioUI.LOGO_PRESETS : [];
    const displayTitle = d.isNew ? 'Thêm công ty mới' : (d.short_name || d.name);

    panel.innerHTML = `
      <div class="-mx-4 sm:-mx-6 border-t border-slate-100">
        <!-- Unified Detail Header (Matches #user-detail-view) -->
        <div class="px-4 sm:px-6 py-3 border-b border-slate-100 flex items-center justify-between gap-3">
          <div class="flex items-center gap-2.5 min-w-0">
            <button type="button" onclick="CompaniesUI.backToList()" class="w-9 h-9 sm:w-8 sm:h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer flex items-center justify-center shrink-0" title="Quay lại danh sách" aria-label="Quay lại danh sách">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
            </button>
            ${d.brand_logo ? `<img src="${d.brand_logo}" alt="" class="w-7 h-7 object-contain shrink-0">` : ''}
            <div class="min-w-0">
              <nav class="flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
                <span onclick="CompaniesUI.backToList()" class="hover:text-slate-900 cursor-pointer">Công ty</span>
                <span>/</span>
                <span class="text-slate-700 truncate">${this._esc(d.isNew ? 'Thêm mới' : (d.code || d.short_name || 'Chi tiết'))}</span>
              </nav>
              <h3 class="text-sm font-semibold font-display tracking-tight text-slate-900 truncate">${this._esc(displayTitle)}</h3>
            </div>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            ${(!d.isNew && allCount > 1) ? `
              <button type="button" onclick="CompaniesUI.deleteCompany('${this._esc(d.id)}')" class="h-9 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-medium cursor-pointer transition-colors">
                Xóa
              </button>
            ` : ''}
            <button type="submit" form="company-detail-form" class="h-9 px-3.5 sm:px-4 rounded-xl bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white text-xs font-medium shadow-2xs flex items-center gap-1.5 transition-colors cursor-pointer shrink-0">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
              <span>Lưu thay đổi</span>
            </button>
          </div>
        </div>

        <form id="company-detail-form" onsubmit="CompaniesUI.handleSave(event)" class="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-100 text-xs">
          <!-- Left: Enterprise Info + QR Setup -->
          <div class="lg:col-span-7 divide-y divide-slate-100">

            <!-- Section 1: Thông tin doanh nghiệp -->
            <div class="px-5 py-4 sm:p-6 space-y-3.5">
              <h3 class="text-xs font-semibold text-slate-900">1. Thông tin công ty</h3>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label class="block text-[11px] font-medium text-slate-600 mb-1">Tên đầy đủ (pháp nhân) *</label>
                  <input type="text" required value="${this._esc(d.name)}" oninput="CompaniesUI.updateInfo('name', this.value)" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs" placeholder="CÔNG TY CỔ PHẦN...">
                </div>
                <div>
                  <label class="block text-[11px] font-medium text-slate-600 mb-1">Tên hiển thị ngắn *</label>
                  <input type="text" required value="${this._esc(d.short_name)}" oninput="CompaniesUI.updateInfo('short_name', this.value)" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs" placeholder="VD: Phúc Sinh Corp">
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label class="block text-[11px] font-medium text-slate-600 mb-1">Mã công ty</label>
                  <input type="text" value="${this._esc(d.code)}" oninput="CompaniesUI.updateInfo('code', this.value)" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs font-mono uppercase" placeholder="PSC">
                </div>
                <div>
                  <label class="block text-[11px] font-medium text-slate-600 mb-1">Email</label>
                  <input type="email" value="${this._esc(d.email)}" oninput="CompaniesUI.updateInfo('email', this.value)" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs" placeholder="info@phucsinh.com">
                </div>
                <div>
                  <label class="block text-[11px] font-medium text-slate-600 mb-1">Website</label>
                  <input type="url" value="${this._esc(d.website)}" oninput="CompaniesUI.updateInfo('website', this.value)" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs font-mono" placeholder="https://kcoffee.vn">
                </div>
              </div>

              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Địa chỉ trụ sở</label>
                <input type="text" value="${this._esc(d.address)}" oninput="CompaniesUI.updateInfo('address', this.value)" class="w-full h-10 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs" placeholder="Số nhà, Đường, Phường/Xã, Quận/Huyện, Tỉnh/TP">
              </div>

              <div class="pt-1">
                <label class="block text-[11px] font-medium text-slate-600 mb-1.5">Logo công ty (SVG / PNG)</label>
                <div class="flex flex-wrap items-center gap-2">
                  <label class="h-9 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors">
                    <svg class="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
                    <span>${d.brand_logo ? 'Đổi logo công ty' : 'Tải logo công ty'}</span>
                    <input type="file" accept="image/svg+xml,.svg,image/png,image/jpeg,image/webp,image/*" onchange="CompaniesUI.handleCompanyLogoUpload(event)" class="hidden">
                  </label>
                  ${d.brand_logo ? `
                    <button type="button" onclick="CompaniesUI.clearCompanyLogo()" class="h-9 px-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-medium cursor-pointer transition-colors">Xóa logo</button>
                  ` : ''}
                </div>
              </div>
            </div>

            <!-- Section 2: Setup QR Code của công ty -->
            <div class="px-5 py-4 sm:p-6 space-y-4">
              <div>
                <h3 class="text-xs font-semibold text-slate-900">2. Setup QR Code chuẩn của công ty</h3>
                <p class="text-[11px] text-slate-500 mt-0.5">Thiết lập này sẽ tự động áp dụng khi nhân viên chọn công ty ở tab Tạo QR Code.</p>
              </div>

              <div class="space-y-2">
                <label class="block text-[11px] font-medium text-slate-600">Kiểu chấm dữ liệu</label>
                <div class="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                  ${dotTypes.map(dt => `
                    <button type="button" onclick="CompaniesUI.selectQrOption('dotType', '${dt.id}')"
                      class="min-h-[38px] px-2 py-1.5 rounded-xl border text-[11.5px] font-medium transition-colors cursor-pointer ${qr.dotType === dt.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-50/70 hover:bg-slate-100 text-slate-700 border-slate-200/80'}">
                      ${dt.label}
                    </button>
                  `).join('')}
                </div>
              </div>

              <div class="space-y-2">
                <label class="block text-[11px] font-medium text-slate-600">Kiểu 3 góc định vị</label>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  ${cornerStyles.map(cs => `
                    <button type="button" onclick="CompaniesUI.selectQrOption('cornerStyle', '${cs.id}')"
                      class="min-h-[38px] px-2.5 py-1.5 rounded-xl border text-[11.5px] font-medium transition-colors cursor-pointer ${qr.cornerStyle === cs.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-50/70 hover:bg-slate-100 text-slate-700 border-slate-200/80'}">
                      ${cs.label}
                    </button>
                  `).join('')}
                </div>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                ${this._renderColorFieldHtml('dotColor', 'Màu chấm', qr.dotColor)}
                ${this._renderColorFieldHtml('cornerSquareColor', 'Viền 3 góc', qr.cornerSquareColor)}
                ${this._renderColorFieldHtml('cornerDotColor', 'Tâm 3 góc', qr.cornerDotColor)}
                ${this._renderColorFieldHtml('badgeBgColor', 'Nền icon chuẩn', qr.badgeBgColor || qr.cornerSquareColor || '#43b02a', qr.logoPreset === 'company-logo' || qr.logoPreset === 'custom')}
              </div>

              <div class="space-y-2">
                <span class="block text-[11px] font-medium text-slate-600">Logo ở tâm mã QR</span>
                <div class="inline-flex p-1 rounded-xl bg-slate-100 gap-1">
                  ${(() => {
                    const stdThumb = window.QrStudioUI ? QrStudioUI._getGlobeBadgeDataUrl(qr.badgeBgColor || qr.cornerSquareColor || '#43b02a', 'url') : '';
                    const isStd = qr.logoPreset !== 'company-logo' && qr.logoPreset !== 'custom';
                    const isCompLogo = qr.logoPreset === 'company-logo' || qr.logoPreset === 'custom';
                    return `
                      <button type="button" onclick="CompaniesUI.selectQrLogo('globe-green')"
                        class="h-9 px-3 rounded-lg text-xs inline-flex items-center gap-2 transition-colors cursor-pointer ${isStd ? 'bg-white text-slate-900 font-semibold shadow-2xs' : 'text-slate-600 hover:text-slate-900 font-medium'}">
                        ${stdThumb ? `<img src="${stdThumb}" alt="" class="w-4 h-4 object-contain shrink-0">` : ''}
                        <span>Chuẩn (Globe / Wi-Fi)</span>
                      </button>
                      <button type="button" onclick="CompaniesUI.selectQrLogo('company-logo')"
                        class="h-9 px-3 rounded-lg text-xs inline-flex items-center gap-2 transition-colors cursor-pointer ${isCompLogo ? 'bg-white text-slate-900 font-semibold shadow-2xs' : 'text-slate-600 hover:text-slate-900 font-medium'}">
                        ${d.brand_logo ? `<img src="${d.brand_logo}" alt="" class="w-5 h-5 object-contain shrink-0">` : ''}
                        <span>Logo công ty</span>
                      </button>
                    `;
                  })()}
                </div>
                ${(qr.logoPreset === 'company-logo' && !d.brand_logo)
                  ? `<p class="text-[11px] text-amber-700">Công ty chưa có logo riêng — hãy tải logo ở mục <strong>1. Thông tin công ty</strong> phía trên.</p>`
                  : `<p class="text-[11px] text-slate-400">Logo công ty hiển thị trực tiếp không có nền màu bao quanh.</p>`
                }
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div class="flex items-center justify-between text-[11px] font-medium text-slate-600 mb-1">
                    <span>Kích thước logo</span>
                    <span id="comp-qr-size-val" class="font-mono">${Math.round((qr.logoSize || 0.28) * 100)}%</span>
                  </div>
                  <input type="range" min="0.24" max="0.34" step="0.02" value="${Math.min(0.34, Math.max(0.24, qr.logoSize || 0.28))}" oninput="CompaniesUI.updateQr('logoSize', Number(this.value))" class="w-full accent-slate-900 cursor-pointer">
                </div>
                <div>
                  <div class="flex items-center justify-between text-[11px] font-medium text-slate-600 mb-1">
                    <span>Khoảng trắng quanh logo</span>
                    <span id="comp-qr-margin-val" class="font-mono">${qr.logoMargin ?? 8}px</span>
                  </div>
                  <input type="range" min="0" max="16" step="1" value="${Math.min(16, Math.max(0, Number(qr.logoMargin ?? 8)))}" oninput="CompaniesUI.updateQr('logoMargin', Number(this.value))" class="w-full accent-slate-900 cursor-pointer">
                </div>
              </div>

              <div class="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button type="button" onclick="CompaniesUI.backToList()" class="h-10 sm:h-9 px-4 rounded-xl bg-slate-100/80 hover:bg-slate-200/70 text-slate-700 text-xs font-medium cursor-pointer transition-colors">Hủy</button>
                <button type="submit" class="h-10 sm:h-9 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer transition-colors shadow-2xs">Lưu thông tin công ty</button>
              </div>
            </div>
          </div>

          <!-- Right: Live QR Demo for this Company -->
          <div class="lg:col-span-5 bg-slate-50/60 px-5 py-5 sm:p-6 flex flex-col items-center justify-start gap-3">
            <div class="w-full max-w-[300px] flex items-center justify-between gap-2">
              <span class="text-xs font-semibold text-slate-800 truncate">Demo QR: ${this._esc(d.short_name || d.name || 'Công ty mới')}</span>
              <span class="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2 py-0.5 rounded-full shrink-0">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <span>Live</span>
              </span>
            </div>

            <div class="w-full max-w-[300px] aspect-square rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-center p-5">
              <div id="comp-qr-demo-canvas" class="w-full h-full flex items-center justify-center [&>svg]:w-full [&>svg]:h-full [&>svg]:max-w-full [&>svg]:max-h-full">
                <span class="text-xs text-slate-400">Đang khởi tạo demo…</span>
              </div>
            </div>

            <p class="text-[11px] text-slate-500 text-center max-w-[280px] leading-relaxed">
              Demo hiển thị theo đúng website <span class="font-mono text-slate-700">${this._esc(d.website || 'https://kcoffee.vn')}</span> và cấu hình QR bên trái.
            </p>
          </div>
        </form>
      </div>
    `;

    this._refreshDemoQr();
  },

  _refreshDemoQr() {
    if (!this.draft || !window.QrStudioUI) return;
    QrStudioUI._renderQrToContainer('comp-qr-demo-canvas', { ...this.draft.qr_config, brand_logo: this.draft.brand_logo }, this.draft.website || 'https://kcoffee.vn');
  },

  updateInfo(key, val) {
    if (!this.draft) return;
    this.draft[key] = val;
    if (key === 'website') this._refreshDemoQr();
  },

  _renderColorFieldHtml(field, label, value, disabled = false) {
    const hex = String(value || '#163362').toUpperCase();
    return `
      <div class="${disabled ? 'opacity-45 pointer-events-none' : ''}">
        <label class="block text-[11px] font-medium text-slate-600 mb-1.5">${label}</label>
        <div class="flex items-center gap-2.5 h-10 px-2 rounded-xl bg-white border border-slate-200/90 hover:border-slate-300 focus-within:border-slate-900 focus-within:ring-2 focus-within:ring-slate-900/5 transition-all shadow-2xs">
          <label for="comp-qr-picker-${field}" id="comp-qr-swatch-${field}"
            class="relative w-6 h-6 rounded-lg shrink-0 cursor-pointer ring-1 ring-inset ring-black/10 shadow-2xs transition-transform active:scale-95"
            style="background-color: ${this._esc(hex)};">
            <input id="comp-qr-picker-${field}" type="color" value="${this._esc(hex)}" oninput="CompaniesUI.updateQrColor('${field}', this.value, 'picker')" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer">
          </label>
          <input id="comp-qr-hex-${field}" type="text" maxlength="7" value="${this._esc(hex)}" oninput="CompaniesUI.updateQrColor('${field}', this.value, 'text')" placeholder="#163362" class="w-full min-w-0 font-mono text-[11.5px] font-medium text-slate-800 uppercase bg-transparent focus:outline-none">
        </div>
      </div>
    `;
  },

  selectQrOption(key, val) {
    if (!this.draft) return;
    this.draft.qr_config[key] = val;
    this.render();
  },

  updateQrColor(key, rawVal, source = 'picker') {
    if (!this.draft) return;
    let hex = String(rawVal || '').trim();
    if (!hex.startsWith('#')) hex = '#' + hex;
    if (/^#[0-9a-fA-F]{6}$/.test(hex)) {
      this.draft.qr_config[key] = hex.toLowerCase();
      const swatch = document.getElementById(`comp-qr-swatch-${key}`);
      if (swatch) swatch.style.backgroundColor = hex.toLowerCase();
      if (source === 'picker') {
        const txt = document.getElementById(`comp-qr-hex-${key}`);
        if (txt) txt.value = hex.toUpperCase();
      } else {
        const pkr = document.getElementById(`comp-qr-picker-${key}`);
        if (pkr) pkr.value = hex.toLowerCase();
      }
      this._refreshDemoQr();
    }
  },

  updateQr(key, val) {
    if (!this.draft) return;
    this.draft.qr_config[key] = val;
    if (key === 'logoSize') {
      const el = document.getElementById('comp-qr-size-val');
      if (el) el.textContent = `${Math.round(val * 100)}%`;
    } else if (key === 'logoMargin') {
      const el = document.getElementById('comp-qr-margin-val');
      if (el) el.textContent = `${val}px`;
    }
    this._refreshDemoQr();
  },

  selectQrLogo(id) {
    if (!this.draft) return;
    this.draft.qr_config.logoPreset = id;
    if (id !== 'custom') this.draft.qr_config.customLogoDataUrl = '';
    this.render();
  },

  clearCompanyLogo() {
    if (!this.draft) return;
    this.draft.brand_logo = '';
    this.render();
  },

  async handleCompanyLogoUpload(e) {
    const file = e?.target?.files?.[0];
    if (!file || !this.draft) return;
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
        if (!/viewBox\s*=/i.test(svgText)) {
          const wM = svgText.match(/\bwidth\s*=\s*["']?([\d.]+)/i);
          const hM = svgText.match(/\bheight\s*=\s*["']?([\d.]+)/i);
          if (wM && hM) {
            svgText = svgText.replace(/<svg/i, `<svg viewBox="0 0 ${wM[1]} ${hM[1]}"`);
          }
        }
        if (!/preserveAspectRatio\s*=/i.test(svgText)) {
          svgText = svgText.replace(/<svg/i, '<svg preserveAspectRatio="xMidYMid meet"');
        }
        this.draft.brand_logo = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgText);
        this.render();
      } catch (_) {
        if (window.Toast) Toast.show('Không thể đọc file SVG.', 'error');
      }
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      this.draft.brand_logo = String(reader.result || '');
      this.render();
    };
    reader.readAsDataURL(file);
  },

  handleSave(e) {
    e.preventDefault();
    if (!this.draft) return;
    const saved = CompaniesData.save({
      ...this.draft,
      id: this.draft.isNew ? '' : this.draft.id
    });
    if (window.Toast) Toast.show(`Đã lưu thông tin công ty "${saved.short_name || saved.name}"!`, 'success');
    this.viewMode = 'list';
    this.draft = null;
    this.render();
  },

  deleteCompany(id) {
    const list = CompaniesData.getAll();
    if (list.length <= 1) {
      if (window.Toast) Toast.show('Cần giữ lại ít nhất 1 công ty trong hệ thống.', 'warning');
      return;
    }
    const target = list.find(c => String(c.id) === String(id));
    if (!target) return;
    if (!window.confirm(`Xóa công ty "${target.short_name || target.name}"?`)) return;
    CompaniesData.delete(id);
    if (window.Toast) Toast.show('Đã xóa công ty', 'info');
    this.viewMode = 'list';
    this.draft = null;
    this.render();
  }
};

window.CompaniesUI = CompaniesUI;
