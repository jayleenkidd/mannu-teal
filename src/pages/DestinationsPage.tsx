import { useState } from 'react';
import { Compass } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import { useLanguage } from '../hooks/useLanguage';
import { translations } from '../data/translations';
import { destinations, regions } from '../data/destinations';
import { openWhatsApp, buildRouteEnquiry } from '../utils/whatsapp';

export default function DestinationsPage() {
  const { t } = useLanguage();
  const [activeRegion, setActiveRegion] = useState('all');
  const [showPilgrimage, setShowPilgrimage] = useState(false);

  const filtered = destinations.filter((d) => {
    if (showPilgrimage) return d.isPilgrimage;
    if (activeRegion === 'all') return true;
    return d.region === activeRegion;
  });

  return (
    <>
      <PageHero
        title={t(translations.destinations.title)}
        subtitle={t(translations.destinations.subtitle)}
        image="https://images.pexels.com/photos/2132180/pexels-photo-2132180.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750"
      />

      <section className="py-16 px-4">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-wrap gap-2">
            <button
              onClick={() => { setShowPilgrimage(false); setActiveRegion('all'); }}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeRegion === 'all' && !showPilgrimage
                  ? 'bg-amber-500 text-teal-950'
                  : 'border border-teal-700/30 text-gray-400 hover:bg-teal-800/50'
              }`}
            >
              {t(translations.destinations.allRegions)}
            </button>
            {regions.filter((r) => r.id !== 'all').map((r) => (
              <button
                key={r.id}
                onClick={() => { setShowPilgrimage(false); setActiveRegion(r.id); }}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  activeRegion === r.id && !showPilgrimage
                    ? 'bg-amber-500 text-teal-950'
                    : 'border border-teal-700/30 text-gray-400 hover:bg-teal-800/50'
                }`}
              >
                {t(r.label)}
              </button>
            ))}
            <button
              onClick={() => { setShowPilgrimage(!showPilgrimage); setActiveRegion('all'); }}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                showPilgrimage
                  ? 'bg-amber-500 text-teal-950'
                  : 'border border-teal-700/30 text-gray-400 hover:bg-teal-800/50'
              }`}
            >
              {t(translations.destinations.pilgrimage)}
            </button>
          </div>

          <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            {filtered.map((d) => (
              <div
                key={d.id}
                className="group overflow-hidden rounded-2xl border border-teal-700/30 bg-teal-800/50 transition-all hover:border-amber-500/30"
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={d.image}
                    alt={t(d.name)}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-950 to-transparent" />
                  {d.isPilgrimage && (
                    <span className="absolute top-2 right-2 rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-semibold text-amber-400 backdrop-blur-sm">
                      {t(translations.destinations.pilgrimage)}
                    </span>
                  )}
                  <div className="absolute bottom-3 left-3">
                    <h3 className="text-base font-bold text-white">{t(d.name)}</h3>
                    <p className="text-xs text-gray-300">{t(d.regionLabel)}</p>
                  </div>
                </div>
                <div className="p-3">
                  <p className="text-xs text-gray-400 line-clamp-2">{t(d.description)}</p>
                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() => openWhatsApp(buildRouteEnquiry(t(d.name)))}
                      className="flex-1 rounded-lg bg-amber-500 px-3 py-2 text-xs font-bold text-teal-950 transition-all hover:bg-amber-400"
                    >
                      {t(translations.destinations.bookTrip)}
                    </button>
                    <button
                      onClick={() => openWhatsApp(buildRouteEnquiry(t(d.name)))}
                      className="flex-1 rounded-lg border border-teal-700/30 px-3 py-2 text-xs font-medium text-white hover:bg-teal-800/50"
                    >
                      {t(translations.destinations.enquire)}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="py-20 text-center">
              <Compass className="mx-auto h-12 w-12 text-gray-600" />
              <p className="mt-4 text-gray-500">No destinations found for this filter.</p>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="mx-auto max-w-3xl text-center">
          <div className="rounded-2xl border border-teal-700/30 bg-teal-800/50 p-8">
            <h3 className="text-xl font-bold text-white">
              {t({ en: 'Don\'t see your destination?', hi: 'अपना गंतव्य नहीं दिख रहा?' })}
            </h3>
            <p className="mt-2 text-sm text-gray-400">
              {t({
                en: 'We travel to many more destinations across North India. Contact us for a custom quote!',
                hi: 'हम उत्तर भारत के कई और गंतव्यों की यात्रा करते हैं। कस्टम कोट के लिए संपर्क करें!',
              })}
            </p>
            <button
              onClick={() => openWhatsApp('Hi, I want to travel to a destination not listed on your website. Can you help?')}
              className="mt-5 rounded-full bg-amber-500 px-6 py-3 text-sm font-bold text-teal-950 hover:bg-amber-400"
            >
              {t(translations.services.enquire)}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
