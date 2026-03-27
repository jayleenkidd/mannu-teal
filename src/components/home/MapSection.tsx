import { MapPin, Phone, MessageCircle } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { translations } from '../../data/translations';
import { getWhatsAppUrl } from '../../utils/whatsapp';

export default function MapSection() {
  const { t } = useLanguage();

  return (
    <section className="py-20 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">{t(translations.contact.title)}</h2>
          <p className="mt-3 text-gray-400">{t(translations.contact.subtitle)}</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 overflow-hidden rounded-2xl border border-teal-700/30">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3536.4!2d77.6737!3d27.4924!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDI5JzMyLjYiTiA3N8KwNDAnMjUuMyJF!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mannu Tour and Travels Location"
              className="w-full"
            />
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-teal-700/30 bg-teal-800/50 p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-amber-400" />
                <div>
                  <h3 className="font-semibold text-white">{t(translations.contact.address)}</h3>
                  <p className="mt-1 text-sm text-gray-400">
                    C-42 Ram Nagar Colony, Balaji Puram, Mathura, Uttar Pradesh
                  </p>
                  <a
                    href="https://maps.app.goo.gl/xieJx6DdTstcom9v6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-sm font-medium text-amber-400 hover:text-amber-300"
                  >
                    {t(translations.contact.getDirections)} &rarr;
                  </a>
                </div>
              </div>
            </div>

            <a
              href="tel:8384880133"
              className="flex items-center gap-3 rounded-2xl border border-teal-700/30 bg-teal-800/50 p-6 transition-all hover:border-amber-500/30"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10">
                <Phone className="h-5 w-5 text-amber-400" />
              </div>
              <div>
                <p className="text-sm text-gray-400">{t(translations.nav.callNow)}</p>
                <p className="text-lg font-bold text-white">8384880133</p>
              </div>
            </a>

            <a
              href={getWhatsAppUrl('Hi, I would like to book a ride.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-2xl border border-teal-700/30 bg-teal-800/50 p-6 transition-all hover:border-green-500/30"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10">
                <MessageCircle className="h-5 w-5 text-green-400" />
              </div>
              <div>
                <p className="text-sm text-gray-400">WhatsApp</p>
                <p className="text-lg font-bold text-white">8384880133</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
