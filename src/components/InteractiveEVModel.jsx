import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';

const HOTSPOTS = [
  {
    id: 'hub-motor',
    label: 'Hub Motor & Drive',
    top: '68%',
    left: '28%',
    categorySlug: 'ev-components',
    desc: 'High-efficiency brushless hub motors & mid-drive motors for 2W and 3W EVs.',
  },
  {
    id: 'controller',
    label: 'Motor Controller & DC-DC',
    top: '48%',
    left: '43%',
    categorySlug: 'ev-components',
    desc: 'Smart controllers, DC-DC converters and thermal enclosures.',
  },
  {
    id: 'battery-busbar',
    label: 'EV Battery & Busbars',
    top: '72%',
    left: '51%',
    categorySlug: 'ev-busbar-solutions',
    desc: 'Copper, aluminium & flexible busbars, BMS harnesses and insulation sheets.',
  },
  {
    id: 'harness',
    label: 'HV/LV Wire Harness',
    top: '56%',
    left: '61%',
    categorySlug: 'wire-harness-power-cords',
    desc: 'Shielded orange HV cables, IP-rated connectors and sealed automotive terminals.',
  },
  {
    id: 'cluster',
    label: 'Digital Instrument Cluster',
    top: '18%',
    left: '61%',
    categorySlug: 'ev-components',
    desc: 'CAN & non-CAN digital speedometers, switches and handlebar throttles.',
  },
];

export default function InteractiveEVModel() {
  const [active, setActive] = useState(HOTSPOTS[2]);

  return (
    <section className="py-16 md:py-24 bg-[#F4F5F7] border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5" /> INTERACTIVE EV ARCHITECTURE
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-charcoal">
            Every Critical EV Component, One Source
          </h2>
          <p className="text-gray-600 mt-3 text-sm sm:text-base">
            Click any pulsing hotspot on the cutaway model to explore the exact components SJ Componentra supplies for 2W, 3W &amp; 4W electric vehicles.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 relative rounded-xl overflow-hidden bg-white border border-gray-200 shadow-sm aspect-[16/9]">
            <img
              src="/ev-scooter-3d.png"
              alt="Interactive 3D cutaway EV scooter"
              onError={(e) => {
                e.currentTarget.src =
                  'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1200&q=80';
              }}
              className="w-full h-full object-cover"
            />
            {HOTSPOTS.map((spot) => {
              const isSelected = active.id === spot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActive(spot)}
                  style={{ top: spot.top, left: spot.left }}
                  aria-label={spot.label}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full border-2 border-white flex items-center justify-center transition hotspot-pulse ${
                    isSelected ? 'bg-charcoal scale-125' : 'bg-gold hover:scale-110'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-white" />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="bg-white border-t-4 border-gold border-x border-b border-gray-200 rounded-lg p-6 shadow-sm"
              >
                <p className="text-xs font-bold text-gold uppercase tracking-wider mb-1">
                  Selected Component
                </p>
                <h3 className="text-xl font-bold text-charcoal">{active.label}</h3>
                <p className="text-sm text-gray-600 mt-2 leading-relaxed">{active.desc}</p>
                <Link
                  to={`/products/${active.categorySlug}`}
                  className="mt-5 inline-flex items-center gap-1.5 bg-charcoal text-gold font-semibold text-xs px-4 py-2.5 rounded-md hover:bg-charcoal-light transition"
                >
                  View Category <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </AnimatePresence>

            <div className="mt-4 flex flex-wrap gap-2">
              {HOTSPOTS.map((spot) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActive(spot)}
                  className={`px-3 py-1.5 text-xs font-medium rounded border transition ${
                    active.id === spot.id
                      ? 'bg-charcoal text-gold border-charcoal'
                      : 'bg-white text-charcoal border-gray-300 hover:border-gold'
                  }`}
                >
                  {spot.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
