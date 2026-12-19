const sb = supabase.createClient(window.SJ_CONFIG.url, window.SJ_CONFIG.key);
let adminCats = [], adminProds = [];

async function checkAuth() {
  const { data: { session } } = await sb.auth.getSession();
  if (session) {
    document.getElementById('login-view').classList.add('hidden');
    document.getElementById('dash-view').classList.remove('hidden');
    document.getElementById('logout-btn').classList.remove('hidden');
    await loadAdminData();
  }
}

async function loadAdminData() {
  const [{ data: c }, { data: p }] = await Promise.all([
    sb.from('categories').select('*').order('sort'),
    sb.from('products').select('*').order('id', { ascending: false })
  ]);
  adminCats = c || []; adminProds = p || [];
  document.getElementById('admin-cat-select').innerHTML = adminCats.map(x => `<option value="${x.id}">${x.name}</option>`).join('');
  document.getElementById('admin-filter-cat').innerHTML = `<option value="all">All Categories (${adminProds.length})</option>` + adminCats.map(x => `<option value="${x.id}">${x.name}</option>`).join('');
  renderAdminList();
}

function renderAdminList() {
  const fc = document.getElementById('admin-filter-cat').value;
  const list = adminProds.filter(p => fc === 'all' || String(p.category_id) === fc);
  document.getElementById('admin-products-list').innerHTML = list.map(p => {
    const cat = adminCats.find(c => c.id === p.category_id);
    const img = p.image_url || 'img/cat-1.jpg';
    return `
      <div class="flex items-center gap-4 p-3 bg-[#F6F8FC] border border-slate-200 rounded-2xl">
        <img src="${img}" class="w-16 h-16 object-contain bg-white rounded-xl border p-1 shrink-0" onerror="this.style.display='none'">
        <div class="flex-1 min-w-0">
          <div class="font-bold text-navy truncate">${p.name}</div>
          <div class="text-[11px] font-semibold text-electric">${cat ? cat.name : ''}</div>
          <div class="text-xs text-slate-500 truncate">${p.specs || p.description || ''}</div>
        </div>
        <div class="flex gap-1.5 shrink-0">
          <button onclick="editProduct(${p.id})" class="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold hover:border-electric">Edit</button>
          <button onclick="deleteProduct(${p.id})" class="px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-xs font-bold hover:bg-red-100">Del</button>
        </div>
      </div>`;
  }).join('') || '<div class="text-sm text-slate-400 text-center py-10">No products yet in this category.</div>';
}

async function uploadFile(file) {
  if (!file) return null;
  const path = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
  const { error } = await sb.storage.from('media').upload(path, file);
  if (error) throw error;
  return sb.storage.from('media').getPublicUrl(path).data.publicUrl;
}

window.editProduct = (id) => {
  const p = adminProds.find(x => x.id === id); if (!p) return;
  const f = document.getElementById('product-form');
  f.id.value = p.id; f.category_id.value = p.category_id; f.name.value = p.name;
  f.specs.value = p.specs || ''; f.description.value = p.description || '';
  f.features.value = p.features || '';
  f.image_url.value = p.image_url || ''; f.image_url_2.value = p.image_url_2 || ''; f.image_url_3.value = p.image_url_3 || '';
  document.getElementById('form-title').textContent = 'Edit Product';
};

window.resetAdminForm = () => {
  document.getElementById('product-form').reset();
  document.getElementById('product-form').id.value = '';
  document.getElementById('form-title').textContent = 'Add New Product';
};

window.deleteProduct = async (id) => {
  if (!confirm('Delete this product?')) return;
  await sb.from('products').delete().eq('id', id);
  await loadAdminData();
};

document.addEventListener('DOMContentLoaded', () => {
  checkAuth();
  document.getElementById('admin-filter-cat').addEventListener('change', renderAdminList);
  document.getElementById('logout-btn').addEventListener('click', async () => { await sb.auth.signOut(); location.reload(); });
  document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const { error } = await sb.auth.signInWithPassword({ email: e.target.email.value, password: e.target.password.value });
    if (error) { const el = document.getElementById('login-err'); el.classList.remove('hidden'); el.textContent = error.message; }
    else checkAuth();
  });
  document.getElementById('product-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target, btn = document.getElementById('save-prod-btn'), st = document.getElementById('admin-status');
    btn.disabled = true; btn.textContent = 'Uploading & Saving...';
    try {
      const u1 = await uploadFile(f.img1.files[0]) || f.image_url.value || null;
      const u2 = await uploadFile(f.img2.files[0]) || f.image_url_2.value || null;
      const u3 = await uploadFile(f.img3.files[0]) || f.image_url_3.value || null;
      const payload = {
        category_id: Number(f.category_id.value), name: f.name.value, specs: f.specs.value,
        description: f.description.value, features: f.features.value,
        image_url: u1, image_url_2: u2, image_url_3: u3, visible: true
      };
      if (f.id.value) await sb.from('products').update(payload).eq('id', Number(f.id.value));
      else await sb.from('products').insert([payload]);
      st.className = 'mt-3 text-xs font-semibold p-2.5 rounded-lg bg-emerald-50 text-emerald-700';
      st.textContent = 'Saved successfully!';
      resetAdminForm(); await loadAdminData();
    } catch (err) {
      st.className = 'mt-3 text-xs font-semibold p-2.5 rounded-lg bg-red-50 text-red-700';
      st.textContent = 'Error: ' + err.message;
    } finally { btn.disabled = false; btn.textContent = 'Save Product'; }
  });
});
