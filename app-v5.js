const HERO_SLIDES = [
  { url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80', caption: 'EV & Automotive Component Manufacturing' },
  { url: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=1200&q=80', caption: 'Precision Fasteners & Hardware Supply' },
  { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80', caption: 'Wires, Connectors & Electrical Protection' },
  { url: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80', caption: 'Reliable B2B Sourcing & Dispatch' }
];

let heroIdx = 0;
function updateHeroSlide() {
  const img = document.getElementById('hero-slide-img');
  const cap = document.getElementById('hero-slide-caption');
  if (img && cap) {
    img.src = HERO_SLIDES[heroIdx].url;
    cap.textContent = HERO_SLIDES[heroIdx].caption;
  }
}
window.nextHeroSlide = function() { heroIdx = (heroIdx + 1) % HERO_SLIDES.length; updateHeroSlide(); };
window.prevHeroSlide = function() { heroIdx = (heroIdx - 1 + HERO_SLIDES.length) % HERO_SLIDES.length; updateHeroSlide(); };

const sb = (window.supabase && window.SJ_CONFIG) ? window.supabase.createClient(window.SJ_CONFIG.url, window.SJ_CONFIG.key) : null;
let catalog = (window.SJ_CATALOG || []).slice();
let activeCategoryId = null;
let currentFilter = 'all';

function inferDomain(slug, name) {
  const s = ((slug || '') + ' ' + (name || '')).toLowerCase();
  if (s.includes('fastener') || s.includes('rubber') || s.includes('sheet')) return 'mechanical';
  if (s.includes('ev') || s.includes('battery') || s.includes('busbar')) return 'ev';
  return 'electrical';
}

async function syncSupabase() {
  if (!sb) return;
  try {
    const resCats = await sb.from('categories').select('*').eq('visible', true).order('sort');
    const resProds = await sb.from('products').select('*').eq('visible', true).order('sort');
    const dbCats = resCats.data;
    const dbProds = resProds.data || [];
    if (dbCats && dbCats.length) {
      catalog = dbCats.map(function(c) {
        const local = catalog.find(function(x) {
          return x.slug === c.slug ||
            x.name.toLowerCase() === c.name.toLowerCase() ||
            ((x.slug || '').includes('switch') && ((c.slug || '') + ' ' + (c.name || '')).toLowerCase().includes('switch'));
        });
        const liveItems = dbProds.filter(function(p) { return p.category_id === c.id; }).map(function(p) {
          return {
            id: p.id,
            name: p.name,
            spec: p.specs || p.description || 'Standard & custom supply',
            description: p.description || '',
            images: [p.image_url, p.image_url_2, p.image_url_3].filter(Boolean),
            features: p.features || ''
          };
        });
        return {
          id: c.id,
          domain: inferDomain(c.slug, c.name),
          name: c.name,
          slug: c.slug,
          image_url: c.image_url || (local ? local.image_url : 'img/cat-1.jpg'),
          description: c.description || (local ? local.description : ''),
          items: liveItems.length ? liveItems : (local ? local.items : [])
        };
      });
      renderProductsGrid();
      renderProductDetailPage();
      populateRfqSelect();
    }
  } catch (e) {
    console.warn('Supabase sync skipped, using fallback:', e);
  }
}

window.openCat = function(id) {
  activeCategoryId = id;
  renderProductsGrid();
  const el = document.getElementById('products');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

function renderProductsGrid() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;
  const bc = document.getElementById('category-breadcrumb');
  const fl = document.getElementById('domain-filters');
  const hd = document.getElementById('products-heading');
  const sub = document.getElementById('products-subtext');
  const badge = document.getElementById('active-category-badge');
  const q = (document.getElementById('product-search') ? document.getElementById('product-search').value : '').toLowerCase().trim();

  if (activeCategoryId !== null) {
    const cat = catalog.find(function(c) { return String(c.id) === String(activeCategoryId); });
    if (!cat) { activeCategoryId = null; return renderProductsGrid(); }
    if (bc) bc.classList.remove('hidden');
    if (fl) fl.classList.add('hidden');
    if (hd) hd.textContent = cat.name;
    if (sub) sub.textContent = cat.description;
    if (badge) badge.textContent = cat.items.length + ' Products';

    const items = cat.items.filter(function(it) {
      return !q || it.name.toLowerCase().includes(q) || (it.spec || '').toLowerCase().includes(q);
    });
    grid.innerHTML = items.map(function(it) {
      const thumb = (it.images && it.images[0]) || it.image_url || cat.image_url;
      return '<a href="product-detail.html?cat=' + cat.id + '&prod=' + encodeURIComponent(it.id || it.name) + '" class="card-lift bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">' +
        '<div class="h-44 bg-slate-50 flex items-center justify-center p-2 border-b border-slate-100">' +
        '<img src="' + thumb + '" alt="' + it.name + '" class="w-full h-full object-contain rounded-lg" onerror="this.style.display=\'none\'">' +
        '</div>' +
        '<div class="p-5 flex-1 flex flex-col">' +
        '<h3 class="font-bold text-navy text-lg">' + it.name + '</h3>' +
        '<p class="text-sm text-slate-600 mt-1.5 flex-1">' + (it.spec || '') + '</p>' +
        '<div class="mt-4 pt-3 border-t border-slate-100 text-xs font-bold text-electric flex justify-between"><span>View Gallery &amp; Specs</span><span>&rarr;</span></div>' +
        '</div></a>';
    }).join('');
    if (window.lucide) lucide.createIcons();
    return;
  }

  if (bc) bc.classList.add('hidden');
  if (fl) fl.classList.remove('hidden');
  if (hd) hd.textContent = 'A Complete Range. One Reliable Source.';
  const filtered = catalog.filter(function(c) {
    return (currentFilter === 'all' || c.domain === currentFilter) && (!q || c.name.toLowerCase().includes(q));
  });
  grid.innerHTML = filtered.map(function(c) {
    return '<div onclick="openCat(' + c.id + ')" class="cursor-pointer card-lift bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">' +
      '<div class="h-44 bg-slate-100 relative overflow-hidden">' +
      '<img src="' + c.image_url + '" alt="' + c.name + '" class="w-full h-full object-cover" onerror="this.style.display=\'none\'">' +
      '<span class="absolute bottom-3 right-3 bg-navy/90 text-amber-400 text-[11px] font-bold px-2.5 py-1 rounded-full">' + c.items.length + ' Products</span>' +
      '</div>' +
      '<div class="p-5 flex-1 flex flex-col">' +
      '<h3 class="font-bold text-navy text-lg">' + c.name + '</h3>' +
      '<p class="text-sm text-slate-600 mt-1.5 flex-1">' + c.description + '</p>' +
      '<div class="mt-4 pt-3 border-t border-slate-100 text-sm font-bold text-electric flex justify-between"><span>View All Products</span><span>&rarr;</span></div>' +
      '</div></div>';
  }).join('');
}

function renderProductDetailPage() {
  const root = document.getElementById('product-detail-root');
  if (!root || !catalog.length) return;
  const params = new URLSearchParams(location.search);
  const catId = params.get('cat');
  const prodKey = params.get('prod');
  const cat = catalog.find(function(c) { return String(c.id) === String(catId); }) || catalog[0];
  const prod = cat.items.find(function(p) { return String(p.id) === prodKey || p.name === prodKey; }) || cat.items[0];
  const imgs = (prod.images && prod.images.length) ? prod.images : [prod.image_url || cat.image_url || 'img/cat-1.jpg'];
  const defaultFeatures = 'Drawing & sample-based sourcing\nOEM customization supported\nQuality-focused supply & test reports where applicable\nPrototype to bulk volume support';
  const featItems = (prod.features || defaultFeatures).split('\n').filter(Boolean).map(function(x) { return '<li>' + x + '</li>'; }).join('');

  root.innerHTML =
    '<section class="bg-gradient-to-r from-navy to-royal text-white py-14"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">' +
    '<div class="text-xs font-semibold text-slate-300 mb-3"><a href="products.html" class="hover:text-white">Products</a> &gt; <a href="products.html?cat=' + cat.id + '" class="hover:text-white">' + cat.name + '</a> &gt; <span class="text-amber-400">' + prod.name + '</span></div>' +
    '<h1 class="text-3xl sm:text-5xl font-extrabold">' + prod.name + '</h1></div></section>' +
    '<section class="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">' +
    '<div class="lg:col-span-6 space-y-4">' +
    '<div class="bg-white border border-slate-200 rounded-3xl p-4 shadow-sm h-80 sm:h-96 flex items-center justify-center">' +
    '<img id="detail-main-img" src="' + imgs[0] + '" alt="' + prod.name + '" class="w-full h-full object-contain rounded-2xl fade-in">' +
    '</div><div class="flex gap-3 overflow-x-auto">' +
    imgs.map(function(src) { return '<button type="button" onclick="document.getElementById(\'detail-main-img\').src=\'' + src + '\'" class="w-20 h-20 rounded-xl border border-slate-200 bg-white p-1 shrink-0 hover:border-electric"><img src="' + src + '" class="w-full h-full object-contain rounded-lg"></button>'; }).join('') +
    '</div></div>' +
    '<div class="lg:col-span-6 space-y-6">' +
    '<div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"><h2 class="text-xl font-extrabold text-navy">Product Overview &amp; Key Specifications</h2><p class="text-slate-600 text-sm leading-relaxed mt-3">' + (prod.description || prod.spec || '') + '</p><div class="mt-4 p-4 bg-[#F6F8FC] rounded-xl text-sm text-navy font-semibold">' + (prod.spec || 'Available in custom grades, materials & finishes.') + '</div></div>' +
    '<div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"><h3 class="text-lg font-extrabold text-navy mb-2">Key Features &amp; Customisation</h3><ul class="text-sm text-slate-600 space-y-1.5 list-disc list-inside">' + featItems + '</ul></div>' +
    '<a href="contact.html?prod=' + encodeURIComponent(cat.name + ' - ' + prod.name) + '" class="inline-flex items-center justify-center w-full bg-amber-400 hover:bg-amber-500 text-navy font-extrabold py-3.5 rounded-xl shadow transition">Request Quote for ' + prod.name + ' &rarr;</a>' +
    '</div></section>';
}

function populateRfqSelect() {
  const sel = document.getElementById('rfq-product-select');
  if (!sel) return;
  sel.innerHTML = '<option value="">Select Product / Category</option>' + catalog.map(function(c) { return '<option value="' + c.name + '">' + c.name + '</option>'; }).join('');
  const prod = new URLSearchParams(location.search).get('prod');
  if (prod) sel.add(new Option(prod, prod, true, true));
}

document.addEventListener('DOMContentLoaded', function() {
  if (window.lucide) lucide.createIcons();
  if (document.getElementById('hero-slide-img')) setInterval(window.nextHeroSlide, 4500);
  const urlCat = new URLSearchParams(location.search).get('cat');
  if (urlCat) activeCategoryId = urlCat;

  renderProductsGrid();
  renderProductDetailPage();
  populateRfqSelect();
  syncSupabase();

  const mobBtn = document.getElementById('mobile-menu-btn');
  if (mobBtn) mobBtn.addEventListener('click', function() { document.getElementById('mobile-menu').classList.toggle('hidden'); });
  const backBtn = document.getElementById('back-to-categories');
  if (backBtn) backBtn.addEventListener('click', function() { activeCategoryId = null; renderProductsGrid(); });
  const searchEl = document.getElementById('product-search');
  if (searchEl) searchEl.addEventListener('input', renderProductsGrid);

  document.querySelectorAll('.filter-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.filter-btn').forEach(function(b) {
        b.className = 'filter-btn px-4 py-2 rounded-xl text-sm font-bold bg-white border border-slate-200 text-slate-700';
      });
      btn.className = 'filter-btn px-4 py-2 rounded-xl text-sm font-bold bg-navy text-white';
      currentFilter = btn.dataset.filter;
      renderProductsGrid();
    });
  });

  const rfqForm = document.getElementById('rfq-form');
  if (rfqForm) {
    rfqForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      const btn = document.getElementById('rfq-submit-btn');
      const status = document.getElementById('rfq-status');
      btn.disabled = true; btn.textContent = 'Submitting...';
      try {
        let file_url = null;
        const f = rfqForm.file.files[0];
        if (f && sb) {
          const path = Date.now() + '-' + f.name.replace(/[^a-zA-Z0-9._-]/g, '_');
          const up = await sb.storage.from('rfq').upload(path, f);
          if (!up.error) file_url = sb.storage.from('rfq').getPublicUrl(path).data.publicUrl;
        }
        if (sb) {
          const ins = await sb.from('enquiries').insert([{
            name: rfqForm.name.value, company: rfqForm.company.value, phone: rfqForm.phone.value,
            email: rfqForm.email.value, product: rfqForm.product.value, quantity: rfqForm.quantity.value,
            message: rfqForm.message.value, file_url: file_url
          }]);
          if (ins.error) throw ins.error;
        }
        status.className = 'mt-4 p-3 rounded-lg text-sm font-semibold bg-emerald-50 text-emerald-800';
        status.textContent = 'Thank you! Your RFQ has been submitted.';
        rfqForm.reset();
      } catch (err) {
        status.className = 'mt-4 p-3 rounded-lg text-sm font-semibold bg-red-50 text-red-700';
        status.textContent = 'Could not submit right now. Please WhatsApp or email us.';
      } finally {
        btn.disabled = false; btn.textContent = 'Submit RFQ';
      }
    });
  }
});
