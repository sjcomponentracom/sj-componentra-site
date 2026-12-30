import { Download, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { PROCESS_STAGES } from '../data/catalog';

const SERVICES = [
  'Customer-specific raw material and component sourcing',
  'Supply based on drawings, specifications and samples',
  'Order-based procurement and supply',
  'Just-in-time (JIT) sourcing support, where feasible',
  'Handling of customer-supplied materials, where applicable',
  'Specialized, application-specific component sourcing',
  'Customized wire harness, cable and component sourcing',
  'Prototype, development and production supply support',
  'Flexible sourcing solutions built around customer requirements',
];

export default function Services() {
  return (
    <div>
      <section className="bg-charcoal text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">SERVICES &amp; LINE CARD</p>
            <h1 className="text-3xl sm:text-4xl font-extrabold">Sourcing &amp; Supply Solutions Built Around You</h1>
          </div>
          <a href="/line-card.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-gold text-charcoal font-semibold text-sm px-5 py-3 rounded-md hover:bg-gold-hover transition shrink-0">
            <Download className="w-4 h-4" /> Download Line Card (PDF)
          </a>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((s, idx) => (
            <motion.div
              key={s}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: (idx % 3) * 0.06 }}
              className="bg-surface border border-gray-200 border-t-4 border-t-gold rounded-lg p-6"
            >
              <span className="text-xs font-bold text-gold">0{idx + 1}</span>
              <p className="text-sm font-semibold text-charcoal mt-1.5 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>{s}</span>
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-surface border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">HOW WE WORK</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-charcoal mb-10">13-Step Transparent Supply Flow</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STAGES.map((st, idx) => (
              <motion.div key={st.stage} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: idx * 0.08 }} whileHover={{ y: -4 }} className="bg-white border border-gray-200 border-t-4 border-t-gold rounded-lg p-6 shadow-sm">
                <span className="text-xs font-bold text-gold uppercase">{st.stage} · {st.subtitle}</span>
                <h3 className="text-lg font-bold text-charcoal mt-1 mb-3">{st.title}</h3>
                <ul className="space-y-2 text-sm text-gray-600">{st.steps.map((step) => <li key={step}>• {step}</li>)}</ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
