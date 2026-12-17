/**
 * Warehouse Label Management UI (K-Workspace Admin Panel)
 * Strictly adheres to Unified White Sheet + Zero Nested Cards + Dot/Text status.
 */
const LabelsUI = {
  searchQuery: '',
  editingId: null,
  _previewTimer: null,

  _esc(str) {
    return LabelsRenderer._esc(str);
  },

  async render() {
    const panel = document.getElementById('panel-warehouse-labels');
    if (!panel) return;
    await LabelsData.init();
    LabelsRenderer.ensureQrLib();

    const headerActions = document.getElementById('page-header-actions');
    if (headerActions && window.BookingUI && BookingUI.activeTab === 'warehouse-labels') {
      headerActions.innerHTML = `
        <div class="flex items-center gap-2 w-full sm:w-auto">
          <div class="relative flex-1 sm:flex-initial">
            <input id="labels-search-input" oninput="LabelsUI.setSearch(this.value)" type="text" placeholder="Tìm tên SP, SKU, EAN-13..."
              value="${this._esc(this.searchQuery)}"
              class="w-full sm:w-60 h-9 text-sm sm:text-xs bg-slate-100/80 border border-transparent hover:bg-slate-100 rounded-xl pl-8 pr-3 text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10">
            <svg class="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          </div>
          <button type="button" onclick="LabelsUI.openDefaultsModal()" class="h-9 px-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 text-slate-700 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer shrink-0 transition-colors" title="Cấu hình thông tin cố định dùng chung cho tất cả mẫu tem">
            <svg class="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            <span class="hidden sm:inline">Cấu hình chung</span>
          </button>
          <button type="button" onclick="LabelsUI.openModal(null)" class="h-9 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white text-xs font-medium shadow-2xs inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer shrink-0 transition-colors">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>
            <span>Tạo mẫu tem</span>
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
    const list = (LabelsData.templates || []).filter(t => {
      if (!q) return true;
      return `${t.product_name_vi} ${t.product_name_en} ${t.sku_code} ${t.ean13_code} ${t.declaration_number}`.toLowerCase().includes(q);
    });

    if (!list.length) {
      panel.innerHTML = `
        <div class="-mx-4 sm:-mx-6 border-t border-slate-100 py-12 px-6 text-center">
          <p class="text-xs font-semibold text-slate-700">Chưa có mẫu tem nào khớp tìm kiếm</p>
          <p class="text-[11px] text-slate-400 mt-1">Tạo mẫu tem 100×150mm để lấy link gửi cho bộ phận Kho tự nhập NSX/HSD và in.</p>
          <button type="button" onclick="LabelsUI.openModal(null)" class="mt-3.5 h-9 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors">
            + Tạo mẫu tem mới
          </button>
        </div>
      `;
      return;
    }

    const desktopRows = list.map(t => {
      const statusHtml = t.is_active
        ? `<span class="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>Đang mở link</span>`
        : `<span class="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500"><span class="w-1.5 h-1.5 rounded-full bg-slate-400"></span>Đã khóa link</span>`;
      return `
        <tr class="hover:bg-slate-50/70 transition-colors">
          <td class="py-3.5 pl-6 pr-3">
            <div class="text-xs font-semibold text-slate-900">${this._esc(t.product_name_vi)}</div>
            <div class="text-[11px] text-slate-500 mt-0.5">${this._esc(t.product_name_en || t.net_weight || '')}${t.sku_code ? ` · <span class="font-mono">${this._esc(t.sku_code)}</span>` : ''}</div>
          </td>
          <td class="py-3.5 px-3 text-xs font-mono text-slate-600">${this._esc(t.ean13_code || '—')}</td>
          <td class="py-3.5 px-3 text-xs text-slate-600">${this._esc(t.declaration_number || '—')}</td>
          <td class="py-3.5 px-3 text-xs font-mono text-slate-500">${t.page_width_mm || 100}×${t.page_height_mm || 150}mm</td>
          <td class="py-3.5 px-3">${statusHtml}</td>
          <td class="py-3.5 pl-3 pr-6 text-right">
            <div class="inline-flex items-center justify-end gap-1.5">
              <button type="button" onclick="LabelsUI.copyShareLink('${this._esc(t.id)}')" class="h-8 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap">
                Copy link kho
              </button>
              <button type="button" onclick="LabelsUI.openSharePreview('${this._esc(t.id)}')" class="w-8 h-8 rounded-xl bg-slate-100/80 hover:bg-slate-200/70 text-slate-600 hover:text-slate-900 inline-flex items-center justify-center transition-colors cursor-pointer" title="Mở thử trang in cho Kho" aria-label="Mở thử trang in cho Kho">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
              </button>
              <button type="button" onclick="LabelsUI.toggleActive('${this._esc(t.id)}')" class="w-8 h-8 rounded-xl bg-slate-100/80 hover:bg-slate-200/70 text-slate-600 hover:text-slate-900 inline-flex items-center justify-center transition-colors cursor-pointer" title="${t.is_active ? 'Tạm khóa link kho' : 'Mở lại link kho'}" aria-label="Bật tắt link kho">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="${t.is_active ? 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z' : 'M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z'}"/></svg>
              </button>
              <button type="button" onclick="LabelsUI.openModal('${this._esc(t.id)}')" class="w-8 h-8 rounded-xl bg-slate-100/80 hover:bg-slate-200/70 text-slate-600 hover:text-slate-900 inline-flex items-center justify-center transition-colors cursor-pointer" title="Chỉnh sửa mẫu tem" aria-label="Chỉnh sửa mẫu tem">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
              </button>
              <button type="button" onclick="LabelsUI.deleteTemplate('${this._esc(t.id)}')" class="w-8 h-8 rounded-xl bg-rose-50/80 hover:bg-rose-100/80 text-rose-600 inline-flex items-center justify-center transition-colors cursor-pointer" title="Xóa mẫu tem" aria-label="Xóa mẫu tem">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    const mobileRows = list.map(t => `
      <div onclick="LabelsUI.openModal('${this._esc(t.id)}')" class="px-5 py-3.5 hover:bg-slate-50/70 active:bg-slate-100/70 transition-colors cursor-pointer">
        <div class="flex items-start justify-between gap-3">
          <div class="min-w-0 flex-1">
            <div class="text-sm font-semibold text-slate-900 truncate">${this._esc(t.product_name_vi)}</div>
            <div class="text-[11px] text-slate-500 mt-0.5 truncate">${this._esc(t.ean13_code || 'Chưa có EAN-13')} · ${t.page_width_mm || 100}×${t.page_height_mm || 150}mm</div>
            <div class="flex items-center gap-3 mt-2">
              <span class="inline-flex items-center gap-1.5 text-[11px] font-medium ${t.is_active ? 'text-emerald-700' : 'text-slate-500'}">
                <span class="w-1.5 h-1.5 rounded-full ${t.is_active ? 'bg-emerald-500' : 'bg-slate-400'}"></span>
                ${t.is_active ? 'Đang mở link' : 'Đã khóa'}
              </span>
              <button type="button" onclick="event.stopPropagation(); LabelsUI.copyShareLink('${this._esc(t.id)}')" class="text-[11px] font-semibold text-slate-900 underline">
                Copy link kho
              </button>
              <button type="button" onclick="event.stopPropagation(); LabelsUI.openSharePreview('${this._esc(t.id)}')" class="text-[11px] font-medium text-slate-500 underline">
                Mở thử
              </button>
            </div>
          </div>
          <svg class="w-4 h-4 text-slate-300 shrink-0 mt-1" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
        </div>
      </div>
    `).join('');

    panel.innerHTML = `
      <div class="-mx-4 sm:-mx-6 border-t border-slate-100 overflow-hidden">
        <div class="px-5 sm:px-6 py-2.5 bg-amber-50/70 border-b border-amber-100 flex items-center justify-between gap-2 text-xs text-amber-900">
          <div class="flex items-center gap-2 min-w-0">
            <span class="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0"></span>
            <span class="truncate"><strong>Đang phát triển:</strong> Chức năng In tem kho đang thử nghiệm và lưu cấu hình mẫu cục bộ trên trình duyệt.</span>
          </div>
          <span class="px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-[10.5px] font-semibold shrink-0">Đang phát triển</span>
        </div>
        <div class="hidden lg:block overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-50/70 border-b border-slate-100 text-[11px] font-medium text-slate-500">
                <th class="py-2.5 pl-6 pr-3">Sản phẩm / Mẫu tem</th>
                <th class="py-2.5 px-3">Mã EAN-13</th>
                <th class="py-2.5 px-3">Số công bố</th>
                <th class="py-2.5 px-3">Khổ tem</th>
                <th class="py-2.5 px-3">Trạng thái link</th>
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

  setSearch(val) {
    this.searchQuery = val || '';
    this.render();
  },

  getShareUrl(tpl) {
    return new URL(`label-print.html?token=${encodeURIComponent(tpl.share_token || tpl.id)}`, window.location.href).href;
  },

  async copyShareLink(id) {
    const tpl = LabelsData.templates.find(t => String(t.id) === String(id));
    if (!tpl) return;
    const url = this.getShareUrl(tpl);
    try {
      await navigator.clipboard.writeText(url);
      if (window.Toast) Toast.show('Đã sao chép link in tem gửi Kho!', 'success', tpl.product_name_vi);
    } catch (_) {
      window.prompt('Sao chép link gửi Kho:', url);
    }
  },

  openSharePreview(id) {
    const tpl = LabelsData.templates.find(t => String(t.id) === String(id));
    if (!tpl) return;
    window.open(this.getShareUrl(tpl), '_blank', 'noopener');
  },

  async toggleActive(id) {
    const updated = await LabelsData.toggleActive(id);
    if (updated && window.Toast) {
      Toast.show(updated.is_active ? 'Đã mở link in tem cho Kho' : 'Đã khóa link in tem', 'info');
    }
    this.render();
  },

  async deleteTemplate(id) {
    const tpl = LabelsData.templates.find(t => String(t.id) === String(id));
    if (!tpl) return;
    if (!window.confirm(`Xóa mẫu tem "${tpl.product_name_vi}"? Link đã gửi kho sẽ ngừng hoạt động.`)) return;
    await LabelsData.deleteTemplate(id);
    if (window.Toast) Toast.show('Đã xóa mẫu tem', 'info');
    this.render();
  },

  _ensureModal() {
    let modal = document.getElementById('label-template-modal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'label-template-modal';
    modal.className = 'fixed inset-0 z-[100] hidden bg-slate-900/45 backdrop-blur-[2px] flex items-center justify-center p-2 sm:p-4';
    modal.innerHTML = `
      <div class="bg-white rounded-2xl border border-slate-200/80 shadow-2xl w-full max-w-5xl max-h-[92vh] flex flex-col overflow-hidden">
        <div class="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between gap-3 shrink-0">
          <div>
            <h2 id="lbl-modal-title" class="text-sm sm:text-base font-semibold font-display text-slate-900">Thiết kế mẫu tem kho</h2>
            <p class="text-[11px] text-slate-500">Thông tin cố định được khóa cứng; Kho chỉ nhập NSX/HSD &amp; Số công bố qua link riêng.</p>
          </div>
          <button type="button" onclick="LabelsUI.closeModal()" class="w-8 h-8 rounded-xl bg-slate-100/80 hover:bg-slate-200/70 text-slate-600 flex items-center justify-center cursor-pointer transition-colors" aria-label="Đóng">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <form id="lbl-template-form" onsubmit="LabelsUI.handleSave(event)" class="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
          <div class="lg:col-span-7 p-4 sm:p-5 space-y-3 text-xs">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Tên sản phẩm (Tiếng Việt) *</label>
                <input id="lbl-f-name-vi" required oninput="LabelsUI.updateLivePreview()" class="w-full h-9 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs" placeholder="K COFFEE HỘP NGHỆ THUẬT">
              </div>
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Tên tiếng Anh</label>
                <input id="lbl-f-name-en" oninput="LabelsUI.updateLivePreview()" class="w-full h-9 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs" placeholder="K COFFEE ART BOX">
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Mã SKU</label>
                <input id="lbl-f-sku" class="w-full h-9 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs font-mono" placeholder="KC-ART-BOX">
              </div>
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Khối lượng tịnh</label>
                <input id="lbl-f-weight" oninput="LabelsUI.updateLivePreview()" class="w-full h-9 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs" placeholder="KHỐI LƯỢNG TỊNH: 624 g">
              </div>
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Mã vạch EAN-13 *</label>
                <input id="lbl-f-ean" required maxlength="13" oninput="LabelsUI.updateLivePreview()" class="w-full h-9 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs font-mono" placeholder="8936109122218">
              </div>
            </div>

            <div>
              <label class="block text-[11px] font-medium text-slate-600 mb-1">Sản phẩm bên trong (mỗi dòng 1 mục)</label>
              <textarea id="lbl-f-ingredients" rows="4" oninput="LabelsUI.updateLivePreview()" class="w-full p-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs"></textarea>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Số công bố mặc định</label>
                <input id="lbl-f-decl" oninput="LabelsUI.updateLivePreview()" class="w-full h-9 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs" placeholder="043/PS/2023">
              </div>
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Hạn sử dụng (tháng)</label>
                <input id="lbl-f-months" type="number" min="1" max="120" oninput="LabelsUI.updateLivePreview()" class="w-full h-9 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs" value="24">
              </div>
            </div>

            <label class="inline-flex items-center gap-2 pt-0.5 cursor-pointer select-none">
              <input id="lbl-f-allow-decl" type="checkbox" checked class="rounded border-slate-300 text-slate-900">
              <span class="text-xs text-slate-700">Cho phép Kho sửa Số công bố trên link in</span>
            </label>

            <!-- Compact Shared Defaults Strip -->
            <div class="pt-2 border-t border-slate-100 space-y-2.5">
              <div class="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/75">
                <div class="min-w-0">
                  <div class="text-[11px] font-semibold text-slate-700">Thông tin cố định (Cấu hình chung)</div>
                  <div id="lbl-common-summary" class="text-[11px] text-slate-500 truncate">Phúc Sinh · 100×150mm · https://kcoffee.vn</div>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                  <button type="button" id="lbl-btn-toggle-override" onclick="LabelsUI.toggleCustomCommon()" class="h-7 px-2.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-[11px] font-medium text-slate-700 cursor-pointer transition-colors">
                    Tùy chỉnh riêng
                  </button>
                  <button type="button" onclick="LabelsUI.openDefaultsModal(true)" class="h-7 px-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-[11px] font-medium text-white cursor-pointer transition-colors">
                    Sửa cấu hình chung
                  </button>
                </div>
              </div>

              <!-- Optional Per-Template Override Fields (Hidden by default) -->
              <div id="lbl-custom-common-fields" class="hidden space-y-3 pt-1">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label class="block text-[11px] font-medium text-slate-600 mb-1">Đơn vị phân phối</label>
                    <input id="lbl-f-dist-name" oninput="LabelsUI.updateLivePreview()" class="w-full h-9 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs mb-1.5">
                    <input id="lbl-f-dist-addr" oninput="LabelsUI.updateLivePreview()" class="w-full h-9 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs" placeholder="Địa chỉ phân phối">
                  </div>
                  <div>
                    <label class="block text-[11px] font-medium text-slate-600 mb-1">Nơi sản xuất &amp; đóng gói</label>
                    <input id="lbl-f-mfg-name" oninput="LabelsUI.updateLivePreview()" class="w-full h-9 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs mb-1.5">
                    <input id="lbl-f-mfg-addr" oninput="LabelsUI.updateLivePreview()" class="w-full h-9 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs" placeholder="Địa chỉ sản xuất">
                  </div>
                </div>

                <div>
                  <label class="block text-[11px] font-medium text-slate-600 mb-1">Ghi chú bảo quản</label>
                  <textarea id="lbl-f-storage" rows="2" oninput="LabelsUI.updateLivePreview()" class="w-full p-2.5 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs"></textarea>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label class="block text-[11px] font-medium text-slate-600 mb-1">Link QR Code</label>
                    <input id="lbl-f-qr-url" oninput="LabelsUI.updateLivePreview()" class="w-full h-9 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs" placeholder="https://kcoffee.vn">
                  </div>
                  <div>
                    <label class="block text-[11px] font-medium text-slate-600 mb-1">Chữ dưới QR</label>
                    <input id="lbl-f-qr-cap" oninput="LabelsUI.updateLivePreview()" class="w-full h-9 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs" placeholder="KCOFFEE.VN / K COFFEE APP">
                  </div>
                </div>

                <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label class="block text-[11px] font-medium text-slate-600 mb-1">Trang rộng (mm)</label>
                    <input id="lbl-f-page-w" type="number" oninput="LabelsUI.updateLivePreview()" class="w-full h-9 px-3 rounded-xl bg-slate-100/80 text-sm sm:text-xs font-mono" value="100">
                  </div>
                  <div>
                    <label class="block text-[11px] font-medium text-slate-600 mb-1">Trang cao (mm)</label>
                    <input id="lbl-f-page-h" type="number" oninput="LabelsUI.updateLivePreview()" class="w-full h-9 px-3 rounded-xl bg-slate-100/80 text-sm sm:text-xs font-mono" value="150">
                  </div>
                  <div>
                    <label class="block text-[11px] font-medium text-slate-600 mb-1">Khung tem (mm)</label>
                    <input id="lbl-f-box-w" type="number" oninput="LabelsUI.updateLivePreview()" class="w-full h-9 px-3 rounded-xl bg-slate-100/80 text-sm sm:text-xs font-mono" value="60">
                  </div>
                  <div>
                    <label class="block text-[11px] font-medium text-slate-600 mb-1">Barcode cao (mm)</label>
                    <input id="lbl-f-bc-h" type="number" oninput="LabelsUI.updateLivePreview()" class="w-full h-9 px-3 rounded-xl bg-slate-100/80 text-sm sm:text-xs font-mono" value="35">
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="lg:col-span-5 bg-slate-100/80 p-4 flex flex-col items-center justify-start overflow-auto">
            <div class="text-[11px] font-medium text-slate-500 mb-2">Xem trước tỷ lệ chuẩn (100×150mm)</div>
            <div id="lbl-modal-preview" class="shadow-sm border border-slate-200 bg-white origin-top scale-[0.82] sm:scale-[0.88]"></div>
          </div>
        </form>

        <div class="px-5 py-3 border-t border-slate-100 flex items-center justify-end gap-2 shrink-0 bg-white">
          <button type="button" onclick="LabelsUI.closeModal()" class="h-9 px-3.5 rounded-xl bg-slate-100/80 hover:bg-slate-200/70 text-slate-700 text-xs font-medium cursor-pointer transition-colors">Hủy</button>
          <button type="submit" form="lbl-template-form" class="h-9 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium cursor-pointer transition-colors shadow-2xs">Lưu mẫu tem</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    return modal;
  },

  _useCustomCommon: false,
  _reopenTemplateAfterDefaults: false,

  _syncCommonSummary() {
    const defs = LabelsData.getDefaults();
    const sumEl = document.getElementById('lbl-common-summary');
    if (sumEl) {
      const distShort = (defs.distributor_name || '').replace(/^CÔNG TY CỔ PHẦN\s*/i, '').trim() || 'Mặc định';
      sumEl.textContent = `${distShort} · ${defs.page_width_mm}×${defs.page_height_mm}mm · ${defs.qr_url || 'QR'}`;
    }
  },

  toggleCustomCommon(forceState = null) {
    this._useCustomCommon = forceState !== null ? Boolean(forceState) : !this._useCustomCommon;
    const box = document.getElementById('lbl-custom-common-fields');
    const btn = document.getElementById('lbl-btn-toggle-override');
    if (box) box.classList.toggle('hidden', !this._useCustomCommon);
    if (btn) {
      btn.textContent = this._useCustomCommon ? 'Dùng mặc định chung' : 'Tùy chỉnh riêng';
      btn.classList.toggle('bg-amber-50', this._useCustomCommon);
      btn.classList.toggle('border-amber-200', this._useCustomCommon);
      btn.classList.toggle('text-amber-800', this._useCustomCommon);
    }
    if (!this._useCustomCommon) {
      this._fillCommonFieldsIntoForm(LabelsData.getDefaults());
    }
    this.updateLivePreview();
  },

  _fillCommonFieldsIntoForm(src) {
    const defs = LabelsData.getDefaults();
    const d = src || defs;
    document.getElementById('lbl-f-dist-name').value = d.distributor_name ?? defs.distributor_name;
    document.getElementById('lbl-f-dist-addr').value = d.distributor_address ?? defs.distributor_address;
    document.getElementById('lbl-f-mfg-name').value = d.manufacturer_name ?? defs.manufacturer_name;
    document.getElementById('lbl-f-mfg-addr').value = d.manufacturer_address ?? defs.manufacturer_address;
    document.getElementById('lbl-f-storage').value = d.storage_note ?? defs.storage_note;
    document.getElementById('lbl-f-qr-url').value = d.qr_url ?? defs.qr_url;
    document.getElementById('lbl-f-qr-cap').value = d.qr_caption ?? defs.qr_caption;
    document.getElementById('lbl-f-page-w').value = d.page_width_mm || defs.page_width_mm;
    document.getElementById('lbl-f-page-h').value = d.page_height_mm || defs.page_height_mm;
    document.getElementById('lbl-f-box-w').value = d.box_width_mm || defs.box_width_mm;
    document.getElementById('lbl-f-bc-h').value = d.barcode_height_mm || defs.barcode_height_mm;
  },

  _hasCustomCommonDiff(tpl) {
    if (!tpl) return false;
    const defs = LabelsData.getDefaults();
    return (
      String(tpl.distributor_name || '') !== String(defs.distributor_name || '') ||
      String(tpl.distributor_address || '') !== String(defs.distributor_address || '') ||
      String(tpl.manufacturer_name || '') !== String(defs.manufacturer_name || '') ||
      String(tpl.manufacturer_address || '') !== String(defs.manufacturer_address || '') ||
      String(tpl.storage_note || '') !== String(defs.storage_note || '') ||
      String(tpl.qr_url || '') !== String(defs.qr_url || '') ||
      String(tpl.qr_caption || '') !== String(defs.qr_caption || '') ||
      Number(tpl.page_width_mm || 100) !== Number(defs.page_width_mm || 100) ||
      Number(tpl.page_height_mm || 150) !== Number(defs.page_height_mm || 150) ||
      Number(tpl.box_width_mm || 60) !== Number(defs.box_width_mm || 60) ||
      Number(tpl.barcode_height_mm || 35) !== Number(defs.barcode_height_mm || 35)
    );
  },

  _ensureDefaultsModal() {
    let modal = document.getElementById('label-defaults-modal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'label-defaults-modal';
    modal.className = 'fixed inset-0 z-[110] hidden bg-slate-900/45 backdrop-blur-[2px] flex items-center justify-center p-2 sm:p-4';
    modal.innerHTML = `
      <div class="bg-white rounded-2xl border border-slate-200/80 shadow-2xl w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden">
        <div class="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between gap-3 shrink-0">
          <div>
            <h2 class="text-sm sm:text-base font-semibold font-display text-slate-900">Cấu hình chung mẫu tem</h2>
            <p class="text-[11px] text-slate-500">Thông tin cố định dùng chung: pháp nhân, bảo quản, QR Code và khổ tem chuẩn.</p>
          </div>
          <button type="button" onclick="LabelsUI.closeDefaultsModal()" class="w-8 h-8 rounded-xl bg-slate-100/80 hover:bg-slate-200/70 text-slate-600 flex items-center justify-center cursor-pointer transition-colors" aria-label="Đóng">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <form id="lbl-defaults-form" onsubmit="LabelsUI.handleSaveDefaults(event)" class="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5 text-xs">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] font-medium text-slate-600 mb-1">Đơn vị phân phối</label>
              <input id="lbl-def-dist-name" class="w-full h-9 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs mb-1.5" placeholder="CÔNG TY CỔ PHẦN...">
              <input id="lbl-def-dist-addr" class="w-full h-9 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs" placeholder="Địa chỉ phân phối">
            </div>
            <div>
              <label class="block text-[11px] font-medium text-slate-600 mb-1">Nơi sản xuất &amp; đóng gói</label>
              <input id="lbl-def-mfg-name" class="w-full h-9 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs mb-1.5" placeholder="CÔNG TY CỔ PHẦN...">
              <input id="lbl-def-mfg-addr" class="w-full h-9 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs" placeholder="Địa chỉ sản xuất">
            </div>
          </div>

          <div>
            <label class="block text-[11px] font-medium text-slate-600 mb-1">Ghi chú bảo quản</label>
            <textarea id="lbl-def-storage" rows="3" class="w-full p-2.5 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs"></textarea>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] font-medium text-slate-600 mb-1">Link QR Code mặc định</label>
              <input id="lbl-def-qr-url" class="w-full h-9 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs" placeholder="https://kcoffee.vn">
            </div>
            <div>
              <label class="block text-[11px] font-medium text-slate-600 mb-1">Chữ dưới QR</label>
              <input id="lbl-def-qr-cap" class="w-full h-9 px-3 rounded-xl bg-slate-100/80 focus:bg-white border border-transparent focus:border-slate-300 focus:outline-none text-sm sm:text-xs" placeholder="KCOFFEE.VN / K COFFEE APP">
            </div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            <div>
              <label class="block text-[11px] font-medium text-slate-600 mb-1">Trang rộng (mm)</label>
              <input id="lbl-def-page-w" type="number" class="w-full h-9 px-3 rounded-xl bg-slate-100/80 text-sm sm:text-xs font-mono" value="100">
            </div>
            <div>
              <label class="block text-[11px] font-medium text-slate-600 mb-1">Trang cao (mm)</label>
              <input id="lbl-def-page-h" type="number" class="w-full h-9 px-3 rounded-xl bg-slate-100/80 text-sm sm:text-xs font-mono" value="150">
            </div>
            <div>
              <label class="block text-[11px] font-medium text-slate-600 mb-1">Khung tem (mm)</label>
              <input id="lbl-def-box-w" type="number" class="w-full h-9 px-3 rounded-xl bg-slate-100/80 text-sm sm:text-xs font-mono" value="60">
            </div>
            <div>
              <label class="block text-[11px] font-medium text-slate-600 mb-1">Barcode cao (mm)</label>
              <input id="lbl-def-bc-h" type="number" class="w-full h-9 px-3 rounded-xl bg-slate-100/80 text-sm sm:text-xs font-mono" value="35">
            </div>
          </div>

          <label class="inline-flex items-center gap-2 pt-1 cursor-pointer select-none">
            <input id="lbl-def-apply-all" type="checkbox" checked class="rounded border-slate-300 text-slate-900">
            <span class="text-xs text-slate-700">Cập nhật luôn cho tất cả mẫu tem hiện có</span>
          </label>
        </form>

        <div class="px-5 py-3 border-t border-slate-100 flex items-center justify-end gap-2 shrink-0 bg-white">
          <button type="button" onclick="LabelsUI.closeDefaultsModal()" class="h-9 px-3.5 rounded-xl bg-slate-100/80 hover:bg-slate-200/70 text-slate-700 text-xs font-medium cursor-pointer transition-colors">Hủy</button>
          <button type="submit" form="lbl-defaults-form" class="h-9 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium cursor-pointer transition-colors shadow-2xs">Lưu cấu hình chung</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    return modal;
  },

  async openDefaultsModal(fromTemplateModal = false) {
    await LabelsData.init();
    this._reopenTemplateAfterDefaults = Boolean(fromTemplateModal);
    const modal = this._ensureDefaultsModal();
    const defs = LabelsData.getDefaults();
    document.getElementById('lbl-def-dist-name').value = defs.distributor_name || '';
    document.getElementById('lbl-def-dist-addr').value = defs.distributor_address || '';
    document.getElementById('lbl-def-mfg-name').value = defs.manufacturer_name || '';
    document.getElementById('lbl-def-mfg-addr').value = defs.manufacturer_address || '';
    document.getElementById('lbl-def-storage').value = defs.storage_note || '';
    document.getElementById('lbl-def-qr-url').value = defs.qr_url || '';
    document.getElementById('lbl-def-qr-cap').value = defs.qr_caption || '';
    document.getElementById('lbl-def-page-w').value = defs.page_width_mm || 100;
    document.getElementById('lbl-def-page-h').value = defs.page_height_mm || 150;
    document.getElementById('lbl-def-box-w').value = defs.box_width_mm || 60;
    document.getElementById('lbl-def-bc-h').value = defs.barcode_height_mm || 35;
    document.getElementById('lbl-def-apply-all').checked = true;
    modal.classList.remove('hidden');
  },

  closeDefaultsModal() {
    const modal = document.getElementById('label-defaults-modal');
    if (modal) modal.classList.add('hidden');
    this._reopenTemplateAfterDefaults = false;
  },

  async handleSaveDefaults(e) {
    e.preventDefault();
    const applyAll = document.getElementById('lbl-def-apply-all')?.checked !== false;
    const saved = await LabelsData.saveDefaults({
      distributor_name: document.getElementById('lbl-def-dist-name')?.value || '',
      distributor_address: document.getElementById('lbl-def-dist-addr')?.value || '',
      manufacturer_name: document.getElementById('lbl-def-mfg-name')?.value || '',
      manufacturer_address: document.getElementById('lbl-def-mfg-addr')?.value || '',
      storage_note: document.getElementById('lbl-def-storage')?.value || '',
      qr_url: document.getElementById('lbl-def-qr-url')?.value || '',
      qr_caption: document.getElementById('lbl-def-qr-cap')?.value || '',
      page_width_mm: Number(document.getElementById('lbl-def-page-w')?.value || 100),
      page_height_mm: Number(document.getElementById('lbl-def-page-h')?.value || 150),
      box_width_mm: Number(document.getElementById('lbl-def-box-w')?.value || 60),
      barcode_height_mm: Number(document.getElementById('lbl-def-bc-h')?.value || 35)
    }, applyAll);

    const shouldRefreshTemplateModal = this._reopenTemplateAfterDefaults;
    this.closeDefaultsModal();

    if (shouldRefreshTemplateModal && !this._useCustomCommon) {
      this._fillCommonFieldsIntoForm(saved);
      this._syncCommonSummary();
      this.updateLivePreview();
    } else if (shouldRefreshTemplateModal) {
      this._syncCommonSummary();
    }

    if (window.Toast) {
      Toast.show(applyAll ? 'Đã lưu cấu hình chung và cập nhật toàn bộ mẫu tem!' : 'Đã lưu cấu hình chung!', 'success');
    }
    this.render();
  },

  async openModal(id = null) {
    await LabelsData.init();
    await LabelsRenderer.ensureQrLib();
    const modal = this._ensureModal();
    this.editingId = id;
    const tpl = id ? LabelsData.templates.find(t => String(t.id) === String(id)) : null;

    document.getElementById('lbl-modal-title').textContent = tpl ? `Chỉnh sửa: ${tpl.product_name_vi}` : 'Tạo mẫu tem kho mới';
    document.getElementById('lbl-f-name-vi').value = tpl?.product_name_vi || '';
    document.getElementById('lbl-f-name-en').value = tpl?.product_name_en || '';
    document.getElementById('lbl-f-sku').value = tpl?.sku_code || '';
    document.getElementById('lbl-f-weight').value = tpl?.net_weight || '';
    document.getElementById('lbl-f-ean').value = tpl?.ean13_code || '';
    document.getElementById('lbl-f-ingredients').value = Array.isArray(tpl?.ingredients_items) ? tpl.ingredients_items.join('\n') : '';
    document.getElementById('lbl-f-decl').value = tpl?.declaration_number || '';
    document.getElementById('lbl-f-months').value = tpl?.shelf_life_months || 24;
    document.getElementById('lbl-f-allow-decl').checked = tpl ? tpl.allow_edit_declaration !== false : true;

    this._fillCommonFieldsIntoForm(tpl || LabelsData.getDefaults());
    this._syncCommonSummary();
    this.toggleCustomCommon(this._hasCustomCommonDiff(tpl));

    modal.classList.remove('hidden');
    this.updateLivePreview();
  },

  closeModal() {
    const modal = document.getElementById('label-template-modal');
    if (modal) modal.classList.add('hidden');
  },

  _collectFormPayload() {
    const todayIso = new Date().toISOString().slice(0, 10);
    const months = parseInt(document.getElementById('lbl-f-months')?.value || 24, 10);
    const defs = LabelsData.getDefaults();
    const useOverride = Boolean(this._useCustomCommon);
    return {
      id: this.editingId,
      product_name_vi: document.getElementById('lbl-f-name-vi')?.value || '',
      product_name_en: document.getElementById('lbl-f-name-en')?.value || '',
      sku_code: document.getElementById('lbl-f-sku')?.value || '',
      net_weight: document.getElementById('lbl-f-weight')?.value || '',
      ean13_code: document.getElementById('lbl-f-ean')?.value || '',
      ingredients_items: document.getElementById('lbl-f-ingredients')?.value || '',
      distributor_name: useOverride ? (document.getElementById('lbl-f-dist-name')?.value || '') : defs.distributor_name,
      distributor_address: useOverride ? (document.getElementById('lbl-f-dist-addr')?.value || '') : defs.distributor_address,
      manufacturer_name: useOverride ? (document.getElementById('lbl-f-mfg-name')?.value || '') : defs.manufacturer_name,
      manufacturer_address: useOverride ? (document.getElementById('lbl-f-mfg-addr')?.value || '') : defs.manufacturer_address,
      storage_note: useOverride ? (document.getElementById('lbl-f-storage')?.value || '') : defs.storage_note,
      declaration_number: document.getElementById('lbl-f-decl')?.value || '',
      allow_edit_declaration: document.getElementById('lbl-f-allow-decl')?.checked !== false,
      shelf_life_months: months,
      default_mfd: todayIso,
      default_exp: LabelsRenderer.computeExpFromMfd(todayIso, months),
      qr_url: useOverride ? (document.getElementById('lbl-f-qr-url')?.value || '') : defs.qr_url,
      qr_caption: useOverride ? (document.getElementById('lbl-f-qr-cap')?.value || '') : defs.qr_caption,
      page_width_mm: useOverride ? Number(document.getElementById('lbl-f-page-w')?.value || 100) : defs.page_width_mm,
      page_height_mm: useOverride ? Number(document.getElementById('lbl-f-page-h')?.value || 150) : defs.page_height_mm,
      box_width_mm: useOverride ? Number(document.getElementById('lbl-f-box-w')?.value || 60) : defs.box_width_mm,
      barcode_width_mm: useOverride ? Number(document.getElementById('lbl-f-box-w')?.value || 60) : defs.box_width_mm,
      barcode_height_mm: useOverride ? Number(document.getElementById('lbl-f-bc-h')?.value || 35) : defs.barcode_height_mm
    };
  },

  updateLivePreview() {
    const previewEl = document.getElementById('lbl-modal-preview');
    if (!previewEl) return;
    const payload = this._collectFormPayload();
    previewEl.innerHTML = LabelsRenderer.renderLabelSheetHtml(payload);
  },

  async handleSave(e) {
    e.preventDefault();
    const payload = this._collectFormPayload();
    await LabelsData.saveTemplate(payload);
    this.closeModal();
    if (window.Toast) Toast.show('Đã lưu mẫu tem kho!', 'success', payload.product_name_vi);
    this.render();
  }
};

window.LabelsUI = LabelsUI;
