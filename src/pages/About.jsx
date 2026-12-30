import { Download } from 'lucide-react';
import { DEFAULT_TEAM } from '../data/catalog';

export default function About() {
  return (
    <div>
      <section className="bg-charcoal text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">ABOUT US</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold max-w-2xl">
            Your Trusted B2B Sourcing &amp; Supply Partner
          </h1>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-5 text-gray-700 leading-relaxed">
          <p>
            SJ Componentra Private Limited is a B2B sourcing and supply solutions company serving OEMs and industries across the automotive, EV &amp; battery, home appliance, electrical &amp; electronics and industrial sectors.
          </p>
          <p>
            Through <strong>Trading, Sourcing and Managed Manufacturing</strong>, we deliver standard and customized components based on your drawings, samples, specifications and application requirements. Led by a dedicated women-led team of 20 from our Noida office, we are built for one thing: your long-term success.
          </p>
          <p className="italic font-medium text-charcoal">
            Growing together, creating opportunity.
          </p>
          <div className="pt-3 flex flex-wrap gap-3">
            <a
              href="/company-profile.pdf"
              download
              className="inline-flex items-center gap-2 bg-gold text-charcoal font-semibold text-sm px-5 py-2.5 rounded-md hover:bg-gold-hover transition"
            >
              <Download className="w-4 h-4" /> Download Company Profile (PDF)
            </a>
            <a
              href="/line-card.pdf"
              download
              className="inline-flex items-center gap-2 border border-gray-300 text-charcoal font-semibold text-sm px-5 py-2.5 rounded-md hover:border-gold transition"
            >
              <Download className="w-4 h-4" /> Download Line Card (PDF)
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-14 grid grid-cols-2 lg:grid-cols-4 gap-6 border-y border-gray-200 py-8 text-center">
          <div><p className="text-3xl font-extrabold text-gold">10+</p><p className="text-sm text-gray-600 mt-1">Product Categories</p></div>
          <div><p className="text-3xl font-extrabold text-gold">6</p><p className="text-sm text-gray-600 mt-1">Sectors Served</p></div>
          <div><p className="text-3xl font-extrabold text-gold">20</p><p className="text-sm text-gray-600 mt-1">Dedicated Team Members</p></div>
          <div><p className="text-3xl font-extrabold text-gold">1</p><p className="text-sm text-gray-600 mt-1">Branch Office (Noida)</p></div>
        </div>
      </section>

      <section className="py-16 bg-surface border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-gray-200 rounded-lg p-8">
            <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">OUR MISSION</p>
            <p className="text-gray-700 leading-relaxed">
              To connect customer requirements with reliable sourcing and supply solutions through responsive service, quality-focused supply and long-term partnerships.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-8">
            <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">OUR VISION</p>
            <p className="text-gray-700 leading-relaxed">
              To be a trusted and preferred B2B partner for component sourcing, supply and managed manufacturing across the automotive, EV, battery, electrical and industrial sectors.
            </p>
          </div>
        </div>
      </section>

      <section id="leadership" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">WOMEN-LED LEADERSHIP</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-charcoal">Meet Our Leadership Team</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {DEFAULT_TEAM.map((m) => (
              <div key={m.name} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                <div className="bg-charcoal text-white pt-6 pb-12 px-6 text-center">
                  <h3 className="text-lg font-bold">{m.name}</h3>
                  <p className="text-gold text-xs font-semibold uppercase tracking-wider mt-1">{m.role}</p>
                </div>
                <div className="-mt-10 flex justify-center">
                  <img
                    src={m.photo_url}
                    alt={m.name}
                    className="w-24 h-24 rounded-full object-cover border-4 border-white shadow"
                  />
                </div>
                <p className="text-sm text-gray-600 text-center px-6 py-5 leading-relaxed">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
