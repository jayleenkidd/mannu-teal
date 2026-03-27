import { useState } from 'react';
import { Calculator, AlertCircle, Clock, DollarSign, MessageCircle } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import { useLanguage } from '../hooks/useLanguage';
import { translations } from '../data/translations';
import { vehicles } from '../data/fleet';
import { localPackages } from '../data/localPackages';
import { openWhatsApp, buildBookingMessage, buildLocalPackageEnquiry } from '../utils/whatsapp';

export default function PricingPage() {
  const { t, lang } = useLanguage();
  const [selectedVehicle, setSelectedVehicle] = useState(vehicles[0].id);
  const [km, setKm] = useState('');
  const [isHill, setIsHill] = useState(false);

  const vehicle = vehicles.find((v) => v.id === selectedVehicle)!;
  const rate = isHill ? vehicle.hillRate : vehicle.plainRate;
  const estimated = km ? Math.round(parseFloat(km) * rate) : 0;

  return (
    <>
      <PageHero
        title={t(translations.pricing.title)}
        subtitle={t(translations.pricing.subtitle)}
        image="https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750"
      />

      <section className="py-16 px-4">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold text-white mb-8 sm:text-3xl">
            {t(translations.pricing.outstationRates)}
          </h2>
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
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody>
                {vehicles.map((v, i) => (
                  <tr key={v.id} className={`border-b border-teal-700/20 transition-colors hover:bg-teal-800/50 ${i % 2 === 0 ? 'bg-teal-900/20' : ''}`}>
                    <td className="px-6 py-4 font-medium text-white">{t(v.name)}</td>
                    <td className="px-6 py-4">
                      <span className="text-lg font-bold text-amber-400">₹{v.plainRate}</span>
                      <span className="text-gray-500">/km</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-lg font-bold text-amber-400">₹{v.hillRate}</span>
                      <span className="text-gray-500">/km</span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => openWhatsApp(buildBookingMessage({ vehicle: t(v.name), service: 'Outstation' }))}
                        className="rounded-lg bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-400 hover:bg-amber-500/20"
                      >
                        {t(translations.nav.bookNow)}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gradient-to-b from-transparent via-teal-500/[0.03] to-transparent">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold text-white mb-8 sm:text-3xl">
            {t(translations.pricing.localRentals)}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {localPackages.map((pkg) => (
              <div key={pkg.id} className="rounded-2xl border border-teal-700/30 bg-teal-800/50 overflow-hidden">
                <div className="relative h-36 overflow-hidden">
                  <img src={pkg.image} alt={t(pkg.title)} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-950 to-transparent" />
                  <div className="absolute bottom-3 left-4">
                    <h3 className="text-base font-bold text-white">{t(pkg.title)}</h3>
                    <p className="text-xs text-gray-300">{t(pkg.subtitle)}</p>
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  {pkg.prices.map((p) => (
                    <div key={p.vehicle} className="flex items-center justify-between rounded-lg bg-teal-900/50 px-3 py-2">
                      <div>
                        <span className="text-sm font-medium text-white">{lang === 'hi' ? p.vehicleHi : p.vehicle}</span>
                        <span className="ml-2 text-xs text-gray-500">({t(p.note)})</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-amber-400">₹{p.price.toLocaleString()}</span>
                        <button
                          onClick={() => openWhatsApp(buildLocalPackageEnquiry(t(pkg.title), p.vehicle))}
                          className="rounded-md bg-amber-500/10 px-2 py-1 text-xs font-semibold text-amber-400 hover:bg-amber-500/20"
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
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="mx-auto max-w-xl">
          <div className="rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-500/5 to-transparent p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <Calculator className="h-6 w-6 text-amber-400" />
              <h2 className="text-xl font-bold text-white">{t(translations.pricing.fareEstimator)}</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-gray-400">
                  {t(translations.pricing.vehicleType)}
                </label>
                <select
                  value={selectedVehicle}
                  onChange={(e) => setSelectedVehicle(e.target.value)}
                  className="w-full rounded-lg border border-teal-700/30 bg-teal-900/50 px-3 py-2.5 text-sm text-white outline-none focus:border-amber-500/50"
                >
                  {vehicles.map((v) => (
                    <option key={v.id} value={v.id} className="bg-teal-950">{t(v.name)}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-gray-400">
                  {t(translations.pricing.enterKm)}
                </label>
                <input
                  type="number"
                  value={km}
                  onChange={(e) => setKm(e.target.value)}
                  placeholder="e.g. 300"
                  className="w-full rounded-lg border border-teal-700/30 bg-teal-900/50 px-3 py-2.5 text-sm text-white placeholder:text-gray-600 outline-none focus:border-amber-500/50"
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isHill}
                  onChange={(e) => setIsHill(e.target.checked)}
                  className="h-4 w-4 rounded border-teal-600/40 bg-teal-900/50 text-amber-500 focus:ring-amber-500"
                />
                <span className="text-sm text-gray-300">
                  {t(translations.pricing.hillRate)}
                </span>
              </label>

              {estimated > 0 && (
                <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-center">
                  <p className="text-xs text-gray-400 mb-1">{t(translations.pricing.estimatedFare)}</p>
                  <p className="text-3xl font-extrabold text-amber-400">₹{estimated.toLocaleString()}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {t(vehicle.name)} &middot; {km} km &middot; ₹{rate}/km
                  </p>
                </div>
              )}

              <button
                onClick={() =>
                  openWhatsApp(
                    buildBookingMessage({
                      vehicle: t(vehicle.name),
                      service: 'Outstation',
                      extra: `Estimated: ${km}km, ₹${estimated}`,
                    })
                  )
                }
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-500"
              >
                <MessageCircle className="h-4 w-4" />
                {t(translations.pricing.getQuote)}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">{t(translations.pricing.additionalCharges)}</h2>
          <div className="space-y-3">
            <div className="flex items-center gap-3 rounded-xl border border-teal-700/30 bg-teal-950/50 p-4">
              <DollarSign className="h-5 w-5 shrink-0 text-amber-400" />
              <span className="text-sm text-gray-300">{t(translations.pricing.tollParking)}</span>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-teal-700/30 bg-teal-950/50 p-4">
              <Clock className="h-5 w-5 shrink-0 text-amber-400" />
              <span className="text-sm text-gray-300">{t(translations.pricing.nightCharge)}</span>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-teal-700/30 bg-teal-950/50 p-4">
              <AlertCircle className="h-5 w-5 shrink-0 text-amber-400" />
              <span className="text-sm text-gray-300">{t(translations.pricing.driverDA)}</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
