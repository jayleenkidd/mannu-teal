import { MousePointerClick, MessageCircle, MapPinned } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { translations } from '../../data/translations';

const steps = [
  { key: 'step1' as const, icon: MousePointerClick, num: '01' },
  { key: 'step2' as const, icon: MessageCircle, num: '02' },
  { key: 'step3' as const, icon: MapPinned, num: '03' },
];

export default function HowItWorks() {
  const { t } = useLanguage();

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-transparent via-teal-500/[0.03] to-transparent">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">{t(translations.howItWorks.title)}</h2>
          <p className="mt-3 text-gray-400">{t(translations.howItWorks.subtitle)}</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {steps.map((s, i) => {
            const data = translations.howItWorks[s.key];
            return (
              <div key={s.key} className="relative text-center">
                {i < steps.length - 1 && (
                  <div className="absolute top-10 left-1/2 hidden h-px w-full border-t border-dashed border-teal-700/30 sm:block" />
                )}
                <div className="relative mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl border border-teal-700/30 bg-teal-800/50">
                  <s.icon className="h-8 w-8 text-amber-400" />
                  <span className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-teal-950">
                    {s.num}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white">{t(data.title)}</h3>
                <p className="mt-2 text-sm text-gray-400 max-w-xs mx-auto">{t(data.desc)}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
