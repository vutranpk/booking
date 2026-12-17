-- Warehouse Label Printing System (100x150mm Templates + Public Share Token)
-- Ready for Supabase deployment when going live; local mode uses localStorage fallback automatically.

create table if not exists public.warehouse_label_templates (
  id uuid primary key default gen_random_uuid(),
  sku_code text not null default '',
  product_name_vi text not null,
  product_name_en text not null default '',
  net_weight text not null default '',
  ingredients_title text not null default 'Sản phẩm bên trong bao gồm',
  ingredients_items jsonb not null default '[]'::jsonb,
  distributor_label text not null default 'Phân Phối Bởi',
  distributor_name text not null default 'CÔNG TY CỔ PHẦN HÀNG TIÊU DÙNG PHÚC SINH',
  distributor_address text not null default 'Số 61 Đường 41, P. Khánh Hội, TP. Hồ Chí Minh, Việt Nam',
  manufacturer_label text not null default 'Sản Xuất & Đóng Gói Tại',
  manufacturer_name text not null default 'CÔNG TY CỔ PHẦN CÀ PHÊ PHÚC SINH',
  manufacturer_address text not null default 'Số 116 Quốc lộ 13, Khu phố Long Hưng, P. Bến Cát, TP. Hồ Chí Minh, Việt Nam',
  storage_note text not null default 'Bảo quản nơi khô mát tránh ánh nắng\nThông tin sản phẩm chi tiết, NSX, HSD xem trên bao bì của mỗi sản phẩm bên trong.\nKhông dùng sản phẩm hết hạn sử dụng.',
  declaration_number text not null default '',
  allow_edit_declaration boolean not null default true,
  shelf_life_months integer not null default 24,
  default_mfd text not null default '',
  default_exp text not null default '',
  qr_url text not null default 'https://kcoffee.vn',
  qr_caption text not null default 'KCOFFEE.VN / K COFFEE APP',
  ean13_code text not null default '',
  page_width_mm numeric not null default 100,
  page_height_mm numeric not null default 150,
  box_width_mm numeric not null default 60,
  barcode_width_mm numeric not null default 60,
  barcode_height_mm numeric not null default 35,
  share_token text not null unique,
  is_active boolean not null default true,
  created_by text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_warehouse_label_templates_token
  on public.warehouse_label_templates (share_token);

create table if not exists public.warehouse_label_print_logs (
  id uuid primary key default gen_random_uuid(),
  template_id uuid references public.warehouse_label_templates(id) on delete cascade,
  declaration_number text,
  mfd_value text,
  exp_value text,
  copies integer not null default 1,
  printed_at timestamptz not null default now()
);

alter table public.warehouse_label_templates enable row level security;
alter table public.warehouse_label_print_logs enable row level security;

-- Public read only for active shared label links (filtered by share_token in client query)
drop policy if exists "Public can read active label templates" on public.warehouse_label_templates;
create policy "Public can read active label templates"
  on public.warehouse_label_templates
  for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "Authenticated users can read all label templates" on public.warehouse_label_templates;
create policy "Authenticated users can read all label templates"
  on public.warehouse_label_templates
  for select
  to authenticated
  using (true);

-- Authenticated admin users can manage all templates
drop policy if exists "Authenticated users can manage label templates" on public.warehouse_label_templates;
create policy "Authenticated users can manage label templates"
  on public.warehouse_label_templates
  for all
  to authenticated
  using (true)
  with check (true);

-- Public print log insert when printing via share link
drop policy if exists "Anyone can insert label print logs" on public.warehouse_label_print_logs;
create policy "Anyone can insert label print logs"
  on public.warehouse_label_print_logs
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Authenticated users can read label print logs" on public.warehouse_label_print_logs;
create policy "Authenticated users can read label print logs"
  on public.warehouse_label_print_logs
  for select
  to authenticated
  using (true);

-- Seed real template data: K COFFEE HỘP NGHỆ THUẬT / K COFFEE ART BOX
insert into public.warehouse_label_templates (
  sku_code,
  product_name_vi,
  product_name_en,
  net_weight,
  ingredients_title,
  ingredients_items,
  distributor_label,
  distributor_name,
  distributor_address,
  manufacturer_label,
  manufacturer_name,
  manufacturer_address,
  storage_note,
  declaration_number,
  allow_edit_declaration,
  shelf_life_months,
  default_mfd,
  default_exp,
  qr_url,
  qr_caption,
  ean13_code,
  page_width_mm,
  page_height_mm,
  box_width_mm,
  barcode_width_mm,
  barcode_height_mm,
  share_token,
  is_active
) values (
  'KC-ART-BOX-624G',
  'K COFFEE HỘP NGHỆ THUẬT',
  'K COFFEE ART BOX',
  'KHỐI LƯỢNG TỊNH: 624 g',
  'Sản phẩm bên trong bao gồm',
  '["1. Cà Phê K Rang Xay 1 227 g", "2. Cà Phê K Rang Xay 2 227 g", "3. Cà Phê Sữa Hoà Tan 3 Trong 1 Delight 17 g x 10 gói", "4. Phin Nhôm"]'::jsonb,
  'Phân Phối Bởi',
  'CÔNG TY CỔ PHẦN HÀNG TIÊU DÙNG PHÚC SINH',
  'Số 61 Đường 41, P. Khánh Hội, TP. Hồ Chí Minh, Việt Nam',
  'Sản Xuất & Đóng Gói Tại',
  'CÔNG TY CỔ PHẦN CÀ PHÊ PHÚC SINH',
  'Số 116 Quốc lộ 13, Khu phố Long Hưng, P. Bến Cát, TP. Hồ Chí Minh, Việt Nam',
  E'Bảo quản nơi khô mát tránh ánh nắng\nThông tin sản phẩm chi tiết, NSX, HSD\nxem trên bao bì của mỗi sản phẩm bên trong.\nKhông dùng sản phẩm hết hạn sử dụng.',
  '043/PS/2023',
  true,
  24,
  '2026-12-10',
  '2028-12-09',
  'https://kcoffee.vn',
  'KCOFFEE.VN / K COFFEE APP',
  '8936109122218',
  100,
  150,
  60,
  60,
  35,
  'kc-art-box-2026',
  true
)
on conflict (share_token) do update set
  sku_code = excluded.sku_code,
  product_name_vi = excluded.product_name_vi,
  product_name_en = excluded.product_name_en,
  net_weight = excluded.net_weight,
  ingredients_title = excluded.ingredients_title,
  ingredients_items = excluded.ingredients_items,
  distributor_label = excluded.distributor_label,
  distributor_name = excluded.distributor_name,
  distributor_address = excluded.distributor_address,
  manufacturer_label = excluded.manufacturer_label,
  manufacturer_name = excluded.manufacturer_name,
  manufacturer_address = excluded.manufacturer_address,
  storage_note = excluded.storage_note,
  declaration_number = excluded.declaration_number,
  allow_edit_declaration = excluded.allow_edit_declaration,
  shelf_life_months = excluded.shelf_life_months,
  default_mfd = excluded.default_mfd,
  default_exp = excluded.default_exp,
  qr_url = excluded.qr_url,
  qr_caption = excluded.qr_caption,
  ean13_code = excluded.ean13_code,
  page_width_mm = excluded.page_width_mm,
  page_height_mm = excluded.page_height_mm,
  box_width_mm = excluded.box_width_mm,
  barcode_width_mm = excluded.barcode_width_mm,
  barcode_height_mm = excluded.barcode_height_mm,
  is_active = excluded.is_active,
  updated_at = now();
