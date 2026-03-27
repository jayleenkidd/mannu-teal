import { useState } from 'react';
import { Phone, MapPin, Clock, MessageCircle, Send, Navigation } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import { useLanguage } from '../hooks/useLanguage';
import { translations } from '../data/translations';
import { openWhatsApp, buildBookingMessage, getWhatsAppUrl } from '../utils/whatsapp';

const serviceOptions = [
  { en: 'Airport Transfer', hi: 'एयरपोर्ट ट्रांसफर' },
  { en: 'Railway Station', hi: 'रेलवे स्टेशन' },
  { en: 'Local Sightseeing', hi: 'लोकल दर्शन' },
  { en: 'Outstation Trip', hi: 'आउटस्टेशन ट्रिप' },
  { en: 'Wedding Transport', hi: 'शादी ट्रांसपोर्ट' },
  { en: 'Other', hi: 'अन्य' },
];

const vehicleOptions = [
  { en: 'Sedan', hi: 'सेडान' },
  { en: 'Ertiga (SUV)', hi: 'अर्टिगा (SUV)' },
  { en: 'Innova', hi: 'इनोवा' },
  { en: 'Innova Crysta', hi: 'इनोवा क्रिस्टा' },
  { en: 'Tempo Traveller (17S)', hi: 'टेम्पो ट्रैवलर (17S)' },
  { en: 'Tempo Traveller (20S)', hi: 'टेम्पो ट्रैवलर (20S)' },
];

export default function ContactPage() {
  const { t } = useLanguage();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: '',
    vehicle: '',
    date: '',
    pickup: '',
    drop: '',
    message: '',
  });

  const update = (key: string, val: string) => setForm((p) => ({ ...p, [key]: val }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openWhatsApp(
      buildBookingMessage({
        name: form.name,
        phone: form.phone,
        service: form.service,
        vehicle: form.vehicle,
        date: form.date,
        pickup: form.pickup,
        drop: form.drop,
        extra: form.message,
      })
    );
  };

  return (
    <>
      <PageHero
        title={t(translations.contact.title)}
        subtitle={t(translations.contact.subtitle)}
        image="https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750"
      />

      <section className="py-16 px-4">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <h2 className="text-xl font-bold text-white mb-6">
                {t({ en: 'Send Booking Request', hi: 'बुकिंग अनुरोध भेजें' })}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-gray-400">{t(translations.contact.name)}</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => update('name', e.target.value)}
                      className="w-full rounded-lg border border-teal-700/30 bg-teal-900/50 px-3 py-2.5 text-sm text-white outline-none focus:border-amber-500/50"
                      required
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-gray-400">{t(translations.contact.phone)}</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      className="w-full rounded-lg border border-teal-700/30 bg-teal-900/50 px-3 py-2.5 text-sm text-white outline-none focus:border-amber-500/50"
                      required
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-gray-400">{t(translations.contact.service)}</label>
                    <select
                      value={form.service}
                      onChange={(e) => update('service', e.target.value)}
                      className="w-full rounded-lg border border-teal-700/30 bg-teal-900/50 px-3 py-2.5 text-sm text-white outline-none focus:border-amber-500/50"
                    >
                      <option value="" className="bg-teal-950">--</option>
                      {serviceOptions.map((o) => (
                        <option key={o.en} value={o.en} className="bg-teal-950">{t(o)}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-gray-400">{t(translations.contact.vehiclePref)}</label>
                    <select
                      value={form.vehicle}
                      onChange={(e) => update('vehicle', e.target.value)}
                      className="w-full rounded-lg border border-teal-700/30 bg-teal-900/50 px-3 py-2.5 text-sm text-white outline-none focus:border-amber-500/50"
                    >
                      <option value="" className="bg-teal-950">--</option>
                      {vehicleOptions.map((o) => (
                        <option key={o.en} value={o.en} className="bg-teal-950">{t(o)}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-gray-400">{t(translations.contact.date)}</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => update('date', e.target.value)}
                    className="w-full rounded-lg border border-teal-700/30 bg-teal-900/50 px-3 py-2.5 text-sm text-white outline-none focus:border-amber-500/50"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-gray-400">{t(translations.contact.pickupLocation)}</label>
                    <input
                      type="text"
                      value={form.pickup}
                      onChange={(e) => update('pickup', e.target.value)}
                      className="w-full rounded-lg border border-teal-700/30 bg-teal-900/50 px-3 py-2.5 text-sm text-white outline-none focus:border-amber-500/50"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-gray-400">{t(translations.contact.dropLocation)}</label>
                    <input
                      type="text"
                      value={form.drop}
                      onChange={(e) => update('drop', e.target.value)}
                      className="w-full rounded-lg border border-teal-700/30 bg-teal-900/50 px-3 py-2.5 text-sm text-white outline-none focus:border-amber-500/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-gray-400">{t(translations.contact.message)}</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    rows={3}
                    className="w-full rounded-lg border border-teal-700/30 bg-teal-900/50 px-3 py-2.5 text-sm text-white outline-none resize-none focus:border-amber-500/50"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-6 py-3 text-base font-bold text-white transition-all hover:bg-green-500"
                >
                  <Send className="h-5 w-5" />
                  {t(translations.contact.send)}
                </button>
              </form>
            </div>

            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-xl font-bold text-white mb-4">
                {t(translations.contact.orCall)}
              </h2>

              <a
                href="tel:8384880133"
                className="flex items-center gap-4 rounded-2xl border border-teal-700/30 bg-teal-800/50 p-5 transition-all hover:border-amber-500/30"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10">
                  <Phone className="h-5 w-5 text-amber-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">{t({ en: 'Primary', hi: 'प्राथमिक' })}</p>
                  <p className="text-lg font-bold text-white">8384880133</p>
                </div>
              </a>

              <a
                href="tel:8279637206"
                className="flex items-center gap-4 rounded-2xl border border-teal-700/30 bg-teal-800/50 p-5 transition-all hover:border-amber-500/30"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10">
                  <Phone className="h-5 w-5 text-amber-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">{t({ en: 'Secondary', hi: 'द्वितीयक' })}</p>
                  <p className="text-lg font-bold text-white">8279637206</p>
                </div>
              </a>

              <a
                href={getWhatsAppUrl('Hi, I need information about your taxi services.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-teal-700/30 bg-teal-800/50 p-5 transition-all hover:border-green-500/30"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10">
                  <MessageCircle className="h-5 w-5 text-green-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">WhatsApp</p>
                  <p className="text-lg font-bold text-white">8384880133</p>
                </div>
              </a>

              <div className="rounded-2xl border border-teal-700/30 bg-teal-800/50 p-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                  <div>
                    <h3 className="font-semibold text-white">{t(translations.contact.address)}</h3>
                    <p className="mt-1 text-sm text-gray-400">
                      C-42 Ram Nagar Colony, Balaji Puram, Mathura, Uttar Pradesh
                    </p>
                    <a
                      href="https://maps.app.goo.gl/xieJx6DdTstcom9v6"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-amber-400 hover:text-amber-300"
                    >
                      <Navigation className="h-3.5 w-3.5" />
                      {t(translations.contact.getDirections)}
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-teal-700/30 bg-teal-800/50 p-5">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-amber-400" />
                  <div>
                    <h3 className="font-semibold text-white">{t(translations.contact.hours)}</h3>
                    <p className="text-sm text-gray-400">{t(translations.contact.alwaysOpen)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-teal-700/30">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3536.4!2d77.6737!3d27.4924!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDI5JzMyLjYiTiA3N8KwNDAnMjUuMyJF!5e0!3m2!1sen!2sin!4v1"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Our Location"
            className="w-full"
          />
        </div>
      </section>
    </>
  );
}
