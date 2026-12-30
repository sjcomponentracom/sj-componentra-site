-- SJ Componentra Private Limited - Complete Database Schema v4
CREATE TABLE IF NOT EXISTS categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  domain TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  category_slug TEXT REFERENCES categories(slug) ON DELETE CASCADE,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  short_description TEXT,
  specs TEXT,
  image_url TEXT,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS team_members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  department TEXT,
  bio TEXT,
  photo_url TEXT,
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS blogs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT,
  content TEXT,
  image_url TEXT,
  published_at DATE DEFAULT CURRENT_DATE
);

CREATE TABLE IF NOT EXISTS rfq_inquiries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  company TEXT,
  phone TEXT NOT NULL,
  email TEXT,
  category TEXT,
  message TEXT,
  attachment_url TEXT,
  status TEXT DEFAULT 'New',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS keepalive_log (
  id INT PRIMARY KEY DEFAULT 1,
  last_ping TIMESTAMPTZ DEFAULT now()
);

INSERT INTO keepalive_log (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

INSERT INTO site_settings (key, value) VALUES
  ('profile_pdf_url', '/company-profile.pdf'),
  ('line_card_pdf_url', '/line-card.pdf')
ON CONFLICT (key) DO NOTHING;

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE rfq_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE keepalive_log ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read categories" ON categories;
CREATE POLICY "Public read categories" ON categories FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public read products" ON products;
CREATE POLICY "Public read products" ON products FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public read team" ON team_members;
CREATE POLICY "Public read team" ON team_members FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public read blogs" ON blogs;
CREATE POLICY "Public read blogs" ON blogs FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public read settings" ON site_settings;
CREATE POLICY "Public read settings" ON site_settings FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public read keepalive" ON keepalive_log;
CREATE POLICY "Public read keepalive" ON keepalive_log FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public insert rfq" ON rfq_inquiries;
CREATE POLICY "Public insert rfq" ON rfq_inquiries FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Admin all categories" ON categories;
CREATE POLICY "Admin all categories" ON categories FOR ALL TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Admin all products" ON products;
CREATE POLICY "Admin all products" ON products FOR ALL TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Admin all team" ON team_members;
CREATE POLICY "Admin all team" ON team_members FOR ALL TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Admin all blogs" ON blogs;
CREATE POLICY "Admin all blogs" ON blogs FOR ALL TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Admin all rfq" ON rfq_inquiries;
CREATE POLICY "Admin all rfq" ON rfq_inquiries FOR ALL TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Admin all settings" ON site_settings;
CREATE POLICY "Admin all settings" ON site_settings FOR ALL TO authenticated USING (true) WITH CHECK (true);
