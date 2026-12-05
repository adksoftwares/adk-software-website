import { MessageCircle } from 'lucide-react';

export default function WhatsAppWidget() {
  return (
    <a
      href="https://wa.me/94723440137"
      target="_blank"
      rel="noopener noreferrer"
      title="Chat on WhatsApp (+94 72 344 0137)"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5"
    >
      <MessageCircle size={22} />
    </a>
  );
}
