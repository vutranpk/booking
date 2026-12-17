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

    // 95 modules + quiet zones (left 9, right 4 => total 108 units)
    const leftQuiet = 9;
    const totalW = 108;
    const svgH = 69;
    const barTop = 0;
    const shortBarH = 54;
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
      <svg viewBox="0 0 ${totalW} ${svgH}" width="100%" height="100%" style="width:100%;height:100%;display:block;" preserveAspectRatio="none" role="img" aria-label="EAN-13 ${code}">
        <rect x="0" y="0" width="${totalW}" height="${svgH}" fill="#ffffff"/>
        ${rects.join('')}
        <text x="4.8" y="63.5" font-family="'OCR-B', 'OCRB', 'Inter', 'Roboto', Arial, sans-serif" font-size="9.8" font-weight="400" fill="#0f172a" text-anchor="middle">${code[0]}</text>
        <text x="33" y="63.5" font-family="'OCR-B', 'OCRB', 'Inter', 'Roboto', Arial, sans-serif" font-size="9.8" font-weight="400" letter-spacing="0.85" fill="#0f172a" text-anchor="middle">${leftDigits}</text>
        <text x="79" y="63.5" font-family="'OCR-B', 'OCRB', 'Inter', 'Roboto', Arial, sans-serif" font-size="9.8" font-weight="400" letter-spacing="0.85" fill="#0f172a" text-anchor="middle">${rightDigits}</text>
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

    // Format caption: bold brand prefix before "/" and "K COFFEE" in right part (e.g. "KCOFFEE.VN / K COFFEE APP")
    const rawCaption = String(tpl.qr_caption || '').trim();
    const captionHtml = rawCaption.includes('/')
      ? (() => {
          const [leftPart, ...rest] = rawCaption.split('/');
          const rightEsc = this._esc(rest.join('/').trim()).replace(/\b(K\s+COFFEE)\b/gi, '<span style="font-weight:800;">$1</span>');
          return `<span style="font-weight:800;">${this._esc(leftPart.trim())}</span><span style="font-weight:500;"> / ${rightEsc}</span>`;
        })()
      : `<span style="font-weight:800;">${this._esc(rawCaption)}</span>`;

    // Strict 4-level print typography scale for 60mm label:
    // Title: 11pt | Sub-title EN: 8.5pt | Body & Data: 7pt | Meta & Address: 5.8pt
    return `
      <div class="k-label-page bg-white flex flex-col items-center justify-start select-none overflow-hidden box-border"
           style="width:${pageW}mm; height:${pageH}mm; padding:3.5mm 4mm; gap:1.2mm; font-family:'Barlow Condensed','Barlow','Inter',sans-serif; color:#0f172a;">
        <!-- UPPER INFO BOX (60mm width) -->
        <div class="bg-white box-border flex flex-col items-center justify-between"
             style="width:${boxW}mm; min-height:0; border:0.25mm solid #475569; border-radius:3.6mm; padding:2.9mm 1.5mm 2.6mm; gap:1mm;">
          <!-- Block 1: Product Title + Weight -->
          <div class="w-full text-center">
            <div style="font-family:'Barlow','Inter',sans-serif; font-size:10pt; font-weight:800; line-height:1;">
              ${this._esc(tpl.product_name_vi || 'TÊN SẢN PHẨM')}
            </div>
            ${tpl.product_name_en ? `
              <div style="font-family:'Barlow','Inter',sans-serif; font-size:9.5pt; font-weight:700; font-style:italic; margin-top:0.5mm; line-height:1;">
                ${this._esc(tpl.product_name_en)}
              </div>
            ` : ''}
            ${tpl.net_weight ? `
              <div style="font-family:'Barlow Condensed','Barlow',sans-serif; font-size:6pt; font-weight:700; font-style:italic; line-height:1; margin-top:0.5mm;">
                ${this._esc(tpl.net_weight)}
              </div>
            ` : ''}
          </div>

          <!-- Block 2: Ingredients -->
          ${ingredients.length ? `
            <div class="w-full text-left" style="padding:0 4mm;">
              <div style="font-size:7.5pt; font-weight:700; line-height:1.2;">
                ${this._esc(tpl.ingredients_title || 'Sản phẩm bên trong bao gồm')}
              </div>
              <div style="font-size:7.5pt; font-weight:500; line-height:1.3;">
                ${ingredients.map(line => `<div>${this._esc(line)}</div>`).join('')}
              </div>
            </div>
          ` : ''}

          <!-- Block 3: Distributor + Manufacturer + Storage Note -->
          <div class="w-full text-center">
            ${tpl.distributor_name ? `
              <div style="font-size:7pt; font-weight:500; line-height:1;">${this._esc(tpl.distributor_label || 'Phân Phối Bởi')}</div>
              <div style="font-size:7.2pt; font-weight:800; line-height:1.3; margin-top:0.2mm;">${this._esc(tpl.distributor_name)}</div>
              ${tpl.distributor_address ? `<div style="font-size:6.4pt; font-weight:500; line-height:1.2;">${this._esc(tpl.distributor_address)}</div>` : ''}
            ` : ''}

            ${tpl.manufacturer_name ? `
              <div style="font-size:7pt; font-weight:500; line-height:1.35;">${this._esc(tpl.manufacturer_label || 'Sản Xuất & Đóng Gói Tại')}</div>
              <div style="font-size:7.2pt; font-weight:800; line-height:1.2; margin-top:0.2mm;">${this._esc(tpl.manufacturer_name)}</div>
              ${tpl.manufacturer_address ? `<div style="font-size:6pt; font-weight:500; line-height:1; margin-top:0.2mm;">${this._esc(tpl.manufacturer_address)}</div>` : ''}
            ` : ''}

            ${storageLines.length ? `
              <div class="w-full text-center" style="margin-top:1mm;">
                ${storageLines.map((l, idx) => {
                  const isEdgeBold = idx === 0 || idx === storageLines.length - 1;
                  const lh = idx === 0 ? '1' : '1.2';
                  return `<div style="font-weight:${isEdgeBold ? '700' : '500'}; font-size:6.5pt; line-height:${lh};">${this._esc(l)}</div>`;
                }).join('')}
              </div>
            ` : ''}
          </div>

          <!-- Block 4: Dynamic Fields (tight colon alignment) -->
          <div class="w-full flex justify-center">
            <div style="font-size:6.2pt; line-height:1.3; width:32mm; margin-top:0.5mm;">
              <div style="display:flex; align-items:baseline; gap:1.2mm;">
                <span style="width:10mm; font-weight:700; flex-shrink:0;">SỐ CÔNG BỐ</span>
                <span style="font-weight:700;">:</span>
                <span style="font-weight:500; font-family:'Times New Roman','Lora',Georgia,serif; font-size:7pt;">${this._esc(declaration || '---')}</span>
              </div>
              <div style="display:flex; align-items:baseline; gap:1.2mm; margin-top:0.5mm;">
                <span style="width:10mm; font-weight:700; flex-shrink:0;">NSX / MFD</span>
                <span style="font-weight:700;">:</span>
                <span style="font-weight:500; font-family:'Times New Roman','Lora',Georgia,serif; font-size:7pt; font-variant-numeric:tabular-nums;">${this._esc(mfdDisplay)}</span>
              </div>
              <div style="display:flex; align-items:baseline; gap:1.2mm; margin-top:0.5mm;">
                <span style="width:10mm; font-weight:700; flex-shrink:0;">HSD / EXP</span>
                <span style="font-weight:700;">:</span>
                <span style="font-weight:500; font-family:'Times New Roman','Lora',Georgia,serif; font-size:7pt; font-variant-numeric:tabular-nums;">${this._esc(expDisplay)}</span>
              </div>
            </div>
          </div>

          <!-- Block 5: QR Code + Caption -->
          <div class="w-full flex flex-col items-center" style="margin-top:2mm;">
            <div style="width:16mm; height:16mm;">
              ${this.generateQrSvgSync(tpl.qr_url)}
            </div>
            ${rawCaption ? `
              <div style="font-family:'Barlow','Inter',sans-serif; font-size:7.2pt; letter-spacing:0.02em; margin-top:1.3mm;">
                ${captionHtml}
              </div>
            ` : ''}
          </div>
        </div>

        <!-- LOWER BARCODE BOX (60mm x 35mm) -->
        <div class="bg-white box-border flex items-center justify-center overflow-hidden"
             style="width:${bcW}mm; height:${bcH}mm; flex-shrink:0; border:0.25mm solid #475569; border-radius:3.6mm; padding:0 2mm 1.5mm;">
          ${this.generateEan13Svg(tpl.ean13_code)}
        </div>
      </div>
    `;
  }
};

window.LabelsRenderer = LabelsRenderer;
