import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { translations } from '../../data/translations';
import { destinations } from '../../data/destinations';
import { openWhatsApp, buildRouteEnquiry } from '../../utils/whatsapp';

export default function DestinationsPreview() {
  const { t } = useLanguage();
  const featured = destinations.slice(0, 8);

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-transparent via-teal-500/[0.03] to-transparent">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">{t(translations.destinations.title)}</h2>
          <p className="mt-3 text-gray-400">{t(translations.destinations.subtitle)}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {featured.map((d) => (
            <button
              key={d.id}
              onClick={() => openWhatsApp(buildRouteEnquiry(t(d.name)))}
              className="group relative overflow-hidden rounded-xl aspect-[4/3] text-left"
            >
              <img
                src={d.image}
                alt={t(d.name)}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-950 via-teal-950/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <h3 className="text-sm font-bold text-white sm:text-base">{t(d.name)}</h3>
                <p className="text-[10px] text-gray-300 sm:text-xs">{t(d.regionLabel)}</p>
              </div>
              <div className="absolute inset-0 flex items-center justify-center bg-amber-500/0 opacity-0 transition-all group-hover:bg-amber-500/10 group-hover:opacity-100">
                <span className="rounded-full bg-amber-500 px-4 py-1.5 text-xs font-bold text-teal-950">
                  {t(translations.destinations.enquire)}
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 rounded-full border border-teal-700/30 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-teal-800/50"
          >
            {t(translations.destinations.viewAll)}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
