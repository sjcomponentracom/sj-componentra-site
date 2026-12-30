import { SEGMENTS, BRANDS } from '../data/catalog';

export default function Segments() {
  return (
    <div>
      <section className="bg-charcoal text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">SEGMENTS</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            Components for Every Vehicle &amp; Industry
          </h1>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {SEGMENTS.map((seg) => (
            <div key={seg.slug} className="border border-gray-200 rounded-lg overflow-hidden bg-surface">
              <div className="aspect-[16/9] overflow-hidden">
                <img src={seg.image} alt={seg.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h2 className="text-xl font-bold text-charcoal">{seg.name}</h2>
                <p className="text-sm text-gray-600 mt-2">{seg.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-14 bg-surface border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl font-extrabold text-charcoal mb-4">Distribution Brands</h2>
          <div className="flex flex-wrap gap-2.5">
            {BRANDS.map((b) => (
              <span key={b} className="px-4 py-2 text-sm bg-white border border-gray-200 rounded-md">
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
