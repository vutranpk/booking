/**
 * Warehouse Label Templates Data Layer (Local-first + Supabase-ready)
 * Keeps data working 100% locally via localStorage while supporting Supabase when deployed online.
 */
const LabelsData = {
  STORAGE_KEY: 'k_workspace_warehouse_labels_v1',
  LOGS_KEY: 'k_workspace_warehouse_label_logs_v1',
  DEFAULTS_KEY: 'k_workspace_warehouse_label_defaults_v1',
  templates: [],
  printLogs: [],
  isLoaded: false,

  DEFAULT_COMMON_CONFIG: {
    distributor_label: 'Phân Phối Bởi',
    distributor_name: 'CÔNG TY CỔ PHẦN HÀNG TIÊU DÙNG PHÚC SINH',
    distributor_address: 'Số 61 Đường 41, P. Khánh Hội, TP. Hồ Chí Minh, Việt Nam',
    manufacturer_label: 'Sản Xuất & Đóng Gói Tại',
    manufacturer_name: 'CÔNG TY CỔ PHẦN CÀ PHÊ PHÚC SINH',
    manufacturer_address: 'Số 116 Quốc lộ 13, Khu phố Long Hưng, P. Bến Cát, TP. Hồ Chí Minh, Việt Nam',
    storage_note: 'Bảo quản nơi khô mát tránh ánh nắng\nThông tin sản phẩm chi tiết, NSX, HSD\nxem trên bao bì của mỗi sản phẩm bên trong.\nKhông dùng sản phẩm hết hạn sử dụng.',
    qr_url: 'https://kcoffee.vn',
    qr_caption: 'KCOFFEE.VN / K COFFEE APP',
    page_width_mm: 100,
    page_height_mm: 150,
    box_width_mm: 60,
    barcode_width_mm: 60,
    barcode_height_mm: 35
  },

  getDefaults() {
    try {
      const raw = localStorage.getItem(this.DEFAULTS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          return { ...this.DEFAULT_COMMON_CONFIG, ...parsed };
        }
      }
    } catch (_) {}
    return { ...this.DEFAULT_COMMON_CONFIG };
  },

  async saveDefaults(cfg, applyToExisting = false) {
    const clean = {
      ...this.DEFAULT_COMMON_CONFIG,
      distributor_label: String(cfg?.distributor_label || this.DEFAULT_COMMON_CONFIG.distributor_label).trim(),
      distributor_name: String(cfg?.distributor_name || '').trim(),
      distributor_address: String(cfg?.distributor_address || '').trim(),
      manufacturer_label: String(cfg?.manufacturer_label || this.DEFAULT_COMMON_CONFIG.manufacturer_label).trim(),
      manufacturer_name: String(cfg?.manufacturer_name || '').trim(),
      manufacturer_address: String(cfg?.manufacturer_address || '').trim(),
      storage_note: String(cfg?.storage_note || '').trim(),
      qr_url: String(cfg?.qr_url || '').trim(),
      qr_caption: String(cfg?.qr_caption || '').trim(),
      page_width_mm: Math.max(20, Number(cfg?.page_width_mm || 100)),
      page_height_mm: Math.max(20, Number(cfg?.page_height_mm || 150)),
      box_width_mm: Math.max(20, Number(cfg?.box_width_mm || 60)),
      barcode_width_mm: Math.max(20, Number(cfg?.box_width_mm || 60)),
      barcode_height_mm: Math.max(10, Number(cfg?.barcode_height_mm || 35))
    };
    try {
      localStorage.setItem(this.DEFAULTS_KEY, JSON.stringify(clean));
    } catch (_) {}

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client) {
      try {
        await client.from('app_settings').upsert({
          key: 'warehouse_label_defaults',
          value: clean,
          updated_at: new Date().toISOString()
        }, { onConflict: 'key' });
      } catch (_) {}
    }

    if (applyToExisting && Array.isArray(this.templates) && this.templates.length > 0) {
      const nowIso = new Date().toISOString();
      this.templates = this.templates.map(t => ({
        ...t,
        distributor_label: clean.distributor_label,
        distributor_name: clean.distributor_name,
        distributor_address: clean.distributor_address,
        manufacturer_label: clean.manufacturer_label,
        manufacturer_name: clean.manufacturer_name,
        manufacturer_address: clean.manufacturer_address,
        storage_note: clean.storage_note,
        qr_url: clean.qr_url,
        qr_caption: clean.qr_caption,
        page_width_mm: clean.page_width_mm,
        page_height_mm: clean.page_height_mm,
        box_width_mm: clean.box_width_mm,
        barcode_width_mm: clean.barcode_width_mm,
        barcode_height_mm: clean.barcode_height_mm,
        updated_at: nowIso
      }));
      this._writeLocalTemplates(this.templates);

      if (client) {
        try {
          const uuids = this.templates.map(t => t.id).filter(id => this._isUuid(id));
          if (uuids.length > 0) {
            await client.from('warehouse_label_templates')
              .update({
                distributor_label: clean.distributor_label,
                distributor_name: clean.distributor_name,
                distributor_address: clean.distributor_address,
                manufacturer_label: clean.manufacturer_label,
                manufacturer_name: clean.manufacturer_name,
                manufacturer_address: clean.manufacturer_address,
                storage_note: clean.storage_note,
                qr_url: clean.qr_url,
                qr_caption: clean.qr_caption,
                page_width_mm: clean.page_width_mm,
                page_height_mm: clean.page_height_mm,
                box_width_mm: clean.box_width_mm,
                barcode_width_mm: clean.barcode_width_mm,
                barcode_height_mm: clean.barcode_height_mm,
                updated_at: nowIso
              })
              .in('id', uuids);
          }
        } catch (_) {}
      }
    }
    return clean;
  },

  _createSeedTemplates() {
    return [
      {
        id: 'lbl-art-box-001',
        sku_code: 'KC-ART-BOX-624G',
        product_name_vi: 'K COFFEE HỘP NGHỆ THUẬT',
        product_name_en: 'K COFFEE ART BOX',
        net_weight: 'KHỐI LƯỢNG TỊNH: 624 g',
        ingredients_title: 'Sản phẩm bên trong bao gồm',
        ingredients_items: [
          '1. Cà Phê K Rang Xay 1 227 g',
          '2. Cà Phê K Rang Xay 2 227 g',
          '3. Cà Phê Sữa Hoà Tan 3 Trong 1 Delight 17 g x 10 gói',
          '4. Phin Nhôm'
        ],
        distributor_label: 'Phân Phối Bởi',
        distributor_name: 'CÔNG TY CỔ PHẦN HÀNG TIÊU DÙNG PHÚC SINH',
        distributor_address: 'Số 61 Đường 41, P. Khánh Hội, TP. Hồ Chí Minh, Việt Nam',
        manufacturer_label: 'Sản Xuất & Đóng Gói Tại',
        manufacturer_name: 'CÔNG TY CỔ PHẦN CÀ PHÊ PHÚC SINH',
        manufacturer_address: 'Số 116 Quốc lộ 13, Khu phố Long Hưng, P. Bến Cát, TP. Hồ Chí Minh, Việt Nam',
        storage_note: 'Bảo quản nơi khô mát tránh ánh nắng\nThông tin sản phẩm chi tiết, NSX, HSD\nxem trên bao bì của mỗi sản phẩm bên trong.\nKhông dùng sản phẩm hết hạn sử dụng.',
        declaration_number: '043/PS/2023',
        allow_edit_declaration: true,
        shelf_life_months: 24,
        default_mfd: '2026-12-10',
        default_exp: '2028-12-09',
        qr_url: 'https://kcoffee.vn',
        qr_caption: 'KCOFFEE.VN / K COFFEE APP',
        ean13_code: '8936109122218',
        page_width_mm: 100,
        page_height_mm: 150,
        box_width_mm: 60,
        barcode_width_mm: 60,
        barcode_height_mm: 35,
        share_token: 'kc-art-box-2026',
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ];
  },

  _generateToken(prefix = 'lbl') {
    const rand = Math.random().toString(36).slice(2, 8);
    const ts = Date.now().toString(36).slice(-4);
    return `${prefix}-${rand}${ts}`;
  },

  _readLocalTemplates() {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {}
    const seeded = this._createSeedTemplates();
    this._writeLocalTemplates(seeded);
    return seeded;
  },

  _writeLocalTemplates(list) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(list || []));
    } catch (_) {}
  },

  _readLocalLogs() {
    try {
      const raw = localStorage.getItem(this.LOGS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  },

  _writeLocalLogs(logs) {
    try {
      localStorage.setItem(this.LOGS_KEY, JSON.stringify((logs || []).slice(0, 100)));
    } catch (_) {}
  },

  async init(force = false) {
    if (this.isLoaded && !force) return this.templates;
    this.templates = this._readLocalTemplates();
    this.printLogs = this._readLocalLogs();

    // Optional Supabase sync (gracefully ignored when table isn't deployed locally yet)
    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client && window.BookingData && BookingData.isAuthenticated && BookingData.isAuthenticated()) {
      try {
        const { data, error } = await client
          .from('warehouse_label_templates')
          .select('*')
          .order('updated_at', { ascending: false });
        if (!error && Array.isArray(data) && data.length > 0) {
          this.templates = data;
          this._writeLocalTemplates(data);
        }

        // Sync global label defaults from app_settings
        const { data: cfgRow, error: cfgErr } = await client
          .from('app_settings')
          .select('value')
          .eq('key', 'warehouse_label_defaults')
          .maybeSingle();
        if (!cfgErr && cfgRow?.value && typeof cfgRow.value === 'object') {
          try {
            localStorage.setItem(this.DEFAULTS_KEY, JSON.stringify({ ...this.DEFAULT_COMMON_CONFIG, ...cfgRow.value }));
          } catch (_) {}
        } else if (!cfgErr && !cfgRow) {
          const localCfg = this.getDefaults();
          await client.from('app_settings').upsert({
            key: 'warehouse_label_defaults',
            value: localCfg,
            updated_at: new Date().toISOString()
          }, { onConflict: 'key' });
        }
      } catch (_) {}
    }

    this.isLoaded = true;
    return this.templates;
  },

  _uuid() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      return window.crypto.randomUUID();
    }
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
    });
  },

  _isUuid(val) {
    return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(String(val || ''));
  },

  async fetchByShareToken(token) {
    const cleanToken = String(token || '').trim();
    if (!cleanToken) return null;

    // 1. Query Supabase first when online so admin lock/unlock & edits reflect immediately
    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client) {
      try {
        const { data, error } = await client
          .from('warehouse_label_templates')
          .select('*')
          .eq('share_token', cleanToken)
          .eq('is_active', true)
          .maybeSingle();
        if (!error && data) return data;
      } catch (_) {}
    }

    // 2. Fallback to localStorage (offline / local dev)
    const localList = this._readLocalTemplates();
    const localHit = localList.find(t => String(t.share_token) === cleanToken || String(t.id) === cleanToken);
    if (localHit) return localHit;
    return null;
  },

  async saveTemplate(payload) {
    const nowIso = new Date().toISOString();
    const isEdit = Boolean(payload.id);
    const existing = isEdit ? this.templates.find(t => String(t.id) === String(payload.id)) : null;
    const defs = this.getDefaults();

    const record = {
      id: (existing?.id && this._isUuid(existing.id)) ? existing.id : this._uuid(),
      sku_code: String(payload.sku_code || '').trim(),
      product_name_vi: String(payload.product_name_vi || '').trim(),
      product_name_en: String(payload.product_name_en || '').trim(),
      net_weight: String(payload.net_weight || '').trim(),
      ingredients_title: String(payload.ingredients_title || 'Sản phẩm bên trong bao gồm').trim(),
      ingredients_items: Array.isArray(payload.ingredients_items)
        ? payload.ingredients_items
        : String(payload.ingredients_items || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean),
      distributor_label: String(payload.distributor_label || defs.distributor_label).trim(),
      distributor_name: String(payload.distributor_name ?? defs.distributor_name).trim(),
      distributor_address: String(payload.distributor_address ?? defs.distributor_address).trim(),
      manufacturer_label: String(payload.manufacturer_label || defs.manufacturer_label).trim(),
      manufacturer_name: String(payload.manufacturer_name ?? defs.manufacturer_name).trim(),
      manufacturer_address: String(payload.manufacturer_address ?? defs.manufacturer_address).trim(),
      storage_note: String(payload.storage_note ?? defs.storage_note).trim(),
      declaration_number: String(payload.declaration_number || '').trim(),
      allow_edit_declaration: payload.allow_edit_declaration !== false,
      shelf_life_months: Math.max(1, parseInt(payload.shelf_life_months || 24, 10)),
      default_mfd: String(payload.default_mfd || '').trim(),
      default_exp: String(payload.default_exp || '').trim(),
      qr_url: String(payload.qr_url ?? defs.qr_url).trim(),
      qr_caption: String(payload.qr_caption ?? defs.qr_caption).trim(),
      ean13_code: String(payload.ean13_code || '').replace(/\D/g, '').slice(0, 13),
      page_width_mm: Number(payload.page_width_mm || defs.page_width_mm || 100),
      page_height_mm: Number(payload.page_height_mm || defs.page_height_mm || 150),
      box_width_mm: Number(payload.box_width_mm || defs.box_width_mm || 60),
      barcode_width_mm: Number(payload.barcode_width_mm || defs.box_width_mm || 60),
      barcode_height_mm: Number(payload.barcode_height_mm || defs.barcode_height_mm || 35),
      share_token: existing?.share_token || payload.share_token || this._generateToken('lbl'),
      is_active: payload.is_active !== false,
      created_at: existing?.created_at || nowIso,
      updated_at: nowIso
    };

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client) {
      try {
        const dbPayload = { ...record };
        if (existing && !this._isUuid(existing.id)) {
          delete dbPayload.id;
        }
        const { data, error } = await client
          .from('warehouse_label_templates')
          .upsert(dbPayload, { onConflict: 'share_token' })
          .select()
          .maybeSingle();
        if (!error && data) {
          record.id = data.id;
        }
      } catch (_) {}
    }

    if (existing) {
      this.templates = this.templates.map(t => (String(t.id) === String(existing.id) ? record : t));
    } else {
      this.templates = [record, ...this.templates];
    }
    this._writeLocalTemplates(this.templates);
    return record;
  },

  async toggleActive(id) {
    const target = this.templates.find(t => String(t.id) === String(id));
    if (!target) return null;
    target.is_active = !target.is_active;
    target.updated_at = new Date().toISOString();
    this._writeLocalTemplates(this.templates);

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client && this._isUuid(target.id)) {
      try {
        await client.from('warehouse_label_templates')
          .update({ is_active: target.is_active, updated_at: target.updated_at })
          .eq('id', target.id);
      } catch (_) {}
    }
    return target;
  },

  async regenerateShareToken(id) {
    const target = this.templates.find(t => String(t.id) === String(id));
    if (!target) return null;
    target.share_token = this._generateToken('lbl');
    target.updated_at = new Date().toISOString();
    this._writeLocalTemplates(this.templates);

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client && this._isUuid(target.id)) {
      try {
        await client.from('warehouse_label_templates')
          .update({ share_token: target.share_token, updated_at: target.updated_at })
          .eq('id', target.id);
      } catch (_) {}
    }
    return target;
  },

  async deleteTemplate(id) {
    const target = this.templates.find(t => String(t.id) === String(id));
    this.templates = this.templates.filter(t => String(t.id) !== String(id));
    this._writeLocalTemplates(this.templates);

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client && target && this._isUuid(target.id)) {
      try {
        await client.from('warehouse_label_templates').delete().eq('id', target.id);
      } catch (_) {}
    }
  },

  recordPrintLog(entry) {
    const logRow = {
      id: this._uuid(),
      template_id: entry.template_id,
      product_name_vi: entry.product_name_vi || '',
      declaration_number: entry.declaration_number || '',
      mfd_value: entry.mfd_value || '',
      exp_value: entry.exp_value || '',
      copies: Math.max(1, parseInt(entry.copies || 1, 10)),
      printed_at: new Date().toISOString()
    };
    const logs = this._readLocalLogs();
    logs.unshift(logRow);
    this.printLogs = logs;
    this._writeLocalLogs(logs);

    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (client && this._isUuid(entry.template_id)) {
      try {
        client.from('warehouse_label_print_logs').insert({
          template_id: entry.template_id,
          declaration_number: logRow.declaration_number,
          mfd_value: logRow.mfd_value,
          exp_value: logRow.exp_value,
          copies: logRow.copies
        }).then(() => {});
      } catch (_) {}
    }
  }
};

window.LabelsData = LabelsData;
