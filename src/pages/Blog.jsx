import { BLOGS } from '../data/catalog';

export default function Blog() {
  return (
    <div>
      <section className="bg-charcoal text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">BLOG</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold">Insights &amp; Industry Updates</h1>
        </div>
      </section>

      <section className="py-16 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
          {BLOGS.map((b) => (
            <article key={b.slug} className="bg-white border border-gray-200 rounded-lg p-8">
              <p className="text-xs text-gold font-semibold mb-2">{b.published_at}</p>
              <h2 className="text-xl font-bold text-charcoal mb-3">{b.title}</h2>
              <p className="text-sm text-gray-700 leading-relaxed">{b.content}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
