import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap,
  FileText,
  Layers,
  ShieldCheck,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
} from 'lucide-react';
import { CATEGORIES, SEGMENTS, PROCESS_STAGES, BLOGS } from '../data/catalog';
import InteractiveEVModel from '../components/InteractiveEVModel';
import BrandMarquee from '../components/BrandMarquee';

const SLIDES = [
  {
    title: 'EV, Battery & Automotive Components',
    subtitle: 'Standard and customized components sourced to your drawing, sample or specification.',
    image:
      'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1600&q=80',
  },
  {
    title: 'Supplying Top Wiring Harness & OEM Makers',
    subtitle: 'LV & HV harnesses, automotive connectors, seals, terminals and power cords.',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80',
  },
  {
    title: 'Strategic Sourcing for Leading Global Brands',
    subtitle: 'Aptiv, Molex, TE Connectivity, Yazaki, Littelfuse, Eaton Bussmann, UNO Minda & more.',
    image:
      'https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=1600&q=80',
  },
];

const WHY_CARDS = [
  {
    icon: Zap,
    title: 'Quick Quotations',
    desc: 'Share your requirement and receive a clear, accurate quotation promptly.',
  },
  {
    icon: FileText,
    title: 'Drawing to Delivery',
    desc: 'Standard or customized components, sourced to your drawing, sample or specification.',
  },
  {
    icon: Layers,
    title: 'One Source, Every Component',
    desc: 'From fasteners and wires to connectors, fuses and busbars, everything from a single trusted partner.',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted and Transparent',
    desc: 'A GST registered company with a clear process from enquiry to payment.',
  },
];

export default function Home() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((s) => (s + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      {/* Hero Carousel */}
      <section className="relative h-[74vh] min-h-[480px] bg-charcoal overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={slide}
            src={SLIDES[slide].image}
            alt={SLIDES[slide].title}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 0.45, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 h-full flex flex-col justify-center">
          <motion.div
            key={`text-${slide}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <p className="text-gold text-xs font-bold uppercase tracking-widest mb-3">
              Trading | Sourcing | Managed Manufacturing
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              {SLIDES[slide].title}
            </h1>
            <p className="text-gray-200 mt-4 text-base sm:text-lg leading-relaxed">
              {SLIDES[slide].subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="bg-gold text-charcoal font-semibold text-sm px-6 py-3 rounded-md hover:bg-gold-hover active:scale-[0.98] transition"
              >
                Submit an RFQ
              </Link>
              <a
                href="/company-profile.pdf"
                download
                className="inline-flex items-center gap-2 border border-white/40 text-white font-semibold text-sm px-6 py-3 rounded-md hover:bg-white/10 transition"
              >
                <Download className="w-4 h-4" /> Company Profile
              </a>
            </div>
          </motion.div>

          <div className="absolute bottom-6 left-4 sm:left-6 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSlide((s) => (s === 0 ? SLIDES.length - 1 : s - 1))}
              className="p-2 rounded-full bg-white/15 text-white hover:bg-gold hover:text-charcoal transition"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setSlide((s) => (s + 1) % SLIDES.length)}
              className="p-2 rounded-full bg-white/15 text-white hover:bg-gold hover:text-charcoal transition"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Why SJ Componentra */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">
              WHY SJ COMPONENTRA
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-charcoal">
              Sourcing Made Simple. Supply You Can Trust.
            </h2>
            <p className="text-gray-600 mt-3 text-sm sm:text-base">
              Share your drawing, sample or requirement. We handle sourcing, quotation and supply, so your team can focus on production.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CARDS.map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="bg-surface border-t-4 border-gold border-x border-b border-gray-200 rounded-md p-6 shadow-sm"
                >
                  <div className="w-11 h-11 rounded-full bg-charcoal text-gold flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-charcoal text-base mb-2">{card.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{card.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive 3D Cutaway EV Scooter */}
      <InteractiveEVModel />

      {/* Product Categories Showcase */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">
                OUR PORTFOLIO
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-charcoal">
                A Complete Range. One Reliable Source.
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal hover:text-gold"
            >
              View All Categories <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: (idx % 3) * 0.06 }}
              >
                <Link
                  to={`/products/${cat.slug}`}
                  className="group block bg-surface border border-gray-200 rounded-lg overflow-hidden hover:border-gold hover:shadow-md transition h-full"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                    <img
                      src={cat.image_url}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-gold uppercase tracking-wider">
                        {cat.domain}
                      </p>
                      <span className="text-[11px] font-bold text-gray-400">#{cat.number}</span>
                    </div>
                    <h3 className="text-lg font-bold text-charcoal mt-1 group-hover:text-gold transition">
                      {cat.name}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1.5 line-clamp-2">{cat.description}</p>
                    <p className="mt-3 text-xs font-semibold text-charcoal inline-flex items-center gap-1 group-hover:text-gold">
                      {cat.items.length} Products <ArrowRight className="w-3.5 h-3.5" />
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Auto-Scrolling Distribution Brands Slider */}
      <section className="py-14 bg-surface border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6">
          <p className="text-gold text-xs font-bold uppercase tracking-widest mb-1">
            DISTRIBUTION BRANDS
          </p>
          <h2 className="text-2xl font-extrabold text-charcoal">
            Genuine Brands. Dependable Supply.
          </h2>
        </div>
        <BrandMarquee />
        <p className="max-w-7xl mx-auto px-4 sm:px-6 text-xs text-gray-500 mt-4">
          All brand names are trademarks of their respective owners. Subject to availability and brand specifications.
        </p>
      </section>

      {/* Segments Grid */}
      <section className="py-16 bg-charcoal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">
              SEGMENTS WE SERVE
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Components for Every Vehicle &amp; Industry
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SEGMENTS.map((seg) => (
              <Link
                key={seg.slug}
                to="/segments"
                className="group border border-gray-800 rounded-lg overflow-hidden hover:border-gold transition bg-charcoal-light"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src={seg.image}
                    alt={seg.name}
                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-lg text-white group-hover:text-gold transition">{seg.name}</h3>
                  <p className="text-sm text-gray-400 mt-1">{seg.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work Preview */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">
              HOW WE WORK
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-charcoal">
              A Clear 13-Step Process from RFQ to Payment
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STAGES.map((st) => (
              <div key={st.stage} className="border-t-2 border-gold pt-4">
                <span className="text-xs font-bold text-gold uppercase">{st.stage} · {st.subtitle}</span>
                <h3 className="text-lg font-bold text-charcoal mt-1 mb-3">{st.title}</h3>
                <ul className="space-y-1.5 text-sm text-gray-600">
                  {st.steps.map((s) => (
                    <li key={s}>• {s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="py-16 bg-surface border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-gold text-xs font-bold uppercase tracking-widest mb-1">
                BLOG &amp; INSIGHTS
              </p>
              <h2 className="text-2xl font-extrabold text-charcoal">Insights &amp; Industry Updates</h2>
            </div>
            <Link to="/blog" className="text-sm font-semibold text-charcoal hover:text-gold">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOGS.slice(0, 3).map((b) => (
              <Link
                key={b.slug}
                to="/blog"
                className="bg-white border border-gray-200 rounded-lg p-6 hover:border-gold hover:shadow-sm transition"
              >
                <p className="text-xs text-gray-500 mb-2">{b.published_at}</p>
                <h3 className="font-bold text-charcoal leading-snug mb-2">{b.title}</h3>
                <p className="text-sm text-gray-600">{b.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
