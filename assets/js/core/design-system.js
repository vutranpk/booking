/**
 * 🎨 CENTRALIZED DESIGN SYSTEM ENGINE (WCAG 2.2 AA COMPLIANT)
 * ==============================================================
 * Quản lý Single Source of Truth cho toàn bộ ứng dụng.
 * Hỗ trợ lưu trữ localStorage để đồng bộ thời gian thực giữa
 * trang `design-system.html` (trực quan) và `index.html`.
 */

// Bảng màu mặc định chuẩn Orven SaaS Light Mode (Slate-900, Emerald-500 & Rose-600)
const DEFAULT_DESIGN_TOKENS = {
  themeName: 'Orven Modern SaaS (Slate-900 & High-Tech Emerald)',
  brand: {
    50: '#f8fafc',   // Slate-50: Nền thẻ nhạt tinh khiết
    100: '#f1f5f9',  // Slate-100: Viền nhẹ, badge background
    200: '#e2e8f0',  // Slate-200: Viền active, divider
    300: '#cbd5e1',  // Slate-300
    400: '#94a3b8',  // Slate-400
    500: '#64748b',  // Slate-500: Text phụ
    600: '#0f172a',  // Slate-900: Primary Action & Brand Identity
    700: '#020617',  // Slate-950: Hover nút chính
    800: '#000000',  // Pure Black: Active / Pressed
    900: '#000000',
    950: '#000000',
  },
  accent: {
    50: '#ecfdf5',   // Emerald-50: Nền thẻ xanh nhạt
    100: '#d1fae5',  // Emerald-100: Viền xanh nhạt
    200: '#a7f3d0',  // Emerald-200: Viền xanh active
    300: '#6ee7b7',
    400: '#34d399',
    500: '#10b981',  // Emerald-500: Orven Signature Accent Green
    600: '#059669',  // Emerald-600: High-contrast
    700: '#047857',  // Emerald-700: Text / Hover
    800: '#065f46',  // Emerald-800: Active
    900: '#064e3b',
    950: '#022c22',
  },
  status: {
    pending: {
      bg: '#fffbeb',     // amber-50
      border: '#fde68a', // amber-200
      text: '#b45309',   // amber-700
      dot: '#f59e0b',    // amber-500
      label: 'Chờ duyệt'
    },
    approved: {
      bg: '#ecfdf5',     // emerald-50
      border: '#a7f3d0', // emerald-200
      text: '#047857',   // emerald-700
      dot: '#10b981',    // emerald-500
      label: 'Đã duyệt'
    },
    in_progress: {
      bg: '#f0fdf4',     // green-50
      border: '#86efac', // green-300
      text: '#15803d',   // green-700
      dot: '#22c55e',    // green-500
      label: 'Đang thực hiện'
    },
    completed: {
      bg: '#f8fafc',     // slate-50
      border: '#e2e8f0', // slate-200
      text: '#334155',   // slate-700
      dot: '#64748b',    // slate-500
      label: 'Hoàn thành'
    },
    rejected: {
      bg: '#fff1f2',     // rose-50
      border: '#fecdd3', // rose-200
      text: '#be123c',   // rose-700
      dot: '#f43f5e',    // rose-500
      label: 'Từ chối'
    },
    cancelled: {
      bg: '#f8fafc',     // slate-50
      border: '#e2e8f0', // slate-200
      text: '#64748b',   // slate-500
      dot: '#94a3b8',    // slate-400
      label: 'Đã hủy'
    }
  },
  burgundy: {
    50: '#fff1f2',   // rose-50
    100: '#ffe4e6',  // rose-100
    200: '#fecdd3',  // rose-200
    300: '#fda4af',
    400: '#fb7185',
    500: '#f43f5e',
    600: '#e11d48',  // rose-600: Chuẩn nguy hiểm / Cảnh báo / Chủ nhật
    700: '#be123c',  // rose-700
    800: '#9f1239',  // rose-800
    900: '#881337',
    950: '#4c0519',
  },
  radii: {
    btn: '0.75rem',    // 12px (rounded-xl)
    card: '1rem',      // 16px (rounded-2xl)
    modal: '1rem',     // 16px (rounded-2xl)
    pill: '9999px',
    slot: '0.5rem',    // 8px
  },
  fonts: {
    sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
    condensed: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
  }
};

// PRESET THEMES CÓ SẴN (ĐÃ KIỂM TRA ĐỘ TƯƠNG PHẢN WCAG 2.2 AA)
const THEME_PRESETS = {
  'phucsinh-navy': {
    name: 'Phúc Sinh Corporate Navy (Mặc định - #213664)',
    brand: {
      50: '#f0f4fb', 100: '#dbe5f5', 200: '#bed0ee', 300: '#93b1df', 400: '#618dcb',
      500: '#396bb2', 600: '#213664', 700: '#192b52', 800: '#132140', 900: '#0d172e', 950: '#070c19'
    },
    accent: {
      50: '#f2f8ef', 100: '#e0f0da', 200: '#c4e3b9', 300: '#9ccf8c', 400: '#73b65e',
      500: '#569c43', 600: '#39772a', 700: '#2b5c1f', 800: '#1f4316', 900: '#142b0e', 950: '#0a1707'
    }
  },
  'phucsinh-green': {
    name: 'Phúc Sinh Botanical Green (#569c43 / #39772a Tương Phản)',
    brand: {
      50: '#f2f8ef', 100: '#e0f0da', 200: '#c4e3b9', 300: '#9ccf8c', 400: '#73b65e',
      500: '#569c43', 600: '#39772a', 700: '#2b5c1f', 800: '#1f4316', 900: '#142b0e', 950: '#0a1707'
    },
    accent: {
      50: '#f0f4fb', 100: '#dbe5f5', 200: '#bed0ee', 300: '#93b1df', 400: '#618dcb',
      500: '#396bb2', 600: '#213664', 700: '#192b52', 800: '#132140', 900: '#0d172e', 950: '#070c19'
    }
  },
  'indigo-tech': {
    name: 'Indigo Enterprise (Màu Công Nghệ Cũ)',
    brand: {
      50: '#eef2ff', 100: '#e0e7ff', 200: '#c7d2fe', 300: '#a5b4fc', 400: '#818cf8',
      500: '#6366f1', 600: '#4338ca', 700: '#3730a3', 800: '#312e81', 900: '#1e1b4b', 950: '#0f0e26'
    }
  },
  'ocean-blue': {
    name: 'Ocean Tech (Xanh Biển Hiện Đại)',
    brand: {
      50: '#f0f9ff', 100: '#e0f2fe', 200: '#bae6fd', 300: '#7dd3fc', 400: '#38bdf8',
      500: '#0ea5e9', 600: '#0369a1', 700: '#075985', 800: '#0c4a6e', 900: '#082f49', 950: '#041826'
    }
  },
  'warm-amber': {
    name: 'Roasted Coffee Amber (Màu Cà Phê Nồng Ấm)',
    brand: {
      50: '#fffbeb', 100: '#fef3c7', 200: '#fde68a', 300: '#fcd34d', 400: '#fbbf24',
      500: '#f59e0b', 600: '#b45309', 700: '#92400e', 800: '#78350f', 900: '#451a03', 950: '#260e02'
    }
  }
};

const DesignSystem = {
  tokens: null,

  init() {
    // 1. Kiểm tra localStorage để lấy token tùy chỉnh nếu có
    const saved = localStorage.getItem('k_workspace_design_tokens');
    if (saved) {
      try {
        this.tokens = JSON.parse(saved);
        // Tự động nâng cấp sang hệ thống màu Executive Luxury mới (#16284f & #2c6e20)
        if (!this.tokens.brand || this.tokens.brand[600] !== '#16284f' || (this.tokens.themeName && !this.tokens.themeName.includes('Executive Luxury'))) {
          this.tokens = JSON.parse(JSON.stringify(DEFAULT_DESIGN_TOKENS));
          localStorage.setItem('k_workspace_design_tokens', JSON.stringify(this.tokens));
        }
        if (!this.tokens.fonts || !this.tokens.fonts.condensed) {
          this.tokens.fonts = JSON.parse(JSON.stringify(DEFAULT_DESIGN_TOKENS.fonts));
        }
        if (!this.tokens.accent) {
          this.tokens.accent = JSON.parse(JSON.stringify(DEFAULT_DESIGN_TOKENS.accent));
        }
        if (!this.tokens.burgundy || !this.tokens.status.rejected || this.tokens.status.rejected.dot === '#e11d48') {
          this.tokens.burgundy = JSON.parse(JSON.stringify(DEFAULT_DESIGN_TOKENS.burgundy));
          this.tokens.status.rejected = JSON.parse(JSON.stringify(DEFAULT_DESIGN_TOKENS.status.rejected));
          localStorage.setItem('k_workspace_design_tokens', JSON.stringify(this.tokens));
        }
      } catch (e) {
        this.tokens = JSON.parse(JSON.stringify(DEFAULT_DESIGN_TOKENS));
      }
    } else {
      this.tokens = JSON.parse(JSON.stringify(DEFAULT_DESIGN_TOKENS));
    }

    this.applyToDOM();
    this.configureTailwind();
  },

  applyToDOM() {
    const root = document.documentElement;

    // 1. Inject Brand CSS Variables (#213664)
    Object.keys(this.tokens.brand).forEach(key => {
      root.style.setProperty(`--color-brand-${key}`, this.tokens.brand[key]);
    });

    // 2. Inject Accent CSS Variables (#569c43)
    const accentTokens = this.tokens.accent || DEFAULT_DESIGN_TOKENS.accent;
    Object.keys(accentTokens).forEach(key => {
      root.style.setProperty(`--color-accent-${key}`, accentTokens[key]);
    });

    // 3. Inject Status CSS Variables
    Object.keys(this.tokens.status).forEach(st => {
      const s = this.tokens.status[st];
      root.style.setProperty(`--status-${st}-bg`, s.bg);
      root.style.setProperty(`--status-${st}-border`, s.border);
      root.style.setProperty(`--status-${st}-text`, s.text);
      root.style.setProperty(`--status-${st}-dot`, s.dot);
    });

    // 3.5 Inject Burgundy CSS Variables (#800020 - Đỏ Đô)
    const burgundyTokens = this.tokens.burgundy || DEFAULT_DESIGN_TOKENS.burgundy;
    Object.keys(burgundyTokens).forEach(key => {
      root.style.setProperty(`--color-burgundy-${key}`, burgundyTokens[key]);
    });

    // 4. Inject Radii CSS Variables
    Object.keys(this.tokens.radii).forEach(r => {
      root.style.setProperty(`--radius-${r}`, this.tokens.radii[r]);
    });

    // 5. INJECT BULLETPROOF DIRECT CSS RULES
    let styleTag = document.getElementById('k-design-system-core-style');
    if (!styleTag) {
      styleTag = document.createElement('style');
      styleTag.id = 'k-design-system-core-style';
      document.head.appendChild(styleTag);
    }

    styleTag.innerHTML = `
      /* =================================================== */
      /* K-WORKSPACE CORE DESIGN SYSTEM - BULLETPROOF STYLES */
      /* =================================================== */
      :root {
        --color-brand-50: ${this.tokens.brand[50]};
        --color-brand-100: ${this.tokens.brand[100]};
        --color-brand-200: ${this.tokens.brand[200]};
        --color-brand-300: ${this.tokens.brand[300]};
        --color-brand-400: ${this.tokens.brand[400]};
        --color-brand-500: ${this.tokens.brand[500]};
        --color-brand-600: ${this.tokens.brand[600]};
        --color-brand-700: ${this.tokens.brand[700]};
        --color-brand-800: ${this.tokens.brand[800]};
        --color-brand-900: ${this.tokens.brand[900]};
        --color-brand-950: ${this.tokens.brand[950]};

        --color-accent-50: ${accentTokens[50]};
        --color-accent-100: ${accentTokens[100]};
        --color-accent-200: ${accentTokens[200]};
        --color-accent-300: ${accentTokens[300]};
        --color-accent-400: ${accentTokens[400]};
        --color-accent-500: ${accentTokens[500]};
        --color-accent-600: ${accentTokens[600]};
        --color-accent-700: ${accentTokens[700]};
        --color-accent-800: ${accentTokens[800]};
        --color-accent-900: ${accentTokens[900]};

        --color-burgundy-50: ${burgundyTokens[50]};
        --color-burgundy-100: ${burgundyTokens[100]};
        --color-burgundy-200: ${burgundyTokens[200]};
        --color-burgundy-800: ${burgundyTokens[800]};
        --color-burgundy-900: ${burgundyTokens[900]};

        --radius-btn: ${this.tokens.radii.btn};
        --radius-card: ${this.tokens.radii.card};
        --radius-modal: ${this.tokens.radii.modal};
        --radius-slot: ${this.tokens.radii.slot};
      }

      /* Bulletproof Corporate Navy Gradient */
      .bg-phucsinh-navy-gradient {
        background-color: ${this.tokens.brand[600]} !important;
        background: linear-gradient(135deg, #071328 0%, #0e2145 52%, ${this.tokens.brand[600]} 100%) !important;
        box-shadow: 0 4px 20px rgba(7, 19, 40, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.08) !important;
      }

      /* Solid Brand Backgrounds (#213664) */
      .bg-brand-50  { background-color: var(--color-brand-50) !important; }
      .bg-brand-100 { background-color: var(--color-brand-100) !important; }
      .bg-brand-200 { background-color: var(--color-brand-200) !important; }
      .bg-brand-300 { background-color: var(--color-brand-300) !important; }
      .bg-brand-400 { background-color: var(--color-brand-400) !important; }
      .bg-brand-500 { background-color: var(--color-brand-500) !important; }
      .bg-brand-600 { background-color: var(--color-brand-600) !important; }
      .bg-brand-700 { background-color: var(--color-brand-700) !important; }
      .bg-brand-800 { background-color: var(--color-brand-800) !important; }
      .bg-brand-900 { background-color: var(--color-brand-900) !important; }

      /* Solid Accent Backgrounds (#569c43) */
      .bg-accent-50  { background-color: var(--color-accent-50) !important; }
      .bg-accent-100 { background-color: var(--color-accent-100) !important; }
      .bg-accent-200 { background-color: var(--color-accent-200) !important; }
      .bg-accent-500 { background-color: var(--color-accent-500) !important; }
      .bg-accent-600 { background-color: var(--color-accent-600) !important; }
      .bg-accent-700 { background-color: var(--color-accent-700) !important; }

      /* Burgundy Backgrounds (#800020 - Đỏ Đô) */
      .bg-burgundy-50  { background-color: var(--color-burgundy-50, #fdf2f4) !important; }
      .bg-burgundy-100 { background-color: var(--color-burgundy-100, #fbe6e9) !important; }
      .bg-burgundy-200 { background-color: var(--color-burgundy-200, #f6d0d6) !important; }
      .bg-burgundy-800 { background-color: var(--color-burgundy-800, #800020) !important; }
      .bg-burgundy-900 { background-color: var(--color-burgundy-900, #68001a) !important; }

      /* Brand Typography (WCAG AA Compliant) */
      .text-brand-50  { color: var(--color-brand-50) !important; }
      .text-brand-100 { color: var(--color-brand-100) !important; }
      .text-brand-500 { color: var(--color-brand-500) !important; }
      .text-brand-600 { color: var(--color-brand-600) !important; }
      .text-brand-700 { color: var(--color-brand-700) !important; }
      .text-brand-800 { color: var(--color-brand-800) !important; }
      .text-brand-900 { color: var(--color-brand-900) !important; }

      /* Accent Typography (WCAG AA Compliant) */
      .text-accent-500 { color: var(--color-accent-500) !important; }
      .text-accent-600 { color: var(--color-accent-600) !important; }
      .text-accent-700 { color: var(--color-accent-700) !important; }

      /* Burgundy Typography (#800020 - Đỏ Đô) */
      .text-burgundy-700 { color: var(--color-burgundy-700, #942239) !important; }
      .text-burgundy-800 { color: var(--color-burgundy-800, #800020) !important; }
      .text-burgundy-900 { color: var(--color-burgundy-900, #68001a) !important; }

      /* Brand Borders */
      .border-brand-100 { border-color: var(--color-brand-100) !important; }
      .border-brand-200 { border-color: var(--color-brand-200) !important; }
      .border-brand-300 { border-color: var(--color-brand-300) !important; }
      .border-brand-500 { border-color: var(--color-brand-500) !important; }
      .border-brand-600 { border-color: var(--color-brand-600) !important; }
      .border-brand-700 { border-color: var(--color-brand-700) !important; }

      /* Accent Borders */
      .border-accent-100 { border-color: var(--color-accent-100) !important; }
      .border-accent-200 { border-color: var(--color-accent-200) !important; }
      .border-accent-600 { border-color: var(--color-accent-600) !important; }

      /* Burgundy Borders */
      .border-burgundy-100 { border-color: var(--color-burgundy-100, #fbe6e9) !important; }
      .border-burgundy-200 { border-color: var(--color-burgundy-200, #f6d0d6) !important; }
      .border-burgundy-800 { border-color: var(--color-burgundy-800, #800020) !important; }

      /* Standard Interactive Hover States */
      .hover\\:bg-brand-50:hover  { background-color: var(--color-brand-50) !important; }
      .hover\\:bg-brand-100:hover { background-color: var(--color-brand-100) !important; }
      .hover\\:bg-brand-600:hover { background-color: var(--color-brand-600) !important; }
      .hover\\:bg-brand-700:hover { background-color: var(--color-brand-700) !important; }
      .hover\\:bg-brand-800:hover { background-color: var(--color-brand-800) !important; }
      .hover\\:bg-burgundy-50:hover { background-color: var(--color-burgundy-50, #fdf2f4) !important; }
      .hover\\:bg-burgundy-900:hover { background-color: var(--color-burgundy-900, #68001a) !important; }
      .hover\\:text-brand-600:hover { color: var(--color-brand-600) !important; }
      .hover\\:text-brand-700:hover { color: var(--color-brand-700) !important; }
      .hover\\:text-burgundy-800:hover { color: var(--color-burgundy-800, #800020) !important; }
      .hover\\:border-brand-500:hover { border-color: var(--color-brand-500) !important; }

      /* Group Hover */
      .group:hover .group-hover\\:bg-brand-50 { background-color: var(--color-brand-50) !important; }
      .group:hover .group-hover\\:bg-brand-100 { background-color: var(--color-brand-100) !important; }
      .group:hover .group-hover\\:bg-brand-700 { background-color: var(--color-brand-700) !important; }
      .group:hover .group-hover\\:text-brand-600 { color: var(--color-brand-600) !important; }
      .group:hover .group-hover\\:text-brand-700 { color: var(--color-brand-700) !important; }

      /* Standard Border Radius */
      .rounded-btn   { border-radius: var(--radius-btn) !important; }
      .rounded-card  { border-radius: var(--radius-card) !important; }
      .rounded-modal { border-radius: var(--radius-modal) !important; }
      .rounded-slot  { border-radius: var(--radius-slot) !important; }

      /* ⚡ TOP PROGRESS BAR & SKELETON SHIMMER (PROPOSAL 2 - STRIPE / GITHUB / LINEAR STYLE) */
      @keyframes k-progress-indeterminate {
        0% { transform: translateX(-100%); }
        50% { transform: translateX(10%); }
        100% { transform: translateX(105%); }
      }

      @keyframes k-skeleton-shimmer {
        0% { background-position: -200% 0; }
        100% { background-position: 200% 0; }
      }

      .k-progress-bar-active {
        animation: k-progress-indeterminate 1.4s cubic-bezier(0.4, 0, 0.2, 1) infinite !important;
      }

      .k-skeleton-shimmer {
        background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%) !important;
        background-size: 200% 100% !important;
        animation: k-skeleton-shimmer 1.5s infinite ease-in-out !important;
      }

      /* 🔤 ORVEN GEOMETRIC TYPOGRAPHY SYSTEM (INTER + PLUS JAKARTA SANS) */
      .font-sans {
        font-family: 'Inter', system-ui, -apple-system, sans-serif !important;
        font-feature-settings: 'cv02', 'cv03', 'cv04', 'cv11';
      }
      .font-condensed,
      .font-display {
        font-family: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif !important;
        font-variant-numeric: tabular-nums;
      }

      /* 🌿 SYSTEM MODERN INPUT FOCUS */
      input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):focus,
      input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):focus-visible,
      select:focus,
      select:focus-visible,
      textarea:focus,
      textarea:focus-visible {
        border-color: #94a3b8 !important;
        outline: none !important;
        box-shadow: 0 0 0 3px rgba(15, 23, 42, 0.08) !important;
        background-color: #ffffff !important;
      }
      input[type="checkbox"]:focus-visible,
      input[type="radio"]:focus-visible {
        outline: 2px solid #0f172a !important;
        outline-offset: 2px !important;
      }

      /* 🔒 STANDARDIZED COMPONENT TOKENS (SLATE-900 ORVEN PALETTE) */
      .k-brand-badge {
        background-color: #0f172a !important;
        color: #ffffff !important;
        font-weight: 700;
        box-shadow: 0 1px 2px 0 rgba(15, 23, 42, 0.05);
      }
      .k-btn-primary {
        background-color: #0f172a !important;
        color: #ffffff !important;
        font-weight: 600;
        box-shadow: 0 1px 2px 0 rgba(15, 23, 42, 0.06) !important;
        transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);
      }
      .k-btn-primary:hover {
        background-color: #1e293b !important;
        box-shadow: 0 4px 12px -2px rgba(15, 23, 42, 0.12) !important;
      }
      .k-btn-primary:active {
        background-color: #020617 !important;
      }

      /* Bulletproof Text Selection (Slate-900) */
      ::selection {
        background-color: #0f172a !important;
        color: #ffffff !important;
      }
      ::-moz-selection {
        background-color: #0f172a !important;
        color: #ffffff !important;
      }
    `;
  },

  configureTailwind() {
    window.tailwind = window.tailwind || {};
    window.tailwind.config = {
      theme: {
        extend: {
          colors: {
            brand: this.tokens.brand,
            accent: this.tokens.accent || DEFAULT_DESIGN_TOKENS.accent,
            burgundy: this.tokens.burgundy || DEFAULT_DESIGN_TOKENS.burgundy,
            status: this.tokens.status,
          },
          borderRadius: {
            btn: this.tokens.radii.btn,
            card: this.tokens.radii.card,
            modal: this.tokens.radii.modal,
            slot: this.tokens.radii.slot,
          },
          fontFamily: {
            sans: this.tokens.fonts.sans,
            condensed: this.tokens.fonts.condensed,
            display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
          },
          backdropBlur: {
            xs: '2px',
          },
          boxShadow: {
            '2xs': '0 1px 2px 0 rgba(15, 23, 42, 0.03)',
            xs: '0 1px 3px 0 rgba(15, 23, 42, 0.04), 0 1px 2px -1px rgba(15, 23, 42, 0.03)',
            card: '0 1px 3px 0 rgba(15, 23, 42, 0.04), 0 4px 12px -2px rgba(15, 23, 42, 0.03)',
            hover: '0 8px 20px -4px rgba(15, 23, 42, 0.08), 0 2px 6px -2px rgba(15, 23, 42, 0.04)',
          }
        }
      }
    };
  },

  // Lưu tokens mới và đồng bộ tức thì
  saveTokens(newTokens) {
    this.tokens = newTokens;
    localStorage.setItem('k_workspace_design_tokens', JSON.stringify(newTokens));
    this.applyToDOM();
    this.configureTailwind();
  },

  // Reset về mặc định
  resetTokens() {
    localStorage.removeItem('k_workspace_design_tokens');
    this.tokens = JSON.parse(JSON.stringify(DEFAULT_DESIGN_TOKENS));
    this.applyToDOM();
    this.configureTailwind();
  },

  // Áp dụng Preset Theme
  applyPreset(presetKey) {
    if (THEME_PRESETS[presetKey]) {
      this.tokens.themeName = THEME_PRESETS[presetKey].name;
      this.tokens.brand = THEME_PRESETS[presetKey].brand;
      if (THEME_PRESETS[presetKey].accent) {
        this.tokens.accent = THEME_PRESETS[presetKey].accent;
      }
      this.saveTokens(this.tokens);
    }
  },

  // Tính toán độ tương phản WCAG Contrast Ratio (L1 + 0.05) / (L2 + 0.05)
  calculateContrast(hex1, hex2) {
    const getLuminance = (hex) => {
      const rgb = parseInt(hex.replace('#', ''), 16);
      const r = (rgb >> 16) & 0xff;
      const g = (rgb >> 8) & 0xff;
      const b = (rgb >> 0) & 0xff;

      const a = [r, g, b].map(v => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      });
      return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
    };

    const l1 = getLuminance(hex1);
    const l2 = getLuminance(hex2);
    const brightest = Math.max(l1, l2);
    const darkest = Math.min(l1, l2);
    const ratio = (brightest + 0.05) / (darkest + 0.05);
    return Math.round(ratio * 10) / 10;
  }
};

// Bootstrap engine immediately
DesignSystem.init();
window.DesignSystem = DesignSystem;
window.THEME_PRESETS = THEME_PRESETS;

/**
 * ⚡ GLOBAL SYSTEM PROGRESS & ACTION GUARD (Proposal 2: Top Progress Line + Micro-HUD)
 * ====================================================================================
 * - Loại bỏ hoàn toàn màn xám phủ kín màn hình và card popup thô kệch.
 * - Thanh tiến trình mỏng 2.5px chạy ở đỉnh viewport (Stripe / GitHub / Linear style).
 * - Tấm khiên chống click đúp hoàn toàn trong suốt (chỉ kích hoạt khi ghi/lưu dữ liệu).
 * - Micro-HUD hạt đậu nổi siêu nhỏ (24px) trượt từ trên xuống khi lưu/xóa/phê duyệt.
 */
const SystemLoader = {
  activeCount: 0,
  shownAt: 0,
  hideTimer: null,
  progressBarEl: null,
  progressInnerEl: null,
  clickShieldEl: null,
  floatingHudEl: null,

  ensureDOM() {
    if (this.progressBarEl && document.body && document.body.contains(this.progressBarEl)) {
      return;
    }
    if (!document.body) return;

    // 1. Top Indeterminate Progress Bar (Ultra-slim 2.5px pinned to top)
    const progressBar = document.createElement('div');
    progressBar.id = 'k-system-progress-bar';
    progressBar.setAttribute('role', 'progressbar');
    progressBar.setAttribute('aria-valuemin', '0');
    progressBar.setAttribute('aria-valuemax', '100');
    progressBar.className = 'fixed top-0 left-0 right-0 h-[2.5px] z-[99999] pointer-events-none opacity-0 transition-opacity duration-200 overflow-hidden bg-slate-200/40 select-none';
    progressBar.innerHTML = `
      <div id="k-system-progress-inner" class="h-full w-full bg-gradient-to-r from-slate-900 via-emerald-500 to-emerald-400 rounded-full transition-transform duration-200 origin-left"></div>
    `;

    // 2. Invisible Click Shield (Only active during mutations to prevent double-click / spam, ZERO grey veil!)
    const clickShield = document.createElement('div');
    clickShield.id = 'k-system-click-shield';
    clickShield.className = 'fixed inset-0 z-[99990] bg-transparent cursor-wait hidden pointer-events-auto select-none';
    clickShield.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
    }, true);

    // 3. Compact Floating Dynamic Island / HUD (Only for saving/mutating actions, slides smoothly from top)
    const floatingHud = document.createElement('div');
    floatingHud.id = 'k-system-floating-hud';
    floatingHud.className = 'fixed top-3 left-1/2 -translate-x-1/2 z-[99999] hidden items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 text-white shadow-lg backdrop-blur-md border border-white/10 pointer-events-none transition-all duration-200 opacity-0 -translate-y-2 select-none';
    floatingHud.innerHTML = `
      <span class="relative flex h-2 w-2 shrink-0">
        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75"></span>
        <span class="relative inline-flex rounded-full h-2 w-2 bg-accent-500"></span>
      </span>
      <span id="k-system-hud-title" class="font-condensed text-[11px] font-bold uppercase tracking-wider text-slate-100 whitespace-nowrap">Đang xử lý…</span>
    `;

    document.body.appendChild(progressBar);
    document.body.appendChild(clickShield);
    document.body.appendChild(floatingHud);

    this.progressBarEl = progressBar;
    this.progressInnerEl = progressBar.querySelector('#k-system-progress-inner');
    this.clickShieldEl = clickShield;
    this.floatingHudEl = floatingHud;
  },

  isBusy() {
    return this.activeCount > 0;
  },

  show(title = '', subtitle = '', isMutation = false) {
    if (this.hideTimer) {
      clearTimeout(this.hideTimer);
      this.hideTimer = null;
    }
    this.activeCount++;
    if (this.activeCount === 1) {
      this.shownAt = Date.now();
    }

    this.ensureDOM();
    if (!this.progressBarEl) return;

    // Detect if this is a mutating action (e.g. Save, Delete, Approve, Reject, Logout, Reset Password)
    const isMutatingAction = isMutation || /lưu|xóa|duyệt|từ chối|hủy|tạo|đổi|khôi phục|đăng xuất/i.test(title || subtitle || '');

    // 1. Activate Top Progress Bar
    this.progressBarEl.classList.remove('opacity-0');
    this.progressBarEl.classList.add('opacity-100');
    if (this.progressInnerEl) {
      this.progressInnerEl.classList.add('k-progress-bar-active');
    }

    // 2. If mutating action, activate transparent click barrier to prevent spam double-clicking (with 5s failsafe)
    if (isMutatingAction && this.clickShieldEl) {
      this.clickShieldEl.classList.remove('hidden');
      if (this._shieldFailsafeTimer) clearTimeout(this._shieldFailsafeTimer);
      this._shieldFailsafeTimer = setTimeout(() => {
        if (this.clickShieldEl) this.clickShieldEl.classList.add('hidden');
      }, 5000);
    }

    // 3. If mutating action with title, show the sleek micro-HUD pill at top
    if (isMutatingAction && title && this.floatingHudEl) {
      const hudTitle = this.floatingHudEl.querySelector('#k-system-hud-title');
      if (hudTitle) hudTitle.textContent = title.replace(/…|\.\.\./g, '');
      this.floatingHudEl.classList.remove('hidden');
      this.floatingHudEl.classList.add('flex');
      requestAnimationFrame(() => {
        this.floatingHudEl.classList.remove('opacity-0', '-translate-y-2');
        this.floatingHudEl.classList.add('opacity-100', 'translate-y-0');
      });
    }
  },

  hide(minDurationMs = 240) {
    this.activeCount = Math.max(0, this.activeCount - 1);
    if (this.activeCount > 0) return;

    const elapsed = Date.now() - this.shownAt;
    const remaining = Math.max(0, minDurationMs - elapsed);

    if (this.hideTimer) clearTimeout(this.hideTimer);
    this.hideTimer = setTimeout(() => {
      if (this.activeCount > 0) return;

      // Deactivate click shield
      if (this._shieldFailsafeTimer) {
        clearTimeout(this._shieldFailsafeTimer);
        this._shieldFailsafeTimer = null;
      }
      if (this.clickShieldEl) {
        this.clickShieldEl.classList.add('hidden');
      }

      // Hide micro floating HUD
      if (this.floatingHudEl) {
        this.floatingHudEl.classList.remove('opacity-100', 'translate-y-0');
        this.floatingHudEl.classList.add('opacity-0', '-translate-y-2');
        setTimeout(() => {
          if (this.activeCount === 0 && this.floatingHudEl) {
            this.floatingHudEl.classList.add('hidden');
            this.floatingHudEl.classList.remove('flex');
          }
        }, 150);
      }

      // Complete progress bar to 100% then fade out smoothly
      if (this.progressInnerEl) {
        this.progressInnerEl.classList.remove('k-progress-bar-active');
        this.progressInnerEl.style.transform = 'translateX(0)';
      }
      setTimeout(() => {
        if (this.progressBarEl) {
          this.progressBarEl.classList.remove('opacity-100');
          this.progressBarEl.classList.add('opacity-0');
        }
      }, 100);
    }, remaining);
  },

  async track(promiseOrFn, title = '', subtitle = '', minDurationMs = 240) {
    this.show(title, subtitle, true);
    try {
      const target = typeof promiseOrFn === 'function' ? promiseOrFn() : promiseOrFn;
      return await Promise.resolve(target);
    } finally {
      this.hide(minDurationMs);
    }
  }
};

window.SystemLoader = SystemLoader;

/**
 * KDropdown - Unified Design System Custom Dropdown Enhancer
 * Automatically upgrades native <select> elements to K-Workspace custom dropdowns
 * while keeping the underlying <select> synced for forms, IDs, and onchange handlers.
 */
const KDropdown = {
  _observer: null,
  _globalBound: false,
  _openMenu: null,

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

  _closeAll(exceptWrap = null) {
    document.querySelectorAll('[data-k-dropdown-wrap="1"]').forEach((wrap) => {
      if (exceptWrap && wrap === exceptWrap) return;
      const menu = wrap.querySelector('[data-k-dropdown-menu="1"]');
      const chev = wrap.querySelector('[data-k-dropdown-chev="1"]');
      const trig = wrap.querySelector('[data-k-dropdown-trig="1"]');
      if (menu) menu.classList.add('hidden');
      if (chev) chev.classList.remove('rotate-180');
      if (trig) trig.setAttribute('aria-expanded', 'false');
    });
    if (!exceptWrap) this._openMenu = null;
  },

  _bindGlobal() {
    if (this._globalBound) return;
    this._globalBound = true;
    document.addEventListener('click', (e) => {
      const activeWrap = e.target.closest('[data-k-dropdown-wrap="1"]');
      if (!activeWrap) this._closeAll();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this._closeAll();
    });
  },

  enhance(select) {
    if (!select || select.tagName !== 'SELECT') return;
    if (select.dataset.kDropdown === '1' || select.dataset.kNative === 'true') return;
    if (select.multiple || select.classList.contains('sr-only') || select.classList.contains('hidden')) return;
    if (!select.parentElement) return;

    this._bindGlobal();
    select.dataset.kDropdown = '1';

    const origClass = select.className || '';
    const isFull = /\bw-full\b/.test(origClass);
    const isFlex1 = /\bflex-1\b/.test(origClass);
    const heightCls = /\bh-8\b/.test(origClass) ? 'h-8' : (/\bh-9\b/.test(origClass) ? 'h-9' : 'h-10');

    const wrap = document.createElement('div');
    wrap.dataset.kDropdownWrap = '1';
    wrap.className = `relative ${isFull ? 'w-full' : (isFlex1 ? 'flex-1 min-w-0' : 'inline-block min-w-[120px]')}`;

    select.parentElement.insertBefore(wrap, select);
    wrap.appendChild(select);
    select.className = 'sr-only pointer-events-none';
    select.tabIndex = -1;

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.dataset.kDropdownTrig = '1';
    trigger.setAttribute('aria-expanded', 'false');
    trigger.className = `w-full ${heightCls} px-3 rounded-xl bg-slate-100/80 hover:bg-white border border-transparent hover:border-slate-200 focus:bg-white focus:border-slate-300 focus:outline-none flex items-center justify-between gap-2 text-left transition-colors cursor-pointer`;
    trigger.innerHTML = `
      <span data-k-dropdown-label="1" class="text-xs font-medium text-slate-900 truncate"></span>
      <svg data-k-dropdown-chev="1" class="w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
    `;

    const menu = document.createElement('div');
    menu.dataset.kDropdownMenu = '1';
    menu.className = 'hidden absolute left-0 min-w-full w-max max-w-[300px] top-full mt-1.5 bg-white rounded-2xl border border-slate-200/90 shadow-xl z-[70] overflow-hidden';

    wrap.appendChild(trigger);
    wrap.appendChild(menu);

    const renderOptions = (query = '') => {
      const q = this._stripAccents(query);
      const opts = Array.from(select.options || []);
      const showSearch = opts.length >= 7;

      let searchBox = menu.querySelector('[data-k-dropdown-search-wrap="1"]');
      if (showSearch && !searchBox) {
        searchBox = document.createElement('div');
        searchBox.dataset.kDropdownSearchWrap = '1';
        searchBox.className = 'p-2 border-b border-slate-100 bg-slate-50/60';
        searchBox.innerHTML = `
          <input data-k-dropdown-search="1" type="text" placeholder="Tìm nhanh..." class="w-full h-8 px-2.5 rounded-lg bg-white border border-slate-200/80 focus:border-slate-400 focus:outline-none text-xs text-slate-800 placeholder:text-slate-400">
        `;
        menu.prepend(searchBox);
        searchBox.querySelector('input').addEventListener('input', (e) => renderOptions(e.target.value));
      } else if (!showSearch && searchBox) {
        searchBox.remove();
      }

      let listEl = menu.querySelector('[data-k-dropdown-list="1"]');
      if (!listEl) {
        listEl = document.createElement('div');
        listEl.dataset.kDropdownList = '1';
        listEl.className = 'max-h-56 overflow-y-auto divide-y divide-slate-100';
        menu.appendChild(listEl);
      }

      const filtered = opts.filter(o => !q || this._stripAccents(o.textContent).includes(q));
      if (!filtered.length) {
        listEl.innerHTML = `<div class="px-3.5 py-3 text-center text-[11px] text-slate-400">Không có kết quả</div>`;
        return;
      }

      listEl.innerHTML = filtered.map((o) => {
        const isSel = o.value === select.value;
        return `
          <button type="button" data-val="${this._esc(o.value)}"
            class="w-full px-3 py-2.5 text-left hover:bg-slate-50 flex items-center justify-between gap-2.5 transition-colors cursor-pointer ${isSel ? 'bg-slate-50/90' : ''}">
            <span class="text-xs font-medium text-slate-900 truncate">${this._esc(o.textContent)}</span>
            ${isSel ? `<svg class="w-4 h-4 text-emerald-600 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>` : ''}
          </button>
        `;
      }).join('');

      listEl.querySelectorAll('button[data-val]').forEach((btn) => {
        btn.addEventListener('click', () => {
          select.value = btn.dataset.val;
          this._closeAll();
          syncTrigger();
          select.dispatchEvent(new Event('change', { bubbles: true }));
        });
      });
    };

    const syncTrigger = () => {
      const labelEl = trigger.querySelector('[data-k-dropdown-label="1"]');
      const selOpt = select.options[select.selectedIndex] || select.options[0];
      if (labelEl) labelEl.textContent = selOpt ? selOpt.textContent : 'Chọn...';
    };

    trigger.addEventListener('click', () => {
      const isOpen = !menu.classList.contains('hidden');
      if (isOpen) {
        this._closeAll();
      } else {
        this._closeAll(wrap);
        renderOptions('');
        menu.classList.remove('hidden');
        trigger.querySelector('[data-k-dropdown-chev="1"]')?.classList.add('rotate-180');
        trigger.setAttribute('aria-expanded', 'true');
        const searchInp = menu.querySelector('[data-k-dropdown-search="1"]');
        if (searchInp) {
          searchInp.value = '';
          setTimeout(() => searchInp.focus(), 30);
        }
      }
    });

    select.addEventListener('change', syncTrigger);
    const optObserver = new MutationObserver(() => {
      syncTrigger();
      if (!menu.classList.contains('hidden')) renderOptions('');
    });
    optObserver.observe(select, { childList: true, subtree: true, attributes: true });

    syncTrigger();
  },

  refresh(root = document) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll('select').forEach((sel) => this.enhance(sel));
    if (window.KDatePicker) KDatePicker.refresh(root);
  },

  init() {
    this.refresh(document);
    if (this._observer || !document.body) return;
    this._observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        for (const node of m.addedNodes) {
          if (node.nodeType !== 1) continue;
          if (node.tagName === 'SELECT') this.enhance(node);
          else if (node.tagName === 'INPUT' && node.type === 'date' && window.KDatePicker) KDatePicker.enhance(node);
          else if (node.querySelectorAll) this.refresh(node);
        }
      }
    });
    this._observer.observe(document.body, { childList: true, subtree: true });
  }
};

/**
 * KDatePicker - Unified Design System Custom Calendar Dropdown
 * Automatically upgrades native <input type="date"> to K-Workspace's calendar dropdown
 * (dd/mm/yyyy display, Vietnamese month grid, quick Today/Clear, synced ISO YYYY-MM-DD value).
 */
const KDatePicker = {
  _globalBound: false,

  _pad(n) {
    return String(n).padStart(2, '0');
  },

  _toIso(y, m, d) {
    return `${y}-${this._pad(m)}-${this._pad(d)}`;
  },

  _formatVi(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return '';
    const [y, m, d] = iso.split('-');
    return `${d}/${m}/${y}`;
  },

  _closeAll(exceptWrap = null) {
    document.querySelectorAll('[data-k-datepicker-wrap="1"]').forEach((wrap) => {
      if (exceptWrap && wrap === exceptWrap) return;
      const menu = wrap.querySelector('[data-k-dp-menu="1"]');
      const chev = wrap.querySelector('[data-k-dp-chev="1"]');
      const trig = wrap.querySelector('[data-k-dp-trig="1"]');
      if (menu) menu.classList.add('hidden');
      if (chev) chev.classList.remove('rotate-180');
      if (trig) trig.setAttribute('aria-expanded', 'false');
    });
  },

  _bindGlobal() {
    if (this._globalBound) return;
    this._globalBound = true;
    document.addEventListener('click', (e) => {
      const activeWrap = e.target.closest('[data-k-datepicker-wrap="1"]');
      if (!activeWrap) this._closeAll();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this._closeAll();
    });
  },

  enhance(input) {
    if (!input || input.tagName !== 'INPUT' || input.type !== 'date') return;
    if (input.dataset.kDatepicker === '1' || input.dataset.kNative === 'true') return;
    if (input.classList.contains('sr-only') || input.classList.contains('hidden')) return;
    if (!input.parentElement) return;

    this._bindGlobal();
    input.dataset.kDatepicker = '1';

    const origClass = input.className || '';
    const isFull = /\bw-full\b/.test(origClass);
    const heightCls = /\bh-8\b/.test(origClass) ? 'h-8' : (/\bh-9\b/.test(origClass) ? 'h-9' : 'h-10');

    const wrap = document.createElement('div');
    wrap.dataset.kDatepickerWrap = '1';
    wrap.className = `relative ${isFull ? 'w-full' : 'inline-block min-w-[145px]'}`;

    input.parentElement.insertBefore(wrap, input);
    wrap.appendChild(input);
    input.className = 'sr-only pointer-events-none';
    input.tabIndex = -1;

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.dataset.kDpTrig = '1';
    trigger.setAttribute('aria-expanded', 'false');
    trigger.className = `w-full ${heightCls} px-3 rounded-xl bg-slate-100/80 hover:bg-white border border-transparent hover:border-slate-200 focus:bg-white focus:border-slate-300 focus:outline-none flex items-center justify-between gap-2 text-left transition-colors cursor-pointer`;
    trigger.innerHTML = `
      <span class="flex items-center gap-2 min-w-0">
        <svg class="w-3.5 h-3.5 text-slate-500 shrink-0" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
        <span data-k-dp-label="1" class="text-xs font-medium truncate"></span>
      </span>
      <svg data-k-dp-chev="1" class="w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
    `;

    const menu = document.createElement('div');
    menu.dataset.kDpMenu = '1';
    menu.className = 'hidden absolute left-0 top-full mt-1.5 w-[276px] bg-white rounded-2xl border border-slate-200/90 shadow-xl z-[75] p-3.5 select-none';

    wrap.appendChild(trigger);
    wrap.appendChild(menu);

    const now = new Date();
    const todayIso = this._toIso(now.getFullYear(), now.getMonth() + 1, now.getDate());
    let viewYear = now.getFullYear();
    let viewMonth = now.getMonth(); // 0..11

    const syncTrigger = () => {
      const lbl = trigger.querySelector('[data-k-dp-label="1"]');
      if (!lbl) return;
      const vi = this._formatVi(input.value);
      if (vi) {
        lbl.textContent = vi;
        lbl.className = 'text-xs font-medium font-mono text-slate-900 truncate';
      } else {
        lbl.textContent = 'dd/mm/yyyy';
        lbl.className = 'text-xs font-normal font-mono text-slate-400 truncate';
      }
    };

    const setDateValue = (iso) => {
      input.value = iso;
      syncTrigger();
      this._closeAll();
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    };

    const renderCalendar = () => {
      const firstDay = new Date(viewYear, viewMonth, 1);
      const startOffset = (firstDay.getDay() + 6) % 7; // Monday = 0
      const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

      let cellsHtml = '';
      for (let i = 0; i < startOffset; i++) {
        cellsHtml += `<div></div>`;
      }
      for (let d = 1; d <= daysInMonth; d++) {
        const iso = this._toIso(viewYear, viewMonth + 1, d);
        const isSel = iso === input.value;
        const isToday = iso === todayIso;
        const cls = isSel
          ? 'bg-slate-900 text-white font-semibold shadow-2xs'
          : (isToday
            ? 'ring-1 ring-slate-900/25 text-slate-900 font-semibold hover:bg-slate-100'
            : 'text-slate-700 hover:bg-slate-100 font-medium');
        cellsHtml += `
          <button type="button" data-iso="${iso}" class="h-8 w-full rounded-lg text-xs flex items-center justify-center transition-colors cursor-pointer ${cls}">
            ${d}
          </button>
        `;
      }

      menu.innerHTML = `
        <div class="flex items-center justify-between pb-2.5 border-b border-slate-100">
          <div class="flex items-center gap-1.5">
            <span class="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 text-slate-700">Chọn ngày</span>
            <span class="text-xs font-semibold text-slate-900">Tháng ${viewMonth + 1}, ${viewYear}</span>
          </div>
          <div class="flex items-center gap-1">
            <button type="button" data-nav="-1" class="w-7 h-7 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 flex items-center justify-center transition-colors cursor-pointer" aria-label="Tháng trước">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
            </button>
            <button type="button" data-nav="1" class="w-7 h-7 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 flex items-center justify-center transition-colors cursor-pointer" aria-label="Tháng sau">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>
        <div class="grid grid-cols-7 text-center text-[10px] font-medium text-slate-400 py-1.5">
          <div>T2</div><div>T3</div><div>T4</div><div>T5</div><div>T6</div><div>T7</div><div>CN</div>
        </div>
        <div class="grid grid-cols-7 gap-1">${cellsHtml}</div>
        <div class="pt-2.5 mt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
          <button type="button" data-quick="today" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200/70 text-slate-700 text-[11px] font-medium transition-colors cursor-pointer">Hôm nay</button>
          ${!input.required ? `<button type="button" data-quick="clear" class="px-2 py-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 text-[11px] font-medium transition-colors cursor-pointer">Xóa</button>` : ''}
        </div>
      `;

      menu.querySelectorAll('button[data-nav]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          viewMonth += Number(btn.dataset.nav);
          if (viewMonth < 0) { viewMonth = 11; viewYear--; }
          else if (viewMonth > 11) { viewMonth = 0; viewYear++; }
          renderCalendar();
        });
      });

      menu.querySelectorAll('button[data-iso]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          setDateValue(btn.dataset.iso);
        });
      });

      const todayBtn = menu.querySelector('button[data-quick="today"]');
      if (todayBtn) todayBtn.addEventListener('click', (e) => { e.stopPropagation(); setDateValue(todayIso); });
      const clearBtn = menu.querySelector('button[data-quick="clear"]');
      if (clearBtn) clearBtn.addEventListener('click', (e) => { e.stopPropagation(); setDateValue(''); });
    };

    trigger.addEventListener('click', () => {
      const isOpen = !menu.classList.contains('hidden');
      if (isOpen) {
        this._closeAll();
      } else {
        if (window.KDropdown) KDropdown._closeAll();
        this._closeAll(wrap);
        if (input.value && /^\d{4}-\d{2}-\d{2}$/.test(input.value)) {
          const [y, m] = input.value.split('-').map(Number);
          viewYear = y;
          viewMonth = m - 1;
        }
        renderCalendar();

        // Prevent horizontal & vertical overflow near viewport edges
        const rect = wrap.getBoundingClientRect();
        const alignRight = (rect.left + 284 > window.innerWidth) && (rect.right >= 280);
        const openUp = (rect.bottom + 320 > window.innerHeight) && (rect.top >= 320);
        menu.classList.toggle('left-0', !alignRight);
        menu.classList.toggle('right-0', alignRight);
        menu.classList.toggle('top-full', !openUp);
        menu.classList.toggle('mt-1.5', !openUp);
        menu.classList.toggle('bottom-full', openUp);
        menu.classList.toggle('mb-1.5', openUp);

        menu.classList.remove('hidden');
        trigger.querySelector('[data-k-dp-chev="1"]')?.classList.add('rotate-180');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });

    input.addEventListener('change', syncTrigger);
    input.addEventListener('input', syncTrigger);
    input.addEventListener('k-sync', syncTrigger);
    input._kSyncDate = syncTrigger;
    syncTrigger();
  },

  sync(inputOrId) {
    const el = typeof inputOrId === 'string' ? document.getElementById(inputOrId) : inputOrId;
    if (el && typeof el._kSyncDate === 'function') el._kSyncDate();
  },

  refresh(root = document) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll('input[type="date"]').forEach((inp) => this.enhance(inp));
  }
};

window.KDatePicker = KDatePicker;
window.KDropdown = KDropdown;
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => KDropdown.init());
} else {
  KDropdown.init();
}

