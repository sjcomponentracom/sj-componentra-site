import { useParams, Link } from 'react-router-dom';
import { MessageCircle, CheckCircle2, ArrowLeft } from 'lucide-react';
import { CATEGORIES, DEFAULT_COMPANY } from '../data/catalog';

export default function ProductDetail() {
  const { slug, productSlug } = useParams();
  const category = CATEGORIES.find((c) => c.slug === slug) || CATEGORIES[0];
  const product = category.items.find((i) => i.slug === productSlug) || category.items[0];

  const waUrl = `https://wa.me/${DEFAULT_COMPANY.whatsapp}?text=${encodeURIComponent(
    `Hello SJ Componentra, I am interested in ${product.name} (${category.name}). Please share quotation details.`
  )}`;

  return (
    <div>
      <section className="relative bg-charcoal text-white py-14">
        <img
          src={category.image_url}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <Link
            to={`/products/${category.slug}`}
            className="inline-flex items-center gap-1.5 text-xs text-gold hover:underline mb-3"
          >
            <ArrowLeft className="w-4 h-4" /> {category.name}
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold">{product.name}</h1>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div>
            <div className="flex items-center justify-between gap-4 mb-4">
              <p className="text-gold text-xs font-bold uppercase tracking-widest">OVERVIEW</p>
              <a
                href={waUrl}
                target="_blank"
                rel="noreferrer"
                title="Quick WhatsApp Inquiry"
                className="inline-flex items-center gap-1.5 bg-[#25D366] text-white text-xs font-semibold px-3 py-1.5 rounded-md hover:opacity-90 transition"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Query
              </a>
            </div>
            <h2 className="text-2xl font-extrabold text-charcoal mb-3">{product.name}</h2>
            <p className="text-gray-700 leading-relaxed mb-6">{product.desc}</p>

            <h3 className="font-bold text-charcoal mb-3">Key Features &amp; Sourcing Options</h3>
            <ul className="space-y-2.5 text-sm text-gray-700 mb-8">
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-gold mt-0.5" /> Available in standard and drawing-based custom specifications</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-gold mt-0.5" /> Prototype, small-batch and regular OEM production supply</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-gold mt-0.5" /> Certificates and test reports provided where applicable</li>
            </ul>

            <Link
              to="/contact"
              className="inline-block bg-gold text-charcoal font-semibold text-sm px-6 py-3 rounded-md hover:bg-gold-hover transition"
            >
              Submit RFQ for {product.name}
            </Link>
          </div>

          <div className="rounded-lg overflow-hidden border border-gray-200 aspect-square bg-surface">
            <img src={category.image_url} alt={product.name} className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      <section className="py-14 bg-charcoal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">
            UNDERSTANDING THE ESSENTIALS
          </p>
          <h2 className="text-2xl font-extrabold mb-3">Why Source Through SJ Componentra?</h2>
          <p className="text-gray-300 max-w-3xl text-sm leading-relaxed">
            Whether you need branded OEM parts or localized alternatives, our sourcing team connects your drawings, samples and specs with verified manufacturing partners — delivering clear pricing, responsive communication and dependable supply.
          </p>
        </div>
      </section>
    </div>
  );
}
