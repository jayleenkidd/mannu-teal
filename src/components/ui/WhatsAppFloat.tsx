import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../../utils/whatsapp';

export default function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl('Hi, I would like to know more about your taxi services.')}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 right-4 z-50 md:bottom-6 md:right-6 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg shadow-green-500/30 transition-all hover:scale-110 hover:bg-green-600 hover:shadow-green-500/40 animate-bounce-gentle"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-7 w-7 fill-white" />
    </a>
  );
}
