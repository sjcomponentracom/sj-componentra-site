import { MessageCircle } from 'lucide-react';
import { DEFAULT_COMPANY } from '../data/catalog';

export default function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${DEFAULT_COMPANY.whatsapp}?text=${encodeURIComponent(
        'Hello SJ Componentra, I would like to enquire about industrial components.'
      )}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 bg-[#25D366] text-white p-3.5 rounded-full shadow-lg hover:scale-105 active:scale-95 transition"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
}
