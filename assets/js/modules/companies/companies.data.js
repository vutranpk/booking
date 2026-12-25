/**
 * Companies Master Data Layer (Supabase Cloud + localStorage cache)
 * Stores enterprise profiles (tax code, address, contact, brand logo) and per-company QR code setup.
 */
const CompaniesData = {
  STORAGE_KEY: 'k_workspace_companies_v1',
  LEGACY_QR_KEY: 'k_workspace_qr_company_profiles_v1',
  cloudSynced: false,
  _syncPromise: null,

  DEFAULT_COMPANIES: [
    {
      id: 'ps-corp',
      name: 'CÔNG TY CỔ PHẦN PHÚC SINH',
      short_name: 'Phúc Sinh Corp',
      code: 'PSC',
      tax_code: '0304829140',
      phone: '028 3824 6868',
      email: 'info@phucsinh.com',
      website: 'https://phucsinh.com',
      address: 'Số 246-248 Võ Văn Kiệt, P. Cầu Ông Lãnh, Q.1, TP. Hồ Chí Minh',
      brand_logo: 'images/icon-192.png',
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
    },
    {
      id: 'k-coffee',
      name: 'K COFFEE — PHÚC SINH CONSUMER',
      short_name: 'K-Coffee',
      code: 'KC',
      tax_code: '0315216888',
      phone: '1900 558 808',
      email: 'cskh@kcoffee.vn',
      website: 'https://kcoffee.vn',
      address: 'Số 61 Đường 41, P. Khánh Hội, TP. Hồ Chí Minh',
      brand_logo: 'images/symbol.png',
      qr_config: {
        dotType: 'dots',
        cornerStyle: 'squircle-square',
        dotColor: '#991b1b',
        cornerSquareColor: '#0f172a',
        cornerDotColor: '#991b1b',
        badgeBgColor: '#991b1b',
        logoPreset: 'images/symbol.png',
        customLogoDataUrl: '',
        logoSize: 0.28,
        logoMargin: 8
      }
    },
    {
      id: 'ps-consumer',
      name: 'CÔNG TY CỔ PHẦN HÀNG TIÊU DÙNG PHÚC SINH',
      short_name: 'Phúc Sinh Consumer',
      code: 'PSCONS',
      tax_code: '0315216888',
      phone: '028 3824 6868',
      email: 'consumer@phucsinh.com',
      website: 'https://kcoffee.vn',
      address: 'Số 61 Đường 41, P. Khánh Hội, TP. Hồ Chí Minh',
      brand_logo: 'images/icon-192.png',
      qr_config: {
        dotType: 'dots',
        cornerStyle: 'squircle-square',
        dotColor: '#163362',
        cornerSquareColor: '#43b02a',
        cornerDotColor: '#163362',
        logoPreset: 'images/icon-192.png',
        customLogoDataUrl: '',
        logoSize: 0.28,
        logoMargin: 8
      }
    },
    {
      id: 'viet-spices',
      name: 'VIET SPICES',
      short_name: 'Viet Spices',
      code: 'VSP',
      tax_code: '0309123456',
      phone: '028 3824 6868',
      email: 'info@vietspices.vn',
      website: 'https://vietspices.vn',
      address: 'Khu phố Long Hưng, P. Bến Cát, TP. Hồ Chí Minh',
      brand_logo: '',
      qr_config: {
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
    }
  ],

  _normalize(item) {
    const qr = item?.qr_config || item || {};
    return {
      id: String(item?.id || `comp-${Date.now().toString(36)}`),
      name: String(item?.name || item?.short_name || '').trim(),
      short_name: String(item?.short_name || item?.name || '').trim(),
      code: String(item?.code || '').trim().toUpperCase(),
      tax_code: String(item?.tax_code || '').trim(),
      phone: String(item?.phone || '').trim(),
      email: String(item?.email || '').trim(),
      website: String(item?.website || '').trim(),
      address: String(item?.address || '').trim(),
      brand_logo: String(item?.brand_logo || ''),
      qr_config: {
        dotType: qr.dotType || 'dots',
        cornerStyle: qr.cornerStyle || 'squircle-square',
        dotColor: qr.dotColor || '#163362',
        cornerSquareColor: qr.cornerSquareColor || '#43b02a',
        cornerDotColor: qr.cornerDotColor || '#163362',
        badgeBgColor: qr.badgeBgColor || qr.cornerSquareColor || '#43b02a',
        logoPreset: qr.logoPreset === '' ? 'globe-green' : (qr.logoPreset || 'globe-green'),
        customLogoDataUrl: qr.customLogoDataUrl || '',
        logoSize: Math.min(0.34, Math.max(0.24, Number(qr.logoSize || 0.28))),
        logoMargin: Math.min(16, Math.max(0, Number(qr.logoMargin ?? 8)))
      }
    };
  },

  getAll() {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map(c => this._normalize(c));
        }
      }
      // Migrate from legacy QR company profiles if present
      const legacyRaw = localStorage.getItem(this.LEGACY_QR_KEY);
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw);
        if (Array.isArray(legacy) && legacy.length > 0) {
          const migrated = legacy.map(item => {
            const def = this.DEFAULT_COMPANIES.find(d => d.id === item.id);
            return this._normalize({
              ...(def || {}),
              id: item.id,
              name: def?.name || item.name,
              short_name: item.name,
              qr_config: item
            });
          });
          this.saveAll(migrated);
          return migrated;
        }
      }
    } catch (_) {}

    const seeded = this.DEFAULT_COMPANIES.map(c => this._normalize(c));
    this.saveAll(seeded);
    return seeded;
  },

  saveAll(list) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify((list || []).map(c => this._normalize(c))));
    } catch (_) {}
  },

  getById(id) {
    return this.getAll().find(c => String(c.id) === String(id)) || null;
  },

  save(payload) {
    const list = this.getAll();
    const id = payload.id ? String(payload.id) : `comp-${Date.now().toString(36)}`;
    const record = this._normalize({ ...payload, id });
    const idx = list.findIndex(c => c.id === id);
    if (idx >= 0) list[idx] = record;
    else list.push(record);
    this.saveAll(list);
    this._upsertCloud(record);
    return record;
  },

  delete(id) {
    const list = this.getAll();
    if (list.length <= 1) return list;
    const next = list.filter(c => String(c.id) !== String(id));
    this.saveAll(next);
    this._deleteCloud(String(id));
    return next;
  },

  _toDbRow(item) {
    const n = this._normalize(item);
    return {
      id: n.id,
      name: n.name,
      short_name: n.short_name,
      code: n.code,
      tax_code: n.tax_code,
      phone: n.phone,
      email: n.email,
      website: n.website,
      address: n.address,
      brand_logo: n.brand_logo,
      qr_config: n.qr_config,
      updated_at: new Date().toISOString()
    };
  },

  async _upsertCloud(record) {
    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (!client) return;
    try {
      const { error } = await client.from('companies').upsert(this._toDbRow(record), { onConflict: 'id' });
      if (error) {
        console.warn('CompaniesData._upsertCloud error:', error);
        if (window.Toast) Toast.show('Lưu cục bộ thành công, chưa đồng bộ được lên Cloud.', 'warning');
      }
    } catch (err) {
      console.warn('CompaniesData._upsertCloud exception:', err);
    }
  },

  async _deleteCloud(id) {
    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (!client || !id) return;
    try {
      const { error } = await client.from('companies').delete().eq('id', id);
      if (error) console.warn('CompaniesData._deleteCloud error:', error);
    } catch (err) {
      console.warn('CompaniesData._deleteCloud exception:', err);
    }
  },

  async syncWithSupabase(force = false) {
    if (this._syncPromise && !force) return this._syncPromise;
    const client = window.SupabaseConfig ? window.SupabaseConfig.getClient() : null;
    if (!client) return this.getAll();

    this._syncPromise = (async () => {
      try {
        const { data, error } = await client
          .from('companies')
          .select('*')
          .order('created_at', { ascending: true });

        if (error) {
          console.warn('CompaniesData.syncWithSupabase error:', error);
          return this.getAll();
        }

        if (Array.isArray(data) && data.length > 0) {
          const normalized = data.map(row => this._normalize(row));
          this.saveAll(normalized);
          this.cloudSynced = true;
          this._notifyUiRefresh();
          return normalized;
        }

        // First-time migration: push existing local companies (including uploaded logos) to Supabase
        const localList = this.getAll();
        if (localList.length > 0) {
          const { error: seedErr } = await client
            .from('companies')
            .upsert(localList.map(c => this._toDbRow(c)), { onConflict: 'id' });
          if (!seedErr) this.cloudSynced = true;
        }
        return localList;
      } catch (err) {
        console.warn('CompaniesData.syncWithSupabase exception:', err);
        return this.getAll();
      } finally {
        this._syncPromise = null;
      }
    })();

    return this._syncPromise;
  },

  _notifyUiRefresh() {
    if (window.BookingUI) {
      if (BookingUI.activeTab === 'companies' && window.CompaniesUI && CompaniesUI.viewMode === 'list') {
        CompaniesUI.render();
      } else if (BookingUI.activeTab === 'qr-studio' && window.QrStudioUI && QrStudioUI.viewMode === 'create') {
        QrStudioUI.render();
      }
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    if (window.CompaniesData) CompaniesData.syncWithSupabase();
  }, 600);
});

window.CompaniesData = CompaniesData;
