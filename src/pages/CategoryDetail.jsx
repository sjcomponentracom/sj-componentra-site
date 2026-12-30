import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { CATEGORIES, DEFAULT_COMPANY } from '../data/catalog';
import BrandMarquee from '../components/BrandMarquee';

export default function CategoryDetail() {
  const { slug } = useParams();
  const category = CATEGORIES.find((c) => c.slug === slug) || CATEGORIES[0];

  const waUrl = `https://wa.me/${DEFAULT_COMPANY.whatsapp}?text=${encodeURIComponent(
    `Hello SJ Componentra, I would like to enquire about ${category.name}.`
  )}`;

  return (
    <div>
      <section className="relative bg-charcoal text-white py-16">
        <img src={category.image_url} alt={category.name} className="absolute inset-0 w-full h-full object-cover opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <Link to="/products" className="inline-flex items-center gap-1.5 text-xs text-gold hover:underline mb-4">
            <ArrowLeft className="w-4 h-4" /> Back to Products
          </Link>
          <p className="text-gold text-xs font-bold uppercase tracking-widest mb-1">{category.domain}</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold">{category.name}</h1>
          <p className="text-gray-200 mt-3 max-w-2xl">{category.description}</p>
        </div>
      </section>

      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div>
              <p className="text-gold text-xs font-bold uppercase tracking-widest mb-1">PRODUCTS</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-charcoal">{category.name} Product Range</h2>
            </div>
            <a href={waUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] text-white text-sm font-semibold px-4 py-2.5 rounded-md hover:opacity-90 transition">
              <MessageCircle className="w-4 h-4" /> Enquire on WhatsApp
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.items.map((item, idx) => (
              <motion.div
                key={item.slug}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: (idx % 3) * 0.05 }}
              >
                <Link
                  to={`/products/${category.slug}/${item.slug}`}
                  className="group bg-white border border-gray-200 rounded-lg p-6 hover:border-gold hover:shadow-md transition flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="aspect-[4/3] rounded-md overflow-hidden bg-surface mb-4 border border-gray-100">
                      <img src={item.image_url || category.image_url} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                    </div>
                    <h3 className="text-lg font-bold text-charcoal group-hover:text-gold transition">{item.name}</h3>
                    <p className="text-sm text-gray-600 mt-1.5 leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-charcoal group-hover:text-gold">
                    <span>View Details &amp; Specs</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-4"><p className="text-gold text-xs font-bold uppercase tracking-widest">BRANDS WE SOURCE</p></div>
        <BrandMarquee />
      </section>
    </div>
  );
}
