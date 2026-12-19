let activeCategoryId = null;
let currentFilter = 'all';

const sb = (window.supabase && window.SJ_CONFIG)
  ? window.supabase.createClient(window.SJ_CONFIG.url, window.SJ_CONFIG.key)
  : null;

let catalog = [...(window.SJ_CATALOG || [])];

function inferDomain(slug = '', name = '') {
  const s = (slug + ' ' + name).toLowerCase();
  if (s.includes('fastener') || s.includes('rubber') || s.includes('sheet')) return 'mechanical';
  if (s.includes('ev') || s.includes('battery') || s.includes('busbar')) return 'ev';
  return 'electrical';
}

function attach3DTilt() {
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.onmousemove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-4px)`;
    };
    card.onmouseleave = () => { card.style.transform = ''; };
  });
}

async function syncWithSupabase() {
  if (!sb) return;
  try {
    const [{ data: dbCats }, { data: dbProds }] = await Promise.all([
      sb.from('categories').select('*').eq('visible', true).order('sort'),
      sb.from('products').select('*').eq('visible', true).order('sort')
    ]);
    if (dbCats && dbCats.length > 0) {
      const merged = dbCats.map(c => {
        const local = catalog.find(x => x.slug === c.slug || x.name.toLowerCase() === c.name.toLowerCase());
        const liveItems = (dbProds || []).filter(p => p.category_id === c.id).map(p => ({
          name: p.name,
          spec: p.specs || p.description || 'Standard & custom supply',
          image_url: p.image_url || null
        }));
        return {
          id: c.id,
          domain: inferDomain(c.slug, c.name),
          name: c.name,
          slug: c.slug,
          image_url: c.image_url || local?.image_url || 'img/cat-1.jpg',
          description: c.description || local?.description || '',
          items: liveItems.length > 0 ? liveItems : (local?.items || [])
        };
      });
      if (!merged.some(x => (x.slug || '').includes('switch'))) {
        const sw = (window.SJ_CATALOG || []).find(x => x.slug === 'switches');
        if (sw) merged.push(sw);
      }
      catalog = merged;
      renderDropdown();
      renderView();
    }
  } catch (e) {
    console.warn('Supabase sync skipped, using local catalog:', e);
  }
}

function renderDropdown() {
  const dd = document.getElementById('nav-products-dropdown');
  const sel = document.getElementById('rfq-product-select');
  if (dd) {
    dd.innerHTML = catalog.map(c =>
      `<a href="#products" onclick="openCategory(${c.id})" class="flex items-center justify-between px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:text-electric rounded-lg">
        <span>${c.name}</span>
        <span class="text-[10px] text-slate-400">${c.items.length}</span>
      </a>`
    ).join('');
  }
  if (sel) {
    sel.innerHTML = `<option value="">Select Product / Category</option>` +
      catalog.map(c => `<option value="${c.name}">${c.name}</option>`).join('');
  }
}

window.openCategory = function(id) {
  activeCategoryId = id;
  renderView();
  document.getElementById('products').scrollIntoView({ behavior: 'smooth', block: 'start' });
};

window.closeCategory = function() {
  activeCategoryId = null;
  document.getElementById('product-search').value = '';
  renderView();
};

window.preselectProduct = function(name) {
  const sel = document.getElementById('rfq-product-select');
  if (sel) {
    const opt = Array.from(sel.options).find(o => o.value === name);
    if (!opt) sel.add(new Option(name, name, true, true));
    else sel.value = name;
  }
};

function renderView() {
  const grid = document.getElementById('products-grid');
  const breadcrumb = document.getElementById('category-breadcrumb');
  const filters = document.getElementById('domain-filters');
  const heading = document.getElementById('products-heading');
  const subtext = document.getElementById('products-subtext');
  const badge = document.getElementById('active-category-badge');
  const query = (document.getElementById('product-search')?.value || '').toLowerCase().trim();

  if (activeCategoryId !== null) {
    const cat = catalog.find(c => c.id === activeCategoryId);
    if (!cat) { activeCategoryId = null; return renderView(); }
    breadcrumb.classList.remove('hidden');
    filters.classList.add('hidden');
    heading.textContent = cat.name;
    subtext.textContent = cat.description;
    badge.textContent = `${cat.items.length} Products`;

    const items = cat.items.filter(it =>
      !query || it.name.toLowerCase().includes(query) || (it.spec || '').toLowerCase().includes(query)
    );

    grid.innerHTML = items.map((it, idx) => `
      <div class="tilt-card bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
        ${it.image_url ? `
          <div class="h-44 bg-gradient-to-br from-slate-50 to-blue-50/40 flex items-center justify-center p-2 border-b border-slate-100">
            <img src="${it.image_url}" alt="${it.name}" class="w-full h-full object-contain rounded-lg" onerror="this.parentElement.style.display='none'">
          </div>` : ''}
        <div class="p-6 flex-1 flex flex-col">
          <div class="flex items-start justify-between gap-3">
            <span class="text-[11px] font-extrabold text-electric bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-full">${String(idx + 1).padStart(2, '0')}</span>
            <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400">${cat.name}</span>
          </div>
          <h3 class="font-bold text-navy text-lg mt-4">${it.name}</h3>
          <p class="text-sm text-slate-600 mt-2 flex-1 leading-relaxed">${it.spec || ''}</p>
          <div class="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
            <span class="text-xs font-semibold text-slate-500">Custom &amp; Standard</span>
            <a href="#contact" onclick="preselectProduct('${cat.name.replace(/'/g, "\'")} - ${it.name.replace(/'/g, "\'")}')" class="text-xs font-bold bg-navy hover:bg-electric text-white px-3.5 py-2 rounded-lg transition">Get Quote &rarr;</a>
          </div>
        </div>
      </div>
    `).join('') || `<div class="col-span-full text-center py-12 text-slate-500">No products match "${query}".</div>`;

    attach3DTilt();
    if (window.lucide) lucide.createIcons();
    return;
  }

  breadcrumb.classList.add('hidden');
  filters.classList.remove('hidden');
  heading.textContent = 'A Complete Range. One Reliable Source.';
  subtext.textContent = 'Click any category card below to browse every product inside it.';

  const filteredCats = catalog.filter(c => {
    const matchDomain = currentFilter === 'all' || c.domain === currentFilter;
    const matchSearch = !query ||
      c.name.toLowerCase().includes(query) ||
      (c.description || '').toLowerCase().includes(query) ||
      c.items.some(i => i.name.toLowerCase().includes(query) || (i.spec || '').toLowerCase().includes(query));
    return matchDomain && matchSearch;
  });

  grid.innerHTML = filteredCats.map(c => `
    <div onclick="openCategory(${c.id})" class="tilt-card cursor-pointer group bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
      <div class="h-44 bg-gradient-to-br from-slate-100 to-blue-50 overflow-hidden relative flex items-center justify-center">
        <img src="${c.image_url}" alt="${c.name}" class="w-full h-full object-cover group-hover:scale-105 transition duration-300" onerror="this.style.display='none'; this.parentElement.innerHTML='<span class=\'text-slate-400 text-xs font-semibold\'>${c.name}</span>'">
        <span class="absolute top-3 left-3 bg-white/95 backdrop-blur text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full text-navy border border-slate-200 shadow-sm">
          ${c.domain === 'mechanical' ? 'Mechanical & Hardware' : c.domain === 'ev' ? 'EV & Battery' : 'Electrical'}
        </span>
        <span class="absolute bottom-3 right-3 bg-navy/90 text-amber-400 text-[11px] font-bold px-2.5 py-1 rounded-full shadow">
          ${c.items.length} Products
        </span>
      </div>
      <div class="p-5 flex-1 flex flex-col">
        <h3 class="font-bold text-navy text-lg group-hover:text-electric transition">${c.name}</h3>
        <p class="text-sm text-slate-600 mt-1.5 flex-1 leading-relaxed">${c.description}</p>
        <div class="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between text-sm font-bold text-electric">
          <span>View All Products</span>
          <span class="group-hover:translate-x-1 transition">&rarr;</span>
        </div>
      </div>
    </div>
  `).join('');

  attach3DTilt();
}

document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) lucide.createIcons();
  renderDropdown();
  renderView();
  syncWithSupabase();

  document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
    document.getElementById('mobile-menu').classList.toggle('hidden');
  });
  document.getElementById('back-to-categories')?.addEventListener('click', closeCategory);
  document.getElementById('product-search')?.addEventListener('input', renderView);

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.remove('bg-navy', 'text-white', 'shadow-sm');
        b.classList.add('bg-white', 'text-slate-700', 'border', 'border-slate-200');
      });
      btn.classList.add('bg-navy', 'text-white', 'shadow-sm');
      btn.classList.remove('bg-white', 'text-slate-700', 'border', 'border-slate-200');
      currentFilter = btn.dataset.filter;
      renderView();
    });
  });

  document.getElementById('rfq-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.target;
    const btn = document.getElementById('rfq-submit-btn');
    const status = document.getElementById('rfq-status');
    btn.disabled = true;
    btn.textContent = 'Submitting...';

    try {
      let file_url = null;
      const fileInput = form.file.files[0];
      if (fileInput && sb) {
        const path = `${Date.now()}-${fileInput.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
        const { error: upErr } = await sb.storage.from('rfq').upload(path, fileInput);
        if (!upErr) {
          const { data: pub } = sb.storage.from('rfq').getPublicUrl(path);
          file_url = pub?.publicUrl || path;
        }
      }

      const payload = {
        name: form.name.value,
        company: form.company.value,
        phone: form.phone.value,
        email: form.email.value,
        product: form.product.value,
        quantity: form.quantity.value,
        message: form.message.value,
        file_url
      };

      if (sb) {
        const { error } = await sb.from('enquiries').insert([payload]);
        if (error) throw error;
      }

      status.className = 'mt-4 p-3 rounded-lg text-sm font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200';
      status.textContent = 'Thank you! Your RFQ has been submitted. Our team will reach out shortly.';
      form.reset();
    } catch (err) {
      status.className = 'mt-4 p-3 rounded-lg text-sm font-semibold bg-red-50 text-red-700 border border-red-200';
      status.textContent = 'Could not submit right now. Please WhatsApp or email us directly.';
    } finally {
      btn.disabled = false;
      btn.textContent = 'Submit RFQ';
    }
  });
});
