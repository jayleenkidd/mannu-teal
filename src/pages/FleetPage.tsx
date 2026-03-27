import { Users, Check, Snowflake, SprayCan, Satellite, UserCheck, Armchair, Luggage } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import { useLanguage } from '../hooks/useLanguage';
import { translations } from '../data/translations';
import { vehicles } from '../data/fleet';
import { openWhatsApp, buildVehicleEnquiry } from '../utils/whatsapp';

const fleetFeatures = [
  { icon: Snowflake, key: 'ac' as const },
  { icon: SprayCan, key: 'clean' as const },
  { icon: Satellite, key: 'gps' as const },
  { icon: UserCheck, key: 'professional' as const },
  { icon: Armchair, key: 'comfortable' as const },
  { icon: Luggage, key: 'luggage' as const },
];

export default function FleetPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        title={t(translations.fleet.title)}
        subtitle={t(translations.fleet.subtitle)}
        image="https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750"
      />

      <section className="py-16 px-4">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((v) => (
              <div
                key={v.id}
                className="group overflow-hidden rounded-2xl border border-teal-700/30 bg-teal-800/50 transition-all hover:border-amber-500/30 hover:shadow-lg"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={v.image}
                    alt={t(v.name)}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-teal-950/80 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                    <Users className="h-3.5 w-3.5 text-amber-400" />
                    {v.capacity} {t(translations.fleet.passengers)}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-bold text-white">{t(v.name)}</h3>
                  <p className="mt-1 text-sm text-gray-400">
                    {t(translations.fleet.bestFor)}: {t(v.bestFor)}
                  </p>

                  <div className="mt-4 space-y-2">
                    {v.features.map((f, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-gray-300">
                        <Check className="h-4 w-4 text-amber-400" />
                        {t(f)}
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-teal-700/20 pt-4">
                    <div>
                      <span className="text-xs text-gray-500">{t(translations.fleet.startingFrom)}</span>
                      <div>
                        <span className="text-2xl font-bold text-amber-400">₹{v.plainRate}</span>
                        <span className="text-sm text-gray-500">{t(translations.fleet.perKm)}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => openWhatsApp(buildVehicleEnquiry(t(v.name)))}
                      className="rounded-full bg-amber-500 px-5 py-2.5 text-sm font-bold text-teal-950 transition-all hover:bg-amber-400"
                    >
                      {t(translations.fleet.bookVehicle)}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gradient-to-b from-transparent via-teal-500/[0.03] to-transparent">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold text-white text-center mb-10 sm:text-3xl">
            {t(translations.fleet.compare)}
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-teal-700/30 bg-teal-800/50">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-teal-700/30">
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
                    {t(translations.pricing.vehicleType)}
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
                    {t(translations.fleet.capacity)}
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
                    {t(translations.pricing.plainRate)}
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
                    {t(translations.pricing.hillRate)}
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
                    {t(translations.fleet.bestFor)}
                  </th>
                </tr>
              </thead>
              <tbody>
                {vehicles.map((v, i) => (
                  <tr key={v.id} className={`border-b border-teal-700/20 ${i % 2 === 0 ? 'bg-teal-900/20' : ''}`}>
                    <td className="px-5 py-4 font-medium text-white">{t(v.name)}</td>
                    <td className="px-5 py-4 text-gray-300">{v.capacity}</td>
                    <td className="px-5 py-4 text-amber-400 font-semibold">₹{v.plainRate}/km</td>
                    <td className="px-5 py-4 text-amber-400 font-semibold">₹{v.hillRate}/km</td>
                    <td className="px-5 py-4 text-gray-400 text-xs">{t(v.bestFor)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold text-white text-center mb-10 sm:text-3xl">
            {t(translations.fleet.features)}
          </h2>
          <div className="grid gap-4 grid-cols-2 sm:grid-cols-3">
            {fleetFeatures.map((f) => (
              <div key={f.key} className="flex items-center gap-3 rounded-xl border border-teal-700/30 bg-teal-800/50 p-4">
                <f.icon className="h-6 w-6 text-amber-400 shrink-0" />
                <span className="text-sm font-medium text-white">{t(translations.fleet[f.key])}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
