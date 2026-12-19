const FALLBACK_CATEGORIES = [
  { id: 1, domain: 'mechanical', name: 'Fasteners & Hardware', slug: 'fasteners', description: 'Screws, bolts, nuts, washers, rivets, anchors, clips, spacers, studs, weld screws & self-clinching fasteners.', image_url: 'img/cat-1.jpg' },
  { id: 2, domain: 'mechanical', name: 'Rubber, Plastic & Sheet Metal', slug: 'rubber-plastic-sheet-metal', description: 'Grommets, bushes, boots, custom moulded parts, PVC/silicone tubing, washers, springs & fabricated parts.', image_url: 'img/cat-2.jpg' },
  { id: 3, domain: 'ev', name: 'EV Components (2W, 3W & 4W)', slug: 'ev-battery', description: 'Instrument clusters, controllers, chargers, DC-DC converters, hub/mid-drive motors, GPS trackers, throttles & lighting.', image_url: 'img/cat-3.jpg' },
  { id: 4, domain: 'ev', name: 'EV Battery Components', slug: 'battery-insulation', description: 'Thermal insulation sheets, heat shields, cell insulators, BMS harnesses, enclosures, contactors & IP-rated cable glands.', image_url: 'img/cat-4.jpg' },
  { id: 5, domain: 'ev', name: 'EV Busbar Solutions', slug: 'ev-busbars', description: 'Aluminium, copper, flexible (laminated/braided), cable & NMC cell busbars, plus heat sink solutions.', image_url: 'img/cat-10.jpg' },
  { id: 6, domain: 'electrical', name: 'Wires & Cables', slug: 'wires-cables', description: 'Automotive, EV HV, multicore, shielded & appliance wires (PTFE, ETFE, silicone, XLPE; UL/IEC/IS 694).', image_url: 'img/cat-5.jpg' },
  { id: 7, domain: 'electrical', name: 'Terminals, Connectors & Seals', slug: 'terminals-connectors', description: 'Connectors, terminals, seals & EV charging sockets from Aptiv, Molex, TE, Amphenol, Yazaki & Sumitomo.', image_url: 'img/cat-6.jpg' },
  { id: 8, domain: 'electrical', name: 'Fuse Boxes, Fuses & Relays', slug: 'fuses-relays', description: 'Micro, mini, ATO/ATC & maxi fuses, automotive fuse boxes, inline holders, relays & flashers.', image_url: 'img/cat-7.jpg' },
  { id: 9, domain: 'electrical', name: 'Switches', slug: 'switches', description: 'Micro switches, rocker switches, push buttons, indicator lamps & emergency stop switches.', image_url: 'img/cat-8.jpg' },
  { id: 10, domain: 'electrical', name: 'Electrical Protection & Plastics', slug: 'electrical-protection', description: 'Busbar sleeves, heat shrink & dual-wall tubing, braided/fibreglass sleeving, spiral wraps, cable ties & spacers.', image_url: 'img/cat-8.jpg' },
  { id: 11, domain: 'electrical', name: 'Wire Harness & Power Cords', slug: 'harness-power-cords', description: 'EV LV/HV harness, automotive harness, home appliance harness & power/USB/HDMI cords with custom lengths.', image_url: 'img/cat-9.jpg' }
];

function inferDomain(slug = '', name = '') {
  const s = (slug + ' ' + name).toLowerCase();
  if (s.includes('fastener') || s.includes('rubber') || s.includes('sheet')) return 'mechanical';
  if (s.includes('ev') || s.includes('battery') || s.includes('busbar')) return 'ev';
  return 'electrical';
}

const sb = (window.supabase && window.SJ_CONFIG)
  ? window.supabase.createClient(window.SJ_CONFIG.url, window.SJ_CONFIG.key)
  : null;

let allCategories = [...FALLBACK_CATEGORIES];
let currentFilter = 'all';

function renderDropdown() {
  const dd = document.getElementById('nav-products-dropdown');
  const sel = document.getElementById('rfq-product-select');
  if (dd) {
    dd.innerHTML = allCategories.map(c =>
      `<a href="#products" onclick="openCategoryModal(${c.id})" class="block px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-amber-50 hover:text-amber-700 rounded-lg">${c.name}</a>`
    ).join('');
  }
  if (sel) {
    sel.innerHTML = `<option value="">Select Product Category</option>` +
      allCategories.map(c => `<option value="${c.name}">${c.name}</option>`).join('');
  }
}

function renderProducts() {
  const grid = document.getElementById('products-grid');
  const query = (document.getElementById('product-search')?.value || '').toLowerCase();
  const filtered = allCategories.filter(c => {
    const matchDomain = currentFilter === 'all' || c.domain === currentFilter;
    const matchSearch = !query || c.name.toLowerCase().includes(query) || (c.description || '').toLowerCase().includes(query);
    return matchDomain && matchSearch;
  });

  grid.innerHTML = filtered.map(c => `
    <div class="group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-lg transition flex flex-col">
      <div class="h-44 bg-slate-100 overflow-hidden relative flex items-center justify-center">
        <img src="${c.image_url || 'img/cat-1.jpg'}" alt="${c.name}" class="w-full h-full object-cover group-hover:scale-105 transition duration-300" onerror="this.style.display='none'; this.parentElement.innerHTML='<span class=\'text-slate-400 text-xs font-semibold\'>Add ${c.image_url || 'image'}</span>'">
        <span class="absolute top-3 left-3 bg-white/90 backdrop-blur text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full text-slate-800 border border-slate-200">
          ${c.domain === 'mechanical' ? 'Mechanical & Hardware' : c.domain === 'ev' ? 'EV & Battery' : 'Electrical'}
        </span>
      </div>
      <div class="p-5 flex-1 flex flex-col">
        <h3 class="font-bold text-slate-900 text-lg">${c.name}</h3>
        <p class="text-sm text-slate-600 mt-2 flex-1 leading-relaxed">${c.description || ''}</p>
        <div class="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
          <button onclick="openCategoryModal(${c.id})" class="text-sm font-bold text-amber-600 hover:text-amber-700">View Details &rarr;</button>
          <a href="#contact" onclick="preselectCategory('${c.name.replace(/'/g, "\'")}')" class="text-xs font-bold bg-slate-900 hover:bg-amber-400 hover:text-slate-900 text-white px-3 py-1.5 rounded-lg transition">Get Quote</a>
        </div>
      </div>
    </div>
  `).join('');
}

window.preselectCategory = function(name) {
  const sel = document.getElementById('rfq-product-select');
  if (sel) sel.value = name;
};

window.openCategoryModal = function(id) {
  const c = allCategories.find(x => x.id === id);
  if (!c) return;
  document.getElementById('modal-content').innerHTML = `
    <span class="text-xs font-bold uppercase tracking-wider text-amber-600">${c.domain}</span>
    <h3 class="text-2xl font-extrabold text-slate-900 mt-1">${c.name}</h3>
    <div class="w-full h-48 bg-slate-100 rounded-xl mt-4 overflow-hidden flex items-center justify-center">
      <img src="${c.image_url || 'img/cat-1.jpg'}" class="w-full h-full object-cover" onerror="this.style.display='none'">
    </div>
    <p class="text-sm text-slate-600 mt-4 leading-relaxed">${c.description || ''}</p>
    <div class="mt-6 flex gap-3">
      <a href="#contact" onclick="document.getElementById('product-modal').classList.add('hidden'); preselectCategory('${c.name.replace(/'/g, "\'")}')" class="flex-1 text-center bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold py-2.5 rounded-xl text-sm">Request Quote for This Category</a>
    </div>
  `;
  document.getElementById('product-modal').classList.remove('hidden');
};

async function loadFromSupabase() {
  if (!sb) return;
  try {
    const { data, error } = await sb.from('categories').select('*').eq('visible', true).order('sort');
    if (!error && data && data.length > 0) {
      allCategories = data.map(c => ({ ...c, domain: inferDomain(c.slug, c.name) }));
      if (!allCategories.some(c => c.slug === 'switches')) {
        allCategories.push(FALLBACK_CATEGORIES.find(c => c.slug === 'switches'));
      }
      renderDropdown();
      renderProducts();
    }
  } catch (e) {
    console.warn('Using fallback categories:', e);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();
  renderDropdown();
  renderProducts();
  loadFromSupabase();

  document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
    document.getElementById('mobile-menu').classList.toggle('hidden');
  });

  document.getElementById('close-modal')?.addEventListener('click', () => {
    document.getElementById('product-modal').classList.add('hidden');
  });

  document.getElementById('product-search')?.addEventListener('input', renderProducts);

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.remove('bg-slate-900', 'text-white');
        b.classList.add('bg-slate-100', 'text-slate-700');
      });
      btn.classList.add('bg-slate-900', 'text-white');
      btn.classList.remove('bg-slate-100', 'text-slate-700');
      currentFilter = btn.dataset.filter;
      renderProducts();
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
      console.error(err);
    } finally {
      btn.disabled = false;
      btn.textContent = 'Submit RFQ';
    }
  });
});
