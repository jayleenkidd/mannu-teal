import { Link } from 'react-router-dom';
import { Plane, Brain as Train, Map, Navigation, Heart, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { translations } from '../../data/translations';
import { openWhatsApp, buildServiceEnquiry } from '../../utils/whatsapp';

const services = [
  { key: 'airport' as const, icon: Plane, color: 'from-sky-500/20 to-sky-500/5', iconColor: 'text-sky-400', borderColor: 'border-sky-500/20' },
  { key: 'railway' as const, icon: Train, color: 'from-emerald-500/20 to-emerald-500/5', iconColor: 'text-emerald-400', borderColor: 'border-emerald-500/20' },
  { key: 'sightseeing' as const, icon: Map, color: 'from-amber-500/20 to-amber-500/5', iconColor: 'text-amber-400', borderColor: 'border-amber-500/20' },
  { key: 'outstation' as const, icon: Navigation, color: 'from-rose-500/20 to-rose-500/5', iconColor: 'text-rose-400', borderColor: 'border-rose-500/20' },
  { key: 'wedding' as const, icon: Heart, color: 'from-pink-500/20 to-pink-500/5', iconColor: 'text-pink-400', borderColor: 'border-pink-500/20' },
];

export default function ServicesPreview() {
  const { t } = useLanguage();

  return (
    <section className="py-20 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">{t(translations.services.title)}</h2>
          <p className="mt-3 text-gray-400">{t(translations.services.subtitle)}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const data = translations.services[s.key];
            return (
              <div
                key={s.key}
                className={`group relative rounded-2xl border ${s.borderColor} bg-gradient-to-br ${s.color} p-6 transition-all hover:scale-[1.02] hover:shadow-lg`}
              >
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-800/30 ${s.iconColor}`}>
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-white">{t(data.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">{t(data.short)}</p>
                <button
                  onClick={() => openWhatsApp(buildServiceEnquiry(t(data.title)))}
                  className="mt-4 flex items-center gap-1 text-sm font-semibold text-amber-400 transition-colors hover:text-amber-300"
                >
                  {t(translations.services.enquire)}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-full border border-teal-700/30 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-teal-800/50"
          >
            {t(translations.services.viewAll)}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
