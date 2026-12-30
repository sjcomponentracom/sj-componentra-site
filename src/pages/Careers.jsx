import { Mail } from 'lucide-react';
import { DEFAULT_COMPANY } from '../data/catalog';

export default function Careers() {
  return (
    <div>
      <section className="bg-charcoal text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">CAREERS</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold">Grow with SJ Componentra</h1>
          <p className="text-gray-300 mt-3 max-w-2xl">
            Join a women-led team that believes in teamwork, dedication and equal opportunity. We are always looking for passionate people in sourcing, sales &amp; marketing, and HR &amp; admin.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {['Sourcing Executive', 'Sales & Marketing Executive', 'HR & Admin Coordinator'].map((role) => (
              <div key={role} className="border border-gray-200 rounded-lg p-6 bg-surface">
                <h2 className="font-bold text-charcoal text-lg">{role}</h2>
                <p className="text-sm text-gray-600 mt-1">Noida (Sector 49) · Full-time</p>
              </div>
            ))}
          </div>

          <a
            href={`mailto:${DEFAULT_COMPANY.email}?subject=Job%20Application%20-%20SJ%20Componentra`}
            className="inline-flex items-center gap-2 bg-gold text-charcoal font-semibold text-sm px-6 py-3 rounded-md hover:bg-gold-hover transition"
          >
            <Mail className="w-4 h-4" /> Send Resume to {DEFAULT_COMPANY.email}
          </a>
        </div>
      </section>
    </div>
  );
}
