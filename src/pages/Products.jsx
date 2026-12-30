import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/catalog';

const DOMAINS = ['All', 'Mechanical & Hardware', 'EV & Battery', 'Wires, Connectors & Electrical', 'Tools & Safety'];

export default function Products() {
  const [active, setActive] = useState('All');

  const filtered =
    active === 'All' ? CATEGORIES : CATEGORIES.filter((c) => c.domain === active);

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
          <div className="flex flex-wrap gap-2 mb-8">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((cat) => (
              <Link
                key={cat.slug}
                to={`/products/${cat.slug}`}
                className="group bg-white border border-gray-200 rounded-lg overflow-hidden hover:border-gold transition"
              >
                <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                  <img
                    src={cat.image_url}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold text-gold uppercase">{cat.domain}</p>
                  <h2 className="text-lg font-bold text-charcoal mt-1 group-hover:text-gold transition">
                    {cat.name}
                  </h2>
                  <p className="text-sm text-gray-600 mt-1.5">{cat.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
