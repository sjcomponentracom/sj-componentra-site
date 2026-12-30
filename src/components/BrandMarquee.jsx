import { BRANDS } from '../data/catalog';

export default function BrandMarquee() {
  const doubled = [...BRANDS, ...BRANDS];
  return (
    <div className="overflow-hidden relative py-4 select-none">
      <div className="animate-marquee gap-4 items-center">
        {doubled.map((brand, idx) => (
          <div
            key={`${brand}-${idx}`}
            className="shrink-0 px-6 py-3 bg-white border border-gray-200 rounded-md text-charcoal font-semibold text-sm tracking-wide shadow-sm hover:border-gold hover:text-gold transition"
          >
            {brand}
          </div>
        ))}
      </div>
    </div>
  );
}
