import { MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../hooks/useLanguage';
import { translations } from '../../data/translations';
import { localPackages } from '../../data/localPackages';
import { openWhatsApp, buildLocalPackageEnquiry } from '../../utils/whatsapp';

export default function LocalPackagesPreview() {
  const { t, lang } = useLanguage();

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-transparent via-teal-500/[0.03] to-transparent">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">{t(translations.localPackages.title)}</h2>
          <p className="mt-3 text-gray-400">{t(translations.localPackages.subtitle)}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {localPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="group overflow-hidden rounded-2xl border border-teal-700/30 bg-teal-800/50 transition-all hover:border-amber-500/30 hover:shadow-lg"
            >
              <div className="relative h-40 overflow-hidden">
                <img
                  src={pkg.image}
                  alt={t(pkg.title)}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-950 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4">
                  <div className="flex items-center gap-1.5 text-amber-400">
                    <MapPin className="h-4 w-4" />
                    <span className="text-xs font-medium">{t(pkg.subtitle)}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{t(pkg.title)}</h3>
                </div>
              </div>

              <div className="p-4 space-y-2">
                {pkg.prices.map((p) => (
                  <div
                    key={p.vehicle}
                    className="flex items-center justify-between rounded-lg bg-teal-800/30 px-3 py-2"
                  >
                    <div>
                      <span className="text-sm font-medium text-white">
                        {lang === 'hi' ? p.vehicleHi : p.vehicle}
                      </span>
                      <span className="ml-2 text-xs text-gray-500">({t(p.note)})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-amber-400">
                        ₹{p.price.toLocaleString()}
                      </span>
                      <button
                        onClick={() => openWhatsApp(buildLocalPackageEnquiry(t(pkg.title), p.vehicle))}
                        className="rounded-md bg-amber-500/10 px-2 py-1 text-xs font-semibold text-amber-400 transition-colors hover:bg-amber-500/20"
                      >
                        {t(translations.localPackages.book)}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/pricing"
            className="inline-flex items-center gap-2 rounded-full border border-teal-700/30 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-teal-800/50"
          >
            {t(translations.pricing.viewPricing)}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
