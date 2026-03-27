import { Clock, UserCheck, BadgeCheck, Sparkles, Timer, Car } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { translations } from '../../data/translations';

const features = [
  { key: 'available24' as const, icon: Clock, color: 'text-sky-400', bg: 'bg-sky-500/10' },
  { key: 'experienced' as const, icon: UserCheck, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  { key: 'transparent' as const, icon: BadgeCheck, color: 'text-amber-400', bg: 'bg-amber-500/10' },
  { key: 'clean' as const, icon: Sparkles, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
  { key: 'onTime' as const, icon: Timer, color: 'text-rose-400', bg: 'bg-rose-500/10' },
  { key: 'multipleVehicles' as const, icon: Car, color: 'text-teal-400', bg: 'bg-teal-500/10' },
];

export default function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-transparent via-teal-500/[0.03] to-transparent">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">{t(translations.whyUs.title)}</h2>
          <p className="mt-3 text-gray-400">{t(translations.whyUs.subtitle)}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => {
            const data = translations.whyUs[f.key];
            return (
              <div
                key={f.key}
                className="group rounded-2xl border border-teal-700/20 bg-teal-800/30 p-6 transition-all hover:border-teal-700/30 hover:bg-teal-800/50"
              >
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${f.bg} ${f.color}`}>
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-white">{t(data.title)}</h3>
                <p className="mt-2 text-sm text-gray-400">{t(data.desc)}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
