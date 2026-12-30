import { useState, useMemo, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, X, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CATEGORIES } from '../data/catalog';

export default function Navbar() {
  const [openProducts, setOpenProducts] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const searchRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) =>
    location.pathname === path ? 'text-gold font-semibold' : 'text-charcoal';

  const allItems = useMemo(() => {
    const list = [];
    CATEGORIES.forEach((cat) => {
      list.push({
        type: 'Category',
        name: cat.name,
        sub: cat.domain,
        url: `/products/${cat.slug}`,
      });
      cat.items.forEach((it) => {
        list.push({
          type: 'Product',
          name: it.name,
          sub: cat.name,
          url: `/products/${cat.slug}/${it.slug}`,
        });
      });
    });
    return list;
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allItems
      .filter((item) => item.name.toLowerCase().includes(q) || item.sub.toLowerCase().includes(q))
      .slice(0, 8);
  }, [query, allItems]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSearch(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (url) => {
    setQuery('');
    setShowSearch(false);
    setMobileOpen(false);
    navigate(url);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-10 h-10 rounded-lg bg-charcoal border border-gold/40 flex items-center justify-center overflow-hidden p-1.5 shrink-0">
            <img
              src="/logo.png"
              alt="SJ Componentra Logo"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="leading-tight hidden sm:block">
            <div className="font-extrabold text-lg tracking-tight text-charcoal">
              SJ <span className="text-gold">Componentra</span>
            </div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500 -mt-0.5">
              Private Limited
            </div>
          </div>
        </Link>

        {/* Global Live Product Search Box */}
        <div ref={searchRef} className="relative flex-1 max-w-xs sm:max-w-sm">
          <div className="flex items-center border border-gray-300 rounded-md bg-surface focus-within:border-gold focus-within:ring-1 focus-within:ring-gold/40 px-2.5 py-1.5 transition">
            <Search className="w-4 h-4 text-gray-500 shrink-0" />
            <input
              type="text"
              value={query}
              onFocus={() => setShowSearch(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowSearch(true);
              }}
              placeholder="Search products, busbars, fuses..."
              className="w-full bg-transparent text-xs sm:text-sm text-charcoal placeholder:text-gray-400 focus:outline-none px-2"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} className="text-gray-400 hover:text-charcoal">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          {showSearch && query.trim().length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-gray-200 rounded-md shadow-xl z-50 max-h-80 overflow-y-auto">
              {searchResults.length === 0 ? (
                <p className="px-4 py-3 text-xs text-gray-500">No products found for &quot;{query}&quot;</p>
              ) : (
                searchResults.map((res) => (
                  <button
                    key={res.url + res.name}
                    type="button"
                    onClick={() => handleSelect(res.url)}
                    className="w-full text-left px-4 py-2.5 hover:bg-surface border-b border-gray-100 last:border-b-0 flex items-center justify-between gap-2 transition"
                  >
                    <div>
                      <p className="text-sm font-semibold text-charcoal">{res.name}</p>
                      <p className="text-[11px] text-gray-500">{res.sub}</p>
                    </div>
                    <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-gold/15 text-gold shrink-0">
                      {res.type}
                    </span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        <nav className="hidden lg:flex items-center gap-5 text-sm font-medium shrink-0">
          <Link to="/" className={`${isActive('/')} hover:text-gold transition`}>Home</Link>
          <Link to="/about" className={`${isActive('/about')} hover:text-gold transition`}>About</Link>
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
              Products <ChevronDown className={`w-4 h-4 transition ${openProducts ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {openProducts && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 top-full w-80 bg-white border border-gray-200 shadow-xl rounded-md py-2 max-h-[75vh] overflow-y-auto"
                >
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
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <Link to="/services" className={`${isActive('/services')} hover:text-gold transition`}>Services</Link>
          <Link to="/segments" className={`${isActive('/segments')} hover:text-gold transition`}>Segments</Link>
          <Link to="/blog" className={`${isActive('/blog')} hover:text-gold transition`}>Blog</Link>
          <Link to="/contact" className={`${isActive('/contact')} hover:text-gold transition`}>Contact</Link>
        </nav>

        <div className="hidden lg:flex items-center shrink-0">
          <Link
            to="/contact"
            className="bg-gold text-charcoal font-semibold text-sm px-4 py-2 rounded-md hover:bg-gold-hover active:scale-[0.98] transition shadow-sm"
          >
            Submit RFQ
          </Link>
        </div>

        <button
          type="button"
          className="lg:hidden p-2 text-charcoal shrink-0"
          aria-label="Toggle Menu"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-white border-t border-gray-200 px-4 overflow-hidden"
          >
            <div className="py-4 space-y-1 max-h-[80vh] overflow-y-auto">
              <Link to="/" onClick={() => setMobileOpen(false)} className="block py-2.5 text-sm font-medium border-b border-gray-100">Home</Link>
              <Link to="/about" onClick={() => setMobileOpen(false)} className="block py-2.5 text-sm font-medium border-b border-gray-100">About Us</Link>
              <button
                type="button"
                onClick={() => setMobileProductsOpen((v) => !v)}
                className="w-full flex items-center justify-between py-2.5 text-sm font-medium border-b border-gray-100"
              >
                <span>Products</span>
                <ChevronDown className={`w-4 h-4 transition ${mobileProductsOpen ? 'rotate-180' : ''}`} />
              </button>
              {mobileProductsOpen && (
                <div className="pl-3 py-1 space-y-1 bg-surface rounded">
                  {CATEGORIES.map((c) => (
                    <Link
                      key={c.slug}
                      to={`/products/${c.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="block py-1.5 text-xs text-gray-700 hover:text-gold"
                    >
                      {c.name}
                    </Link>
                  ))}
                </div>
              )}
              <Link to="/services" onClick={() => setMobileOpen(false)} className="block py-2.5 text-sm font-medium border-b border-gray-100">Services</Link>
              <Link to="/segments" onClick={() => setMobileOpen(false)} className="block py-2.5 text-sm font-medium border-b border-gray-100">Segments</Link>
              <Link to="/blog" onClick={() => setMobileOpen(false)} className="block py-2.5 text-sm font-medium border-b border-gray-100">Blog</Link>
              <Link to="/careers" onClick={() => setMobileOpen(false)} className="block py-2.5 text-sm font-medium border-b border-gray-100">Careers</Link>
              <Link to="/contact" onClick={() => setMobileOpen(false)} className="block py-2.5 text-sm font-medium border-b border-gray-100">Contact</Link>
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="block mt-3 py-3 text-center bg-gold text-charcoal font-semibold rounded-md text-sm"
              >
                Submit RFQ
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
