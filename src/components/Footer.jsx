import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ShieldCheck, Download } from 'lucide-react';
import { DEFAULT_COMPANY, CATEGORIES } from '../data/catalog';
import SJLogo from './SJLogo';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-gray-300">
      <div className="bg-gold text-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider opacity-80">
              Trading | Sourcing | Managed Manufacturing
            </p>
            <h3 className="text-2xl font-bold mt-1">From Drawing to Delivery, Experience Reliability</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="/company-profile.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-white text-charcoal font-semibold text-sm px-5 py-3 rounded-md hover:bg-gray-100 transition"
            >
              <Download className="w-4 h-4" /> Company Profile (PDF)
            </a>
            <Link
              to="/contact"
              className="bg-charcoal text-white font-semibold text-sm px-6 py-3 rounded-md hover:bg-charcoal-light active:scale-[0.98] transition shrink-0"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-9 h-9 rounded-lg bg-charcoal-light border border-gold/40 flex items-center justify-center">
              <SJLogo className="w-6 h-6" />
            </div>
            <div>
              <div className="font-extrabold text-lg text-white leading-tight">
                SJ <span className="text-gold">Componentra</span>
              </div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400">Private Limited</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-gray-400">
            Your trusted B2B sourcing and supply partner for OEMs and industries across automotive, EV &amp; battery, home appliance, electrical and industrial sectors.
          </p>
          <div className="mt-4 flex items-center gap-2 text-xs text-gold font-medium">
            <ShieldCheck className="w-4 h-4" /> GSTIN: {DEFAULT_COMPANY.gstin}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Company</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/" className="hover:text-gold transition">Home</Link></li>
            <li><Link to="/about" className="hover:text-gold transition">About Us</Link></li>
            <li><Link to="/services" className="hover:text-gold transition">Services &amp; Process</Link></li>
            <li><Link to="/segments" className="hover:text-gold transition">Segments</Link></li>
            <li><Link to="/blog" className="hover:text-gold transition">Blog &amp; Insights</Link></li>
            <li><Link to="/careers" className="hover:text-gold transition">Careers</Link></li>
            <li><Link to="/admin" className="hover:text-gold transition text-gray-500">Admin Panel</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Key Categories</h4>
          <ul className="space-y-2.5 text-sm">
            {CATEGORIES.slice(0, 7).map((cat) => (
              <li key={cat.slug}><Link to={`/products/${cat.slug}`} className="hover:text-gold transition">{cat.name}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Noida Office</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="flex items-start gap-2.5"><MapPin className="w-4 h-4 text-gold mt-0.5 shrink-0" /><span>{DEFAULT_COMPANY.address}</span></li>
            <li className="flex items-center gap-2.5"><Phone className="w-4 h-4 text-gold shrink-0" /><a href={`tel:${DEFAULT_COMPANY.phone.replace(/\s+/g, '')}`} className="hover:text-gold">{DEFAULT_COMPANY.phone}</a></li>
            <li className="flex items-center gap-2.5"><Mail className="w-4 h-4 text-gold shrink-0" /><a href={`mailto:${DEFAULT_COMPANY.email}`} className="hover:text-gold">{DEFAULT_COMPANY.email}</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800 py-5 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} SJ Componentra Private Limited. All rights reserved.
      </div>
    </footer>
  );
}
