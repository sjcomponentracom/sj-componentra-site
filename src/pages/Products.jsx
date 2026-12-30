import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';

const DOMAINS = ['All', 'Mechanical & Hardware', 'EV & Battery', 'Wires, Connectors & Electrical', 'Tools & Safety'];

export default function Products() {
  const [active, setActive] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATEGORIES.filter((c) => {
      const matchDomain = active === 'All' || c.domain === active;
      if (!matchDomain) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.items.some((it) => it.name.toLowerCase().includes(q))
      );
    });
  }, [active, query]);

  return (
    <div>
      <section className="bg-charcoal text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">PRODUCTS</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold">A Complete Range. One Reliable Source.</h1>
        </div>
      </section>

      <section className="py-12 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap gap-2">
              {DOMAINS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setActive(d)}
                  className={`px-4 py-2 text-sm font-medium rounded-md border transition ${
                    active === d
                      ? 'bg-charcoal text-gold border-charcoal'
                      : 'bg-white text-charcoal border-gray-300 hover:border-gold'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>

            <div className="flex items-center border border-gray-300 rounded-md bg-white focus-within:border-gold px-3 py-2 w-full md:w-72">
              <Search className="w-4 h-4 text-gray-500 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter categories or products..."
                className="w-full text-sm text-charcoal focus:outline-none px-2"
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} className="text-gray-400 hover:text-charcoal">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {filtered.length === 0 ? (
            <p className="text-sm text-gray-600 py-10">No categories or products match &quot;{query}&quot;.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/products/${cat.slug}`}
                  className="group bg-white border border-gray-200 rounded-lg overflow-hidden hover:border-gold hover:shadow-md transition"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                    <img
                      src={cat.image_url}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex justify-between items-center">
                      <p className="text-xs font-semibold text-gold uppercase">{cat.domain}</p>
                      <span className="text-xs text-gray-400 font-bold">#{cat.number}</span>
                    </div>
                    <h2 className="text-lg font-bold text-charcoal mt-1 group-hover:text-gold transition">
                      {cat.name}
                    </h2>
                    <p className="text-sm text-gray-600 mt-1.5 line-clamp-2">{cat.description}</p>
                    <p className="mt-3 text-xs font-semibold text-charcoal inline-flex items-center gap-1 group-hover:text-gold">
                      Explore {cat.items.length} products <ArrowRight className="w-3.5 h-3.5" />
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
