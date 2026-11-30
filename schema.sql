-- Run this once in Supabase > SQL Editor
create table if not exists settings(key text primary key, value text);
create table if not exists categories(id bigint generated always as identity primary key, name text not null, slug text unique, description text, image_url text, sort int default 0, visible boolean default true);
create table if not exists products(id bigint generated always as identity primary key, category_id bigint references categories(id) on delete set null, name text not null, description text, specs text, image_url text, sort int default 0, visible boolean default true, created_at timestamptz default now());
create table if not exists enquiries(id bigint generated always as identity primary key, created_at timestamptz default now(), name text, company text, phone text, email text, product text, quantity text, message text, file_url text, status text default 'New');
alter table settings enable row level security; alter table categories enable row level security; alter table products enable row level security; alter table enquiries enable row level security;
create policy "read settings" on settings for select using (true);
create policy "read categories" on categories for select using (visible or auth.role()='authenticated');
create policy "read products" on products for select using (visible or auth.role()='authenticated');
create policy "admin settings" on settings for all to authenticated using (true) with check (true);
create policy "admin categories" on categories for all to authenticated using (true) with check (true);
create policy "admin products" on products for all to authenticated using (true) with check (true);
create policy "admin enquiries" on enquiries for all to authenticated using (true) with check (true);
create policy "public can send enquiry" on enquiries for insert to anon with check (true);
insert into storage.buckets(id,name,public) values('media','media',true),('rfq','rfq',true) on conflict do nothing;
create policy "admin media write" on storage.objects for all to authenticated using (bucket_id='media') with check (bucket_id='media');
create policy "admin rfq read" on storage.objects for select to authenticated using (bucket_id='rfq');
create policy "public rfq upload" on storage.objects for insert to anon with check (bucket_id='rfq');
insert into categories(name,slug,description,sort) values
('Fasteners & Hardware','fasteners','Screws, bolts, nuts, washers and more',1),
('Rubber, Plastic & Sheet Metal','rubber-plastic-sheet-metal','Moulded, extruded and fabricated parts',2),
('EV & Battery Components','ev-battery','For 2W, 3W and 4W electric vehicles',3),
('Battery Insulation & Protection','battery-insulation','Thermal sheets, heat shields, cell insulators',4),
('Wires & Cables','wires-cables','Automotive, EV HV, multicore, appliance',5),
('Terminals, Connectors & Seals','terminals-connectors','JST, Molex, TE/AMP, Amphenol and more',6),
('Fuse Boxes, Fuses & Relays','fuses-relays','Fuses, relays, flashers, holders',7),
('Electrical Protection & Plastics','electrical-protection','Heat shrink, sleeving, spacers, ties',8),
('Wire Harness & Power Cords','harness-power-cords','EV, automotive and appliance harness',9),
('EV Busbar Solutions','ev-busbars','Aluminium, copper, flexible, cable busbars',10) on conflict do nothing;
