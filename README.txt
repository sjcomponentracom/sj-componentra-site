SJ COMPONENTRA WEBSITE - SETUP (no coding, no build step)
1. SUPABASE: supabase.com > New project (region: Mumbai). Open SQL Editor, paste all of schema.sql, click Run.
2. ADMIN LOGIN: Authentication > Users > Add user (your email + password, tick Auto Confirm). Then Authentication > Sign In / Providers > turn OFF "Allow new users to sign up".
3. CONFIG: Project Settings > API. Copy Project URL and the public (anon/publishable) key into config.js. NEVER paste the secret/service_role key.
4. GITHUB: create a repository, upload ALL files of this folder (drag and drop).
5. CLOUDFLARE: Workers & Pages > Create > Pages > Connect to Git > pick the repo. Framework: None. Build command: leave empty. Output directory: /  (root). Deploy.
6. DOMAIN: Pages project > Custom domains > add sjcomponentra.com (copy email MX records to Cloudflare DNS first).
7. ADMIN PANEL: open yoursite/admin.html and log in. Edit texts, categories, products, photos and enquiries there. Changes go live instantly.
Enquiries from the Quote form are saved in Admin > Enquiries. Customers can also send the same details on WhatsApp.
