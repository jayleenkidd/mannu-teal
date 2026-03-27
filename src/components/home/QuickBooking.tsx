import { useState } from 'react';
import { Send } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { translations } from '../../data/translations';
import { openWhatsApp, buildBookingMessage } from '../../utils/whatsapp';

const serviceOptions = [
  { en: 'Airport Transfer', hi: 'एयरपोर्ट ट्रांसफर' },
  { en: 'Railway Station', hi: 'रेलवे स्टेशन' },
  { en: 'Local Sightseeing', hi: 'लोकल दर्शन' },
  { en: 'Outstation Trip', hi: 'आउटस्टेशन ट्रिप' },
  { en: 'Wedding Transport', hi: 'शादी ट्रांसपोर्ट' },
];

const vehicleOptions = [
  { en: 'Sedan', hi: 'सेडान' },
  { en: 'Ertiga (SUV)', hi: 'अर्टिगा (SUV)' },
  { en: 'Innova', hi: 'इनोवा' },
  { en: 'Innova Crysta', hi: 'इनोवा क्रिस्टा' },
  { en: 'Tempo Traveller', hi: 'टेम्पो ट्रैवलर' },
];

export default function QuickBooking() {
  const { t } = useLanguage();
  const [service, setService] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [date, setDate] = useState('');
  const [pickup, setPickup] = useState('');
  const [drop, setDrop] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openWhatsApp(buildBookingMessage({ service, vehicle, date, pickup, drop }));
  };

  return (
    <section className="relative -mt-16 z-10 mx-auto max-w-5xl px-4">
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-teal-700/30 bg-teal-900/90 p-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-6"
      >
        <h2 className="mb-4 text-lg font-bold text-white">{t(translations.quickBooking.title)}</h2>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-400">
              {t(translations.quickBooking.serviceType)}
            </label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded-lg border border-teal-700/30 bg-teal-900/50 px-3 py-2.5 text-sm text-white outline-none transition-colors focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30"
            >
              <option value="" className="bg-teal-950">{t(translations.quickBooking.selectService)}</option>
              {serviceOptions.map((opt) => (
                <option key={opt.en} value={opt.en} className="bg-teal-950">{t(opt)}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-gray-400">
              {t(translations.quickBooking.vehicle)}
            </label>
            <select
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value)}
              className="w-full rounded-lg border border-teal-700/30 bg-teal-900/50 px-3 py-2.5 text-sm text-white outline-none transition-colors focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30"
            >
              <option value="" className="bg-teal-950">{t(translations.quickBooking.selectVehicle)}</option>
              {vehicleOptions.map((opt) => (
                <option key={opt.en} value={opt.en} className="bg-teal-950">{t(opt)}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-gray-400">
              {t(translations.quickBooking.travelDate)}
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-lg border border-teal-700/30 bg-teal-900/50 px-3 py-2.5 text-sm text-white outline-none transition-colors focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-gray-400">
              {t(translations.quickBooking.pickup)}
            </label>
            <input
              type="text"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              placeholder={t(translations.quickBooking.pickup)}
              className="w-full rounded-lg border border-teal-700/30 bg-teal-900/50 px-3 py-2.5 text-sm text-white placeholder:text-gray-600 outline-none transition-colors focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-gray-400">
              {t(translations.quickBooking.drop)}
            </label>
            <input
              type="text"
              value={drop}
              onChange={(e) => setDrop(e.target.value)}
              placeholder={t(translations.quickBooking.drop)}
              className="w-full rounded-lg border border-teal-700/30 bg-teal-900/50 px-3 py-2.5 text-sm text-white placeholder:text-gray-600 outline-none transition-colors focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30"
            />
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-green-500 hover:shadow-lg hover:shadow-green-500/20"
            >
              <Send className="h-4 w-4" />
              {t(translations.quickBooking.enquireWhatsapp)}
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
