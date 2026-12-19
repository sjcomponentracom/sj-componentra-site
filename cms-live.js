(async function() {
  if (!window.supabase || !window.SJ_CONFIG) return;
  const sb = window.supabase.createClient(window.SJ_CONFIG.url, window.SJ_CONFIG.key);
  try {
    const res = await sb.from('settings').select('*');
    if (res.error || !res.data || !res.data.length) return;
    const map = {};
    res.data.forEach(function(r) { map[r.key] = r.value; });

    // 1. Update text headings/fields with [data-cms]
    document.querySelectorAll('[data-cms]').forEach(function(el) {
      const k = el.getAttribute('data-cms');
      if (map[k]) el.textContent = map[k];
    });

    // 2. Update Team Members photos, names & roles dynamically
    if (map['team_members']) {
      const members = JSON.parse(map['team_members']);
      if (Array.isArray(members) && members.length) {
        const imgs = document.querySelectorAll('img[src*="team-"], img[alt*="Soniya"], img[alt*="Ruchi"], img[alt*="Arjoo"]');
        members.forEach(function(m, idx) {
          if (imgs[idx] && m.photo) {
            imgs[idx].src = m.photo;
            imgs[idx].style.display = 'block';
            if (m.name) imgs[idx].alt = m.name;
            const card = imgs[idx].closest('div.text-center, .card-lift');
            if (card) {
              const nameEl = card.querySelector('.font-bold.text-navy');
              const roleEl = card.querySelector('.text-xs.text-slate-500');
              if (nameEl && m.name) nameEl.textContent = m.name;
              if (roleEl && m.role) roleEl.textContent = m.role;
            }
          }
        });
      }
    }
  } catch (e) {
    console.warn('CMS live load skipped:', e);
  }
})();
