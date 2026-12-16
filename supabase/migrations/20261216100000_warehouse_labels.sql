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
  using (is_active = true);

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
  with check (true);

drop policy if exists "Authenticated users can read label print logs" on public.warehouse_label_print_logs;
create policy "Authenticated users can read label print logs"
  on public.warehouse_label_print_logs
  for select
  to authenticated
  using (true);
