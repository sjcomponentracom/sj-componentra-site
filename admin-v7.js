const sb = supabase.createClient(window.SJ_CONFIG.url, window.SJ_CONFIG.key);
let adminCats = [], adminProds = [], adminEnqs = [];
let teamMembers = [
  { name: "Soniya Chaudhary", role: "Sourcing Department", photo: "img/team-soniya.jpg" },
  { name: "Ruchi Chauhan", role: "Sales & Marketing Department", photo: "img/team-ruchi.jpg" },
  { name: "Arjoo Chaudhary", role: "HR & Admin Department", photo: "img/team-arjoo.jpg" }
];

const DEFAULT_MENU = JSON.stringify([
  { label: "Home", href: "index.html", visible: true },
  { label: "About", href: "about.html", visible: true },
  { label: "Products", href: "products.html", visible: true },
  { label: "Brands", href: "brands.html", visible: true },
  { label: "Services", href: "services.html", visible: true },
  { label: "How We Work", href: "process.html", visible: true },
  { label: "Blog", href: "blog.html", visible: true },
  { label: "Career", href: "career.html", visible: true },
  { label: "Contact", href: "contact.html", visible: true }
], null, 2);

function toast(msg, isErr) {
  const el = document.getElementById('global-toast');
  if (!el) return;
  el.textContent = msg;
  el.className = 'fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl text-sm font-bold shadow-xl text-white ' + (isErr ? 'bg-red-600' : 'bg-emerald-600');
  el.classList.remove('hidden');
  setTimeout(function() { el.classList.add('hidden'); }, 3000);
}

async function uploadMedia(file) {
  if (!file) return null;
  const path = Date.now() + '-' + file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const res = await sb.storage.from('media').upload(path, file);
  if (res.error) throw res.error;
  return sb.storage.from('media').getPublicUrl(path).data.publicUrl;
}

async function checkAuth() {
  const res = await sb.auth.getSession();
  if (res.data && res.data.session) {
    document.getElementById('login-view').classList.add('hidden');
    document.getElementById('dash-view').classList.remove('hidden');
    document.getElementById('logout-btn').classList.remove('hidden');
    await loadAll();
  }
}

async function loadAll() {
  const [cRes, pRes, sRes, eRes] = await Promise.all([
    sb.from('categories').select('*').order('sort'),
    sb.from('products').select('*').order('id', { ascending: false }),
    sb.from('settings').select('*'),
    sb.from('enquiries').select('*').order('id', { ascending: false })
  ]);
  adminCats = cRes.data || [];
  adminProds = pRes.data || [];
  adminEnqs = eRes.data || [];
  const settingsMap = {};
  (sRes.data || []).forEach(function(r) { settingsMap[r.key] = r.value; });

  document.querySelectorAll('[data-key]').forEach(function(inp) {
    const k = inp.getAttribute('data-key');
    if (settingsMap[k] !== undefined) inp.value = settingsMap[k];
    else if (k === 'menu_items') inp.value = DEFAULT_MENU;
  });

  if (settingsMap['team_members']) {
    try { teamMembers = JSON.parse(settingsMap['team_members']); } catch (e) {}
  }
  renderTeamEditor();

  document.getElementById('admin-cat-select').innerHTML = adminCats.map(function(x) {
    return '<option value="' + x.id + '">' + x.name + '</option>';
  }).join('');
  document.getElementById('admin-filter-cat').innerHTML = '<option value="all">All Categories (' + adminProds.length + ')</option>' + adminCats.map(function(x) {
    return '<option value="' + x.id + '">' + x.name + '</option>';
  }).join('');
  renderCats();
  renderProds();
  renderEnqs();
}

function renderTeamEditor() {
  const wrap = document.getElementById('team-editor-list');
  if (!wrap) return;
  wrap.innerHTML = teamMembers.map(function(m, i) {
    return '<div class="grid sm:grid-cols-12 gap-3 p-4 bg-[#F6F8FC] border border-slate-200 rounded-2xl items-center">' +
      '<div class="sm:col-span-2 flex items-center gap-2"><img src="' + (m.photo || '') + '" class="w-14 h-14 rounded-xl object-cover bg-white border" onerror="this.style.opacity=\'0.2\'"></div>' +
      '<div class="sm:col-span-3"><label class="text-[10px] font-bold text-slate-500">Name</label><input value="' + (m.name || '') + '" onchange="teamMembers[' + i + '].name=this.value" class="w-full px-3 py-1.5 bg-white border rounded-lg text-sm"></div>' +
      '<div class="sm:col-span-3"><label class="text-[10px] font-bold text-slate-500">Role / Dept</label><input value="' + (m.role || '') + '" onchange="teamMembers[' + i + '].role=this.value" class="w-full px-3 py-1.5 bg-white border rounded-lg text-sm"></div>' +
      '<div class="sm:col-span-3"><label class="text-[10px] font-bold text-slate-500">Upload New Photo</label><input type="file" accept="image/*" onchange="uploadTeamPhoto(this, ' + i + ')" class="block text-xs mt-0.5"><input value="' + (m.photo || '') + '" onchange="teamMembers[' + i + '].photo=this.value" placeholder="or URL" class="w-full mt-1 px-2 py-1 text-[11px] bg-white border rounded"></div>' +
      '<div class="sm:col-span-1 text-right"><button type="button" onclick="removeTeamRow(' + i + ')" class="px-2.5 py-1.5 bg-red-50 text-red-600 rounded-lg text-xs font-bold">Del</button></div>' +
      '</div>';
  }).join('');
}

window.addTeamRow = function() {
  teamMembers.push({ name: "", role: "", photo: "" });
  renderTeamEditor();
};
window.removeTeamRow = function(i) {
  teamMembers.splice(i, 1);
  renderTeamEditor();
};
window.uploadTeamPhoto = async function(input, i) {
  if (!input.files || !input.files[0]) return;
  try {
    toast('Uploading photo...');
    const url = await uploadMedia(input.files[0]);
    teamMembers[i].photo = url;
    renderTeamEditor();
    toast('Photo uploaded! Click Save All Team Members.');
  } catch (err) { toast(err.message, true); }
};
window.saveTeamMembers = async function() {
  const res = await sb.from('settings').upsert([{ key: 'team_members', value: JSON.stringify(teamMembers) }]);
  if (res.error) toast(res.error.message, true);
  else toast('Team members saved!');
};

function renderCats() {
  document.getElementById('admin-cats-list').innerHTML = adminCats.map(function(c) {
    return '<div class="flex items-center gap-3 p-3 bg-[#F6F8FC] border border-slate-200 rounded-2xl">' +
      '<img src="' + (c.image_url || 'img/cat-1.jpg') + '" class="w-12 h-12 rounded-xl object-cover bg-white border" onerror="this.style.display=\'none\'">' +
      '<div class="flex-1 min-w-0"><div class="font-bold text-navy truncate">' + c.name + '</div><div class="text-xs text-slate-500 truncate">' + (c.description || '') + '</div></div>' +
      '<button onclick="editCat(' + c.id + ')" class="px-3 py-1.5 bg-white border rounded-lg text-xs font-bold">Edit</button>' +
      '<button onclick="delCat(' + c.id + ')" class="px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-xs font-bold">Del</button></div>';
  }).join('');
}

function renderProds() {
  const fc = document.getElementById('admin-filter-cat').value;
  const list = adminProds.filter(function(p) { return fc === 'all' || String(p.category_id) === fc; });
  document.getElementById('admin-products-list').innerHTML = list.map(function(p) {
    const c = adminCats.find(function(x) { return x.id === p.category_id; });
    return '<div class="flex items-center gap-3 p-3 bg-[#F6F8FC] border border-slate-200 rounded-2xl">' +
      '<img src="' + (p.image_url || 'img/cat-1.jpg') + '" class="w-14 h-14 rounded-xl object-contain bg-white border p-1" onerror="this.style.display=\'none\'">' +
      '<div class="flex-1 min-w-0"><div class="font-bold text-navy truncate">' + p.name + '</div><div class="text-[11px] text-electric font-semibold">' + (c ? c.name : '') + '</div><div class="text-xs text-slate-500 truncate">' + (p.specs || '') + '</div></div>' +
      '<button onclick="editProd(' + p.id + ')" class="px-3 py-1.5 bg-white border rounded-lg text-xs font-bold">Edit</button>' +
      '<button onclick="delProd(' + p.id + ')" class="px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-xs font-bold">Del</button></div>';
  }).join('') || '<div class="text-sm text-slate-400 text-center py-8">No products in this category yet.</div>';
}

function renderEnqs() {
  document.getElementById('admin-enquiries-list').innerHTML = adminEnqs.map(function(e) {
    return '<div class="p-4 bg-[#F6F8FC] border border-slate-200 rounded-2xl text-sm">' +
      '<div class="flex justify-between items-start"><div><span class="font-bold text-navy">' + (e.name || 'Guest') + '</span> <span class="text-xs text-slate-500">(' + (e.company || '-') + ')</span></div><span class="text-[11px] font-bold bg-blue-100 text-electric px-2 py-0.5 rounded">' + (e.product || 'General') + '</span></div>' +
      '<div class="text-xs text-slate-600 mt-1">' + (e.phone || '') + ' &bull; ' + (e.email || '') + ' &bull; Qty: ' + (e.quantity || '-') + '</div>' +
      '<p class="text-xs text-slate-700 mt-2">' + (e.message || '') + '</p>' +
      (e.file_url ? '<a href="' + e.file_url + '" target="_blank" class="inline-block mt-2 text-xs font-bold text-electric hover:underline">View Attached File &nearr;</a>' : '') +
      '</div>';
  }).join('') || '<div class="text-sm text-slate-400 text-center py-8">No RFQ enquiries yet.</div>';
}

window.editCat = function(id) {
  const c = adminCats.find(function(x) { return x.id === id; }); if (!c) return;
  const f = document.getElementById('category-form');
  f.id.value = c.id; f.name.value = c.name; f.slug.value = c.slug || ''; f.description.value = c.description || ''; f.image_url.value = c.image_url || '';
};
window.resetCatForm = function() { const f = document.getElementById('category-form'); f.reset(); f.id.value = ''; };
window.delCat = async function(id) { if (confirm('Delete this category?')) { await sb.from('categories').delete().eq('id', id); toast('Category deleted'); loadAll(); } };

window.editProd = function(id) {
  const p = adminProds.find(function(x) { return x.id === id; }); if (!p) return;
  const f = document.getElementById('product-form');
  f.id.value = p.id; f.category_id.value = p.category_id; f.name.value = p.name; f.specs.value = p.specs || '';
  f.description.value = p.description || ''; f.features.value = p.features || '';
  f.image_url.value = p.image_url || ''; f.image_url_2.value = p.image_url_2 || ''; f.image_url_3.value = p.image_url_3 || '';
  document.getElementById('prod-form-title').textContent = 'Edit Product';
};
window.resetProdForm = function() { const f = document.getElementById('product-form'); f.reset(); f.id.value = ''; document.getElementById('prod-form-title').textContent = 'Add New Product'; };
window.delProd = async function(id) { if (confirm('Delete this product?')) { await sb.from('products').delete().eq('id', id); toast('Product deleted'); loadAll(); } };

document.addEventListener('DOMContentLoaded', function() {
  checkAuth();
  document.querySelectorAll('.tab-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.tab-btn').forEach(function(b) { b.className = 'tab-btn px-3.5 py-2 rounded-xl font-bold text-slate-600 hover:bg-slate-100'; });
      btn.className = 'tab-btn px-3.5 py-2 rounded-xl font-bold bg-navy text-white';
      document.querySelectorAll('.tab-panel').forEach(function(p) { p.classList.add('hidden'); });
      document.getElementById('tab-' + btn.dataset.tab).classList.remove('hidden');
    });
  });
  document.getElementById('admin-filter-cat').addEventListener('change', renderProds);
  document.getElementById('logout-btn').addEventListener('click', async function() { await sb.auth.signOut(); location.reload(); });
  document.getElementById('login-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    const errEl = document.getElementById('login-err');
    errEl.classList.add('hidden');
    const res = await sb.auth.signInWithPassword({ email: e.target.email.value.trim(), password: e.target.password.value });
    if (res.error) { errEl.classList.remove('hidden'); errEl.textContent = res.error.message; }
    else await checkAuth();
  });
  document.querySelectorAll('.settings-form').forEach(function(form) {
    form.addEventListener('submit', async function(e) {
      e.preventDefault();
      const rows = [];
      form.querySelectorAll('[data-key]').forEach(function(inp) { rows.push({ key: inp.getAttribute('data-key'), value: inp.value }); });
      const res = await sb.from('settings').upsert(rows);
      if (res.error) toast(res.error.message, true);
      else toast('Saved successfully!');
    });
  });
  document.getElementById('category-form').addEventListener('submit', async function(e) {
    e.preventDefault(); const f = e.target;
    try {
      const url = await uploadMedia(f.image_file.files[0]) || f.image_url.value || null;
      const payload = { name: f.name.value, slug: f.slug.value, description: f.description.value, image_url: url, visible: true };
      if (f.id.value) await sb.from('categories').update(payload).eq('id', Number(f.id.value));
      else await sb.from('categories').insert([payload]);
      toast('Category saved!'); resetCatForm(); loadAll();
    } catch (err) { toast(err.message, true); }
  });
  document.getElementById('product-form').addEventListener('submit', async function(e) {
    e.preventDefault(); const f = e.target;
    try {
      const u1 = await uploadMedia(f.img1.files[0]) || f.image_url.value || null;
      const u2 = await uploadMedia(f.img2.files[0]) || f.image_url_2.value || null;
      const u3 = await uploadMedia(f.img3.files[0]) || f.image_url_3.value || null;
      const payload = { category_id: Number(f.category_id.value), name: f.name.value, specs: f.specs.value, description: f.description.value, features: f.features.value, image_url: u1, image_url_2: u2, image_url_3: u3, visible: true };
      if (f.id.value) await sb.from('products').update(payload).eq('id', Number(f.id.value));
      else await sb.from('products').insert([payload]);
      toast('Product saved!'); resetProdForm(); loadAll();
    } catch (err) { toast(err.message, true); }
  });
});
