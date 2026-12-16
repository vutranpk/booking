/**
 * Pure Vector Warehouse Label Renderer (100mm x 150mm standard)
 * Shared by K-Workspace Admin Preview and standalone Warehouse Print Page (label-print.html).
 * Generates crisp vector EAN-13 Barcode SVG + QR SVG without pixelation.
 */
const LabelsRenderer = {
  _qrLibPromise: null,

  _esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  },

  /** Compute EAN-13 check digit from 12 digits; returns full 13-digit string or null if invalid */
  normalizeEan13(rawCode) {
    const digits = String(rawCode || '').replace(/\D/g, '');
    if (digits.length < 12) return null;
    const base12 = digits.slice(0, 12);
    let sum = 0;
    for (let i = 0; i < 12; i++) {
      const n = parseInt(base12[i], 10);
      sum += (i % 2 === 0) ? n : n * 3;
    }
    const check = (10 - (sum % 10)) % 10;
    return `${base12}${check}`;
  },

  /** Pure JS EAN-13 Vector SVG generator (scannable by standard warehouse barcode scanners) */
  generateEan13Svg(rawCode) {
    const code = this.normalizeEan13(rawCode);
    if (!code) {
      return `
        <div class="w-full h-full flex items-center justify-center text-[10px] text-rose-600 font-mono text-center px-2">
          Mã EAN-13 cần 12–13 chữ số hợp lệ
        </div>
      `;
    }

    const L_CODES = [
      '0001101', '0011001', '0010011', '0111101', '0100011',
      '0110001', '0101111', '0111011', '0110111', '0001011'
    ];
    const G_CODES = [
      '0100111', '0110011', '0011011', '0100001', '0011101',
      '0111001', '0000101', '0010001', '0001001', '0010111'
    ];
    const R_CODES = [
      '1110010', '1100110', '1101100', '1000010', '1011100',
      '1001110', '1010000', '1000100', '1001000', '1110100'
    ];
    const PARITY_MAP = [
      'LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG',
      'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL'
    ];

    const firstDigit = parseInt(code[0], 10);
    const parity = PARITY_MAP[firstDigit];
    let bits = '101'; // Left guard
    for (let i = 1; i <= 6; i++) {
      const d = parseInt(code[i], 10);
      bits += parity[i - 1] === 'L' ? L_CODES[d] : G_CODES[d];
    }
    bits += '01010'; // Center guard
    for (let i = 7; i <= 12; i++) {
      const d = parseInt(code[i], 10);
      bits += R_CODES[d];
    }
    bits += '101'; // Right guard

    // 95 modules + quiet zones (left 11, right 7 => total 113 units)
    const leftQuiet = 11;
    const totalW = 113;
    const svgH = 74;
    const barTop = 3;
    const shortBarH = 57;
    const guardBarH = 64;

    const isGuardPos = (idx) =>
      (idx >= 0 && idx < 3) ||
      (idx >= 45 && idx < 50) ||
      (idx >= 92 && idx < 95);

    // Merge contiguous 1-bits of same height for ultra-clean SVG
    const rects = [];
    for (let i = 0; i < bits.length; i++) {
      if (bits[i] !== '1') continue;
      const h = isGuardPos(i) ? guardBarH : shortBarH;
      let run = 1;
      while (i + run < bits.length && bits[i + run] === '1' && isGuardPos(i + run) === isGuardPos(i)) {
        run++;
      }
      rects.push(`<rect x="${leftQuiet + i}" y="${barTop}" width="${run}" height="${h}" fill="#0f172a"/>`);
      i += run - 1;
    }

    const leftDigits = code.slice(1, 7);
    const rightDigits = code.slice(7, 13);

    return `
      <svg viewBox="0 0 ${totalW} ${svgH}" width="100%" height="100%" style="width:100%;height:100%;display:block;" preserveAspectRatio="xMidYMid meet" role="img" aria-label="EAN-13 ${code}">
        <rect x="0" y="0" width="${totalW}" height="${svgH}" fill="#ffffff"/>
        ${rects.join('')}
        <text x="5.5" y="70" font-family="'Roboto Condensed', 'Inter', Arial, sans-serif" font-size="9.5" font-weight="600" fill="#0f172a" text-anchor="middle">${code[0]}</text>
        <text x="35" y="70" font-family="'Roboto Condensed', 'Inter', Arial, sans-serif" font-size="9.5" font-weight="600" letter-spacing="1.1" fill="#0f172a" text-anchor="middle">${leftDigits}</text>
        <text x="81" y="70" font-family="'Roboto Condensed', 'Inter', Arial, sans-serif" font-size="9.5" font-weight="600" letter-spacing="1.1" fill="#0f172a" text-anchor="middle">${rightDigits}</text>
      </svg>
    `;
  },

  ensureQrLib() {
    if (window.qrcode) return Promise.resolve(window.qrcode);
    if (this._qrLibPromise) return this._qrLibPromise;
    this._qrLibPromise = new Promise((resolve) => {
      const s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js';
      s.async = true;
      s.onload = () => resolve(window.qrcode || null);
      s.onerror = () => resolve(null);
      document.head.appendChild(s);
    });
    return this._qrLibPromise;
  },

  generateQrSvgSync(text) {
    const val = String(text || '').trim();
    if (!val || val === 'https://kcoffee.vn' || val === 'images/qr-kcoffee.svg' || val.endsWith('/qr-kcoffee.svg')) {
      return `<img src="images/qr-kcoffee.svg" alt="QR Code K Coffee" class="w-full h-full object-contain block">`;
    }
    if (window.qrcode) {
      try {
        const qr = window.qrcode(0, 'M');
        qr.addData(val);
        qr.make();
        const count = qr.getModuleCount();
        const cells = [];
        for (let r = 0; r < count; r++) {
          for (let c = 0; c < count; c++) {
            if (qr.isDark(r, c)) {
              cells.push(`<rect x="${c + 1}" y="${r + 1}" width="1" height="1" rx="0.22" fill="#0f172a"/>`);
            }
          }
        }
        const size = count + 2;
        return `<svg viewBox="0 0 ${size} ${size}" class="w-full h-full block" aria-label="QR Code">${cells.join('')}</svg>`;
      } catch (_) {}
    }
    return `<img src="images/qr-kcoffee.svg" alt="QR Code K Coffee" class="w-full h-full object-contain block">`;
  },

  /** Format YYYY-MM-DD -> DD.MM.YYYY (matching the official label sample) */
  formatDotDate(isoOrDotStr) {
    const s = String(isoOrDotStr || '').trim();
    if (!s) return '';
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) {
      const [y, m, d] = s.split('-');
      return `${d}.${m}.${y}`;
    }
    return s;
  },

  /** Compute EXP date = MFD + shelfLifeMonths - 1 day (e.g. 10.12.2026 + 24m => 09.12.2028) */
  computeExpFromMfd(mfdIso, shelfLifeMonths = 24) {
    if (!mfdIso || !/^\d{4}-\d{2}-\d{2}$/.test(mfdIso)) return '';
    const months = Math.max(1, parseInt(shelfLifeMonths || 24, 10));
    const [y, m, d] = mfdIso.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    dt.setMonth(dt.getMonth() + months);
    dt.setDate(dt.getDate() - 1);
    const yy = dt.getFullYear();
    const mm = String(dt.getMonth() + 1).padStart(2, '0');
    const dd = String(dt.getDate()).padStart(2, '0');
    return `${yy}-${mm}-${dd}`;
  },

  /** Render exact 100mm x 150mm single-page label HTML (upper 60mm info box + lower 60x35mm barcode box) */
  renderLabelSheetHtml(tpl, dynamic = {}) {
    const pageW = Number(tpl?.page_width_mm || 100);
    const pageH = Number(tpl?.page_height_mm || 150);
    const boxW = Number(tpl?.box_width_mm || 60);
    const bcW = Number(tpl?.barcode_width_mm || 60);
    const bcH = Number(tpl?.barcode_height_mm || 35);

    const declaration = (dynamic.declaration_number !== undefined ? dynamic.declaration_number : tpl.declaration_number) || '';
    const mfdDisplay = this.formatDotDate(dynamic.mfd_value !== undefined ? dynamic.mfd_value : tpl.default_mfd) || 'DD.MM.YYYY';
    const expDisplay = this.formatDotDate(dynamic.exp_value !== undefined ? dynamic.exp_value : tpl.default_exp) || 'DD.MM.YYYY';

    const ingredients = Array.isArray(tpl.ingredients_items)
      ? tpl.ingredients_items
      : String(tpl.ingredients_items || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean);

    const storageLines = String(tpl.storage_note || '')
      .split(/\r?\n/)
      .map(s => s.trim())
      .filter(Boolean);

    return `
      <div class="k-label-page bg-white flex flex-col items-center justify-center select-none overflow-hidden box-border"
           style="width:${pageW}mm; height:${pageH}mm; padding:3.5mm 4mm; gap:2.2mm; font-family:'Barlow Condensed','Roboto Condensed','Inter',sans-serif; color:#0f172a;">
        <!-- UPPER INFO BOX (60mm width) -->
        <div class="bg-white box-border flex flex-col items-center justify-between"
             style="width:${boxW}mm; flex:1 1 0%; min-height:0; border:0.35mm solid #334155; border-radius:3.2mm; padding:2.1mm 2.6mm 1.8mm;">
          <div class="w-full text-center">
            <div style="font-size:10pt; font-weight:800; line-height:1.1; letter-spacing:0.01em;">
              ${this._esc(tpl.product_name_vi || 'TÊN SẢN PHẨM')}
            </div>
            ${tpl.product_name_en ? `
              <div style="font-size:8.2pt; font-weight:700; font-style:italic; line-height:1.12; margin-top:0.4mm;">
                ${this._esc(tpl.product_name_en)}
              </div>
            ` : ''}
            ${tpl.net_weight ? `
              <div style="font-size:6.5pt; font-weight:700; font-style:italic; line-height:1.16; margin-top:0.3mm;">
                ${this._esc(tpl.net_weight)}
              </div>
            ` : ''}
          </div>

          ${ingredients.length ? `
            <div class="w-full text-left" style="margin-top:0.9mm;">
              <div style="font-size:6.3pt; font-weight:700; line-height:1.18;">
                ${this._esc(tpl.ingredients_title || 'Sản phẩm bên trong bao gồm')}
              </div>
              <div style="font-size:5.9pt; font-weight:500; line-height:1.2; margin-top:0.25mm;">
                ${ingredients.map(line => `<div>${this._esc(line)}</div>`).join('')}
              </div>
            </div>
          ` : ''}

          <div class="w-full text-center" style="margin-top:0.9mm;">
            ${tpl.distributor_name ? `
              <div style="font-size:5.5pt; font-weight:500; line-height:1.14;">${this._esc(tpl.distributor_label || 'Phân Phối Bởi')}</div>
              <div style="font-size:6.3pt; font-weight:800; line-height:1.14;">${this._esc(tpl.distributor_name)}</div>
              ${tpl.distributor_address ? `<div style="font-size:5pt; font-weight:500; line-height:1.14;">${this._esc(tpl.distributor_address)}</div>` : ''}
            ` : ''}

            ${tpl.manufacturer_name ? `
              <div style="font-size:5.5pt; font-weight:500; line-height:1.14; margin-top:0.7mm;">${this._esc(tpl.manufacturer_label || 'Sản Xuất & Đóng Gói Tại')}</div>
              <div style="font-size:6.3pt; font-weight:800; line-height:1.14;">${this._esc(tpl.manufacturer_name)}</div>
              ${tpl.manufacturer_address ? `<div style="font-size:5pt; font-weight:500; line-height:1.14;">${this._esc(tpl.manufacturer_address)}</div>` : ''}
            ` : ''}
          </div>

          ${storageLines.length ? `
            <div class="w-full text-center" style="margin-top:0.8mm; font-size:5.4pt; font-weight:700; line-height:1.18;">
              ${storageLines.map(l => `<div>${this._esc(l)}</div>`).join('')}
            </div>
          ` : ''}

          <!-- DYNAMIC FIELDS: SỐ CÔNG BỐ, NSX / MFD, HSD / EXP -->
          <div class="w-full" style="margin-top:0.9mm; padding:0 1.8mm; font-size:6.5pt; line-height:1.28;">
            <div style="display:flex; align-items:baseline; gap:1.5mm;">
              <span style="width:17mm; font-weight:700; flex-shrink:0;">SỐ CÔNG BỐ</span>
              <span style="font-weight:700;">:</span>
              <span style="font-weight:600; font-family:'Inter',sans-serif; font-size:6.3pt;">${this._esc(declaration || '---')}</span>
            </div>
            <div style="display:flex; align-items:baseline; gap:1.5mm;">
              <span style="width:17mm; font-weight:700; flex-shrink:0;">NSX / MFD</span>
              <span style="font-weight:700;">:</span>
              <span style="font-weight:600; font-family:'Inter',sans-serif; font-size:6.3pt; font-variant-numeric:tabular-nums;">${this._esc(mfdDisplay)}</span>
            </div>
            <div style="display:flex; align-items:baseline; gap:1.5mm;">
              <span style="width:17mm; font-weight:700; flex-shrink:0;">HSD / EXP</span>
              <span style="font-weight:700;">:</span>
              <span style="font-weight:600; font-family:'Inter',sans-serif; font-size:6.3pt; font-variant-numeric:tabular-nums;">${this._esc(expDisplay)}</span>
            </div>
          </div>

          <!-- QR CODE + CAPTION -->
          <div class="w-full flex flex-col items-center" style="margin-top:0.9mm;">
            <div style="width:14.5mm; height:14.5mm;">
              ${this.generateQrSvgSync(tpl.qr_url)}
            </div>
            ${tpl.qr_caption ? `
              <div style="font-size:6.5pt; font-weight:800; letter-spacing:0.03em; margin-top:0.6mm;">
                ${this._esc(tpl.qr_caption)}
              </div>
            ` : ''}
          </div>
        </div>

        <!-- LOWER BARCODE BOX (60mm x 35mm) -->
        <div class="bg-white box-border flex items-center justify-center overflow-hidden"
             style="width:${bcW}mm; height:${bcH}mm; flex-shrink:0; border:0.35mm solid #334155; border-radius:3.2mm; padding:1.6mm 2.2mm;">
          ${this.generateEan13Svg(tpl.ean13_code)}
        </div>
      </div>
    `;
  }
};

window.LabelsRenderer = LabelsRenderer;
