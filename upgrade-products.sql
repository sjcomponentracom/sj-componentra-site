-- Run this once in Supabase > SQL Editor to support 1-3 images & rich specs per product
alter table products add column if not exists image_url_2 text;
alter table products add column if not exists image_url_3 text;
alter table products add column if not exists features text;
alter table products add column if not exists applications text;

-- Optional: Clean up duplicate "Switches" category if "Switches & Indicators" already exists
-- delete from categories where slug = 'switches' and exists (select 1 from categories where slug ilike '%switch%' and slug <> 'switches');
