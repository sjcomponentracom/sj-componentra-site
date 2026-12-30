import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { BLOGS } from '../data/catalog';

export default function Blog() {
  return (
    <div>
      <section className="bg-charcoal text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">BLOG &amp; INSIGHTS</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold">Insights &amp; Industry Updates</h1>
        </div>
      </section>

      <section className="py-16 bg-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
          {BLOGS.map((b, idx) => (
            <motion.article
              key={b.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-sm"
            >
              <div className="md:col-span-4 aspect-[4/3] md:aspect-auto bg-gray-100">
                <img src={b.image} alt={b.title} className="w-full h-full object-cover" />
              </div>
              <div className="md:col-span-8 p-6 sm:p-8">
                <p className="text-xs text-gold font-semibold mb-2">{b.published_at} · {b.readTime}</p>
                <h2 className="text-xl font-bold text-charcoal mb-2">{b.title}</h2>
                <p className="text-sm text-gray-600 mb-4">{b.excerpt}</p>
                <ul className="space-y-2 text-sm text-gray-700">
                  {b.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
