import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { translations } from '../../data/translations';
import { vehicles } from '../../data/fleet';

export default function PricingPreview() {
  const { t } = useLanguage();

  return (
    <section className="py-20 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">{t(translations.pricing.title)}</h2>
          <p className="mt-3 text-gray-400">{t(translations.pricing.subtitle)}</p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-teal-700/30 bg-teal-800/50">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-teal-700/30">
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  {t(translations.pricing.vehicleType)}
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  {t(translations.pricing.plainRate)}
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  {t(translations.pricing.hillRate)}
                </th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map((v, i) => (
                <tr
                  key={v.id}
                  className={`border-b border-teal-700/20 transition-colors hover:bg-teal-800/50 ${
                    i % 2 === 0 ? 'bg-teal-900/20' : ''
                  }`}
                >
                  <td className="px-6 py-4 font-medium text-white">{t(v.name)}</td>
                  <td className="px-6 py-4">
                    <span className="text-amber-400 font-semibold">₹{v.plainRate}</span>
                    <span className="text-gray-500">{t(translations.common.perKm)}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-amber-400 font-semibold">₹{v.hillRate}</span>
                    <span className="text-gray-500">{t(translations.common.perKm)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex flex-wrap gap-4 justify-center text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            {t(translations.pricing.tollParking)}
          </span>
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            {t(translations.pricing.nightCharge)}
          </span>
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            {t(translations.pricing.driverDA)}
          </span>
        </div>

        <div className="mt-8 text-center">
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
