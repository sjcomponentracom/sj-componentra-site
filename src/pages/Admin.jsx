import { useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { LogOut, Plus, Trash2, Package, Users, FileText, Inbox } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';

export default function Admin() {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [rfqs, setRfqs] = useState([]);
  const [newProd, setNewProd] = useState({
    name: '',
    category_slug: CATEGORIES[0].slug,
    slug: '',
    short_description: '',
    image_url: '',
  });
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session && isSupabaseConfigured) {
      loadData();
    }
  }, [session]);

  const loadData = async () => {
    const [pRes, rRes] = await Promise.all([
      supabase.from('products').select('*').order('created_at', { ascending: false }),
      supabase.from('rfq_inquiries').select('*').order('created_at', { ascending: false }),
    ]);
    if (pRes.data) setProducts(pRes.data);
    if (rRes.data) setRfqs(rRes.data);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setMsg('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setMsg(error.message);
  };

  const addProduct = async (e) => {
    e.preventDefault();
    const slug = newProd.slug || newProd.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const { error } = await supabase.from('products').insert([{ ...newProd, slug }]);
    if (error) setMsg(error.message);
    else {
      setNewProd({ name: '', category_slug: CATEGORIES[0].slug, slug: '', short_description: '', image_url: '' });
      setMsg('Product added.');
      loadData();
    }
  };

  const updateProductImage = async (id, url) => {
    const { error } = await supabase.from('products').update({ image_url: url }).eq('id', id);
    if (!error) {
      setMsg('Image updated.');
      loadData();
    }
  };

  const deleteProduct = async (id) => {
    if (!confirm('Delete this product?')) return;
    await supabase.from('products').delete().eq('id', id);
    loadData();
  };

  if (!isSupabaseConfigured) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-charcoal mb-3">Supabase Not Configured</h1>
        <p className="text-sm text-gray-600">
          Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> in your environment variables to enable the Admin Panel.
        </p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center bg-surface px-4">
        <form onSubmit={handleLogin} className="w-full max-w-sm bg-white p-8 rounded-lg border border-gray-200 space-y-4">
          <h1 className="text-xl font-bold text-charcoal">SJ Componentra Admin Login</h1>
          <input
            type="email"
            placeholder="Admin Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
          />
          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
          />
          <button type="submit" className="w-full bg-charcoal text-gold font-semibold py-2.5 rounded-md text-sm">
            Sign In
          </button>
          {msg && <p className="text-xs text-red-600">{msg}</p>}
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <h1 className="text-2xl font-bold text-charcoal">Admin Control Panel</h1>
        <button
          type="button"
          onClick={() => supabase.auth.signOut()}
          className="inline-flex items-center gap-2 text-sm font-medium text-charcoal hover:text-gold"
        >
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {[
          ['products', 'Products', Package],
          ['rfqs', 'RFQ Inquiries', Inbox],
        ].map(([key, label, Icon]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold border ${
              tab === key ? 'bg-charcoal text-gold border-charcoal' : 'bg-white text-charcoal border-gray-300'
            }`}
          >
            <Icon className="w-4 h-4" /> {label}
          </button>
        ))}
      </div>

      {msg && <p className="mb-4 text-sm font-medium text-green-700">{msg}</p>}

      {tab === 'products' && (
        <div className="space-y-8">
          <form onSubmit={addProduct} className="bg-white border border-gray-200 rounded-lg p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <h2 className="md:col-span-2 font-bold text-charcoal flex items-center gap-2">
              <Plus className="w-4 h-4 text-gold" /> Add New Product
            </h2>
            <input
              type="text"
              required
              placeholder="Product Name"
              value={newProd.name}
              onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
              className="border border-gray-300 rounded px-3 py-2 text-sm"
            />
            <select
              value={newProd.category_slug}
              onChange={(e) => setNewProd({ ...newProd, category_slug: e.target.value })}
              className="border border-gray-300 rounded px-3 py-2 text-sm bg-white"
            >
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Image URL"
              value={newProd.image_url}
              onChange={(e) => setNewProd({ ...newProd, image_url: e.target.value })}
              className="border border-gray-300 rounded px-3 py-2 text-sm md:col-span-2"
            />
            <button type="submit" className="bg-gold text-charcoal font-semibold py-2 px-5 rounded text-sm w-fit">
              Save Product
            </button>
          </form>

          <div className="space-y-3">
            {products.map((p) => (
              <div key={p.id} className="bg-white border border-gray-200 rounded-lg p-4 flex flex-col sm:flex-row gap-4 items-center">
                <img
                  src={p.image_url || 'https://placehold.co/100x100?text=No+Img'}
                  alt={p.name}
                  className="w-16 h-16 rounded object-cover border"
                />
                <div className="flex-1 w-full">
                  <p className="font-semibold text-sm text-charcoal">{p.name}</p>
                  <input
                    type="text"
                    defaultValue={p.image_url || ''}
                    placeholder="Paste image URL to update"
                    onBlur={(e) => updateProductImage(p.id, e.target.value)}
                    className="mt-1 w-full border border-gray-300 rounded px-2.5 py-1 text-xs"
                  />
                </div>
                <button type="button" onClick={() => deleteProduct(p.id)} className="text-red-600 p-2">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'rfqs' && (
        <div className="space-y-3">
          {rfqs.length === 0 ? (
            <p className="text-sm text-gray-500">No RFQ inquiries yet.</p>
          ) : (
            rfqs.map((r) => (
              <div key={r.id} className="bg-white border border-gray-200 rounded-lg p-5">
                <div className="flex justify-between gap-2">
                  <p className="font-bold text-charcoal">{r.name} {r.company ? `· ${r.company}` : ''}</p>
                  <span className="text-xs font-semibold text-gold">{r.category}</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">{r.phone} · {r.email}</p>
                <p className="text-sm text-gray-700 mt-2">{r.message}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
