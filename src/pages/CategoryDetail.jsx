import { useParams, Link } from 'react-router-dom';
import { MessageCircle, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { CATEGORIES, DEFAULT_COMPANY, BRANDS } from '../data/catalog';

export default function CategoryDetail() {
  const { slug } = useParams();
  const category = CATEGORIES.find((c) => c.slug === slug) || CATEGORIES[0];

  const waUrl = `https://wa.me/${DEFAULT_COMPANY.whatsapp}?text=${encodeURIComponent(
    `Hello SJ Componentra, I would like to enquire about ${category.name}.`
  )}`;

  return (
    <div>
      <section className="relative bg-charcoal text-white py-16">
        <img
          src={category.image_url}
          alt={category.name}
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <Link to="/products" className="inline-flex items-center gap-1.5 text-xs text-gold hover:underline mb-4">
            <ArrowLeft className="w-4 h-4" /> Back to Products
          </Link>
          <p className="text-gold text-xs font-bold uppercase tracking-widest mb-1">{category.domain}</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold">{category.name}</h1>
          <p className="text-gray-200 mt-3 max-w-2xl">{category.description}</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div>
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="text-2xl font-extrabold text-charcoal">Product Range &amp; Variants</h2>
              <a
                href={waUrl}
                target="_blank"
                rel="noreferrer"
                title="Enquire on WhatsApp"
                className="inline-flex items-center gap-1.5 bg-[#25D366] text-white text-xs font-semibold px-3 py-2 rounded-md hover:opacity-90 transition shrink-0"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
            </div>
            <ul className="space-y-3">
              {category.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700 border-b border-gray-100 pb-2.5">
                  <CheckCircle2 className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link
                to="/contact"
                className="inline-block bg-gold text-charcoal font-semibold text-sm px-6 py-3 rounded-md hover:bg-gold-hover transition"
              >
                Request Quote (RFQ)
              </Link>
            </div>
          </div>

          <div className="rounded-lg overflow-hidden border border-gray-200 aspect-[4/3] bg-surface">
            <img src={category.image_url} alt={category.name} className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      <section className="py-12 bg-surface border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">
            BRANDS WE SOURCE
          </p>
          <div className="flex flex-wrap gap-2 mt-3">
            {BRANDS.map((b) => (
              <span key={b} className="px-3 py-1.5 bg-white border border-gray-200 rounded text-xs font-medium text-charcoal">
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
