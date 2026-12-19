(async function() {
  if (!window.supabase || !window.SJ_CONFIG) return;
  const sb = window.supabase.createClient(window.SJ_CONFIG.url, window.SJ_CONFIG.key);
  try {
    const res = await sb.from('settings').select('*');
    if (res.error || !res.data || !res.data.length) return;
    const map = {};
    res.data.forEach(function(r) { map[r.key] = r.value; });

    document.querySelectorAll('[data-cms]').forEach(function(el) {
      const k = el.getAttribute('data-cms');
      if (map[k]) el.textContent = map[k];
    });
  } catch (e) { console.warn('CMS live load skipped:', e); }
})();
