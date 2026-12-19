-- Run once in Supabase > SQL Editor for 1-3 images & rich specs per product
alter table products add column if not exists image_url_2 text;
alter table products add column if not exists image_url_3 text;
alter table products add column if not exists features text;
alter table products add column if not exists applications text;
