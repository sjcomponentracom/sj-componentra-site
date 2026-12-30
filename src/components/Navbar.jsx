import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';

export default function Navbar() {
  const [openProducts, setOpenProducts] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path ? 'text-gold font-semibold' : 'text-charcoal';

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-extrabold text-xl tracking-tight text-charcoal">
          <span className="w-8 h-8 rounded bg-charcoal text-gold flex items-center justify-center text-sm font-bold">
            SJ
          </span>
          <span>
            SJ <span className="text-gold">Componentra</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          <Link to="/" className={`${isActive('/')} hover:text-gold transition`}>
            Home
          </Link>
          <Link to="/about" className={`${isActive('/about')} hover:text-gold transition`}>
            About Us
          </Link>
          <div
            className="relative"
            onMouseEnter={() => setOpenProducts(true)}
            onMouseLeave={() => setOpenProducts(false)}
          >
            <button
              type="button"
              onClick={() => setOpenProducts((v) => !v)}
              className={`flex items-center gap-1 py-2 hover:text-gold transition ${
                location.pathname.startsWith('/products') ? 'text-gold font-semibold' : 'text-charcoal'
              }`}
            >
              Products <ChevronDown className="w-4 h-4" />
            </button>
            {openProducts && (
              <div className="absolute left-0 top-full w-72 bg-white border border-gray-200 shadow-lg rounded-md py-2 max-h-[75vh] overflow-y-auto">
                <Link
                  to="/products"
                  onClick={() => setOpenProducts(false)}
                  className="block px-4 py-2 text-sm font-semibold text-gold border-b border-gray-100 hover:bg-surface"
                >
                  All Product Categories
                </Link>
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/products/${cat.slug}`}
                    onClick={() => setOpenProducts(false)}
                    className="block px-4 py-2 text-sm text-charcoal hover:bg-surface hover:text-gold transition"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link to="/services" className={`${isActive('/services')} hover:text-gold transition`}>
            Services
          </Link>
          <Link to="/segments" className={`${isActive('/segments')} hover:text-gold transition`}>
            Segments
          </Link>
          <Link to="/blog" className={`${isActive('/blog')} hover:text-gold transition`}>
            Blog
          </Link>
          <Link to="/careers" className={`${isActive('/careers')} hover:text-gold transition`}>
            Careers
          </Link>
          <Link to="/contact" className={`${isActive('/contact')} hover:text-gold transition`}>
            Contact
          </Link>
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/contact"
            className="bg-gold text-charcoal font-semibold text-sm px-5 py-2 rounded-md hover:bg-gold-hover active:scale-[0.98] transition"
          >
            Submit RFQ
          </Link>
        </div>

        <button
          type="button"
          className="lg:hidden p-2 text-charcoal"
          aria-label="Toggle Menu"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 px-4 py-4 space-y-2 max-h-[80vh] overflow-y-auto">
          {[
            ['/', 'Home'],
            ['/about', 'About Us'],
            ['/products', 'Products'],
            ['/services', 'Services'],
            ['/segments', 'Segments'],
            ['/blog', 'Blog'],
            ['/careers', 'Careers'],
            ['/contact', 'Contact'],
          ].map(([to, label]) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-charcoal border-b border-gray-100 hover:text-gold"
            >
              {label}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setMobileOpen(false)}
            className="block mt-3 py-2.5 text-center bg-gold text-charcoal font-semibold rounded-md text-sm"
          >
            Submit RFQ
          </Link>
        </div>
      )}
    </header>
  );
}
