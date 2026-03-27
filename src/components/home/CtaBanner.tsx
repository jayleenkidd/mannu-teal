import { Phone, MessageCircle } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { translations } from '../../data/translations';
import { openWhatsApp, buildBookingMessage } from '../../utils/whatsapp';

export default function CtaBanner() {
  const { t } = useLanguage();

  return (
    <section className="py-16 px-4">
      <div className="mx-auto max-w-4xl rounded-3xl bg-gradient-to-br from-amber-500 to-amber-600 p-8 text-center shadow-2xl shadow-amber-500/20 sm:p-12">
        <h2 className="text-2xl font-extrabold text-teal-950 sm:text-3xl">
          {t({ en: 'Ready to Start Your Journey?', hi: 'अपनी यात्रा शुरू करने के लिए तैयार?' })}
        </h2>
        <p className="mt-3 text-base text-gray-800">
          {t({
            en: 'Contact us now for the best rates and immediate confirmation.',
            hi: 'बेहतरीन दरों और तुरंत पुष्टि के लिए अभी संपर्क करें।',
          })}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href="tel:8384880133"
            className="flex items-center justify-center gap-2 rounded-full bg-teal-900 px-6 py-3 text-sm font-bold text-white transition-all hover:bg-teal-800"
          >
            <Phone className="h-4 w-4" />
            {t(translations.nav.callNow)} - 8384880133
          </a>
          <button
            onClick={() => openWhatsApp(buildBookingMessage({ service: 'General Enquiry' }))}
            className="flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-teal-950 transition-all hover:bg-gray-100"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp - 8384880133
          </button>
        </div>
      </div>
    </section>
  );
}
