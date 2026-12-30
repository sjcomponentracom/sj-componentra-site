import { useState } from 'react';
import { Phone, Mail, MapPin, ShieldCheck, ExternalLink } from 'lucide-react';
import { DEFAULT_COMPANY, CATEGORIES } from '../data/catalog';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    category: CATEGORIES[0].name,
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');
    try {
      if (isSupabaseConfigured) {
        const { error } = await supabase.from('rfq_inquiries').insert([form]);
        if (error) throw error;
      }
      setStatus('Thank you! Your RFQ has been submitted. Our team will respond promptly.');
      setForm({ name: '', company: '', phone: '', email: '', category: CATEGORIES[0].name, message: '' });
    } catch (err) {
      setStatus('Could not save RFQ: ' + (err.message || 'Please check Supabase config.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <section className="bg-charcoal text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">CONTACT &amp; RFQ</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold">Let&apos;s Talk About Your Requirement</h1>
        </div>
      </section>

      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-lg p-8 space-y-4">
              <h2 className="text-xl font-bold text-charcoal">Noida Branch Office</h2>
              <p className="flex items-start gap-3 text-sm text-gray-700">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span>{DEFAULT_COMPANY.address}</span>
              </p>
              <p className="flex items-center gap-3 text-sm text-gray-700">
                <Phone className="w-5 h-5 text-gold shrink-0" />
                <span>{DEFAULT_COMPANY.phone}</span>
              </p>
              <p className="flex items-center gap-3 text-sm text-gray-700">
                <Mail className="w-5 h-5 text-gold shrink-0" />
                <span>{DEFAULT_COMPANY.email}</span>
              </p>
              <p className="flex items-center gap-3 text-sm font-semibold text-charcoal">
                <ShieldCheck className="w-5 h-5 text-gold shrink-0" />
                <span>GSTIN: {DEFAULT_COMPANY.gstin}</span>
              </p>
              <a
                href={DEFAULT_COMPANY.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:underline pt-2"
              >
                Open in Google Maps <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="rounded-lg overflow-hidden border border-gray-200 h-72 bg-white">
              <iframe
                title="SJ Componentra Noida Office Map"
                src={DEFAULT_COMPANY.mapsEmbed}
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-lg p-8 space-y-4">
            <h2 className="text-xl font-bold text-charcoal mb-2">Submit an RFQ</h2>
            <input
              type="text"
              required
              placeholder="Your Name *"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3.5 py-2.5 text-sm"
            />
            <input
              type="text"
              placeholder="Company Name"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3.5 py-2.5 text-sm"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="tel"
                required
                placeholder="Phone Number *"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3.5 py-2.5 text-sm"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3.5 py-2.5 text-sm"
              />
            </div>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3.5 py-2.5 text-sm bg-white"
            >
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
            <textarea
              rows={4}
              placeholder="Describe your drawing, sample, quantity or specification..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3.5 py-2.5 text-sm"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gold text-charcoal font-semibold py-3 rounded-md hover:bg-gold-hover active:scale-[0.98] transition text-sm"
            >
              {loading ? 'Submitting...' : 'Submit RFQ'}
            </button>
            {status && <p className="text-sm text-charcoal font-medium pt-1">{status}</p>}
          </form>
        </div>
      </section>
    </div>
  );
}
