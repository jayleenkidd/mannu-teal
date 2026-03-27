import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Users, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { translations } from '../../data/translations';
import { vehicles } from '../../data/fleet';
import { openWhatsApp, buildVehicleEnquiry } from '../../utils/whatsapp';

export default function FleetPreview() {
  const { t } = useLanguage();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (scrollRef.current) {
      const amount = dir === 'left' ? -300 : 300;
      scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">{t(translations.fleet.title)}</h2>
            <p className="mt-3 text-gray-400">{t(translations.fleet.subtitle)}</p>
          </div>
          <div className="hidden gap-2 sm:flex">
            <button
              onClick={() => scroll('left')}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-teal-700/30 text-gray-400 transition-colors hover:bg-teal-800/50 hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-teal-700/30 text-gray-400 transition-colors hover:bg-teal-800/50 hover:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
        >
          {vehicles.map((v) => (
            <div
              key={v.id}
              className="w-72 shrink-0 snap-start overflow-hidden rounded-2xl border border-teal-700/30 bg-teal-800/50 transition-all hover:border-amber-500/30"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={v.image}
                  alt={t(v.name)}
                  className="h-full w-full object-cover"
                />
                <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-teal-950/80 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                  <Users className="h-3.5 w-3.5 text-amber-400" />
                  {v.capacity} {t(translations.fleet.passengers)}
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-base font-bold text-white">{t(v.name)}</h3>
                <p className="mt-1 text-xs text-gray-400">
                  {t(translations.fleet.bestFor)}: {t(v.bestFor)}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-gray-500">{t(translations.fleet.startingFrom)}</span>
                    <span className="ml-1 text-lg font-bold text-amber-400">
                      ₹{v.plainRate}{t(translations.fleet.perKm)}
                    </span>
                  </div>
                  <button
                    onClick={() => openWhatsApp(buildVehicleEnquiry(t(v.name)))}
                    className="rounded-lg bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-400 transition-colors hover:bg-amber-500/20"
                  >
                    {t(translations.nav.bookNow)}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/fleet"
            className="inline-flex items-center gap-2 rounded-full border border-teal-700/30 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-teal-800/50"
          >
            {t(translations.fleet.viewAll)}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
