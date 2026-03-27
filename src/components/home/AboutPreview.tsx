import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { translations } from '../../data/translations';
import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 6, suffix: '+', label: translations.about.stats.years },
  { value: 5000, suffix: '+', label: translations.about.stats.customers },
  { value: 15000, suffix: '+', label: translations.about.stats.trips },
  { value: 20, suffix: '+', label: translations.about.stats.vehicles },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-3xl font-extrabold text-amber-400 sm:text-4xl">
      {count.toLocaleString()}{suffix}
    </div>
  );
}

export default function AboutPreview() {
  const { t } = useLanguage();

  return (
    <section className="py-20 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">{t(translations.about.title)}</h2>
            <p className="mt-4 text-gray-400 leading-relaxed">{t(translations.about.storyText)}</p>
            <Link
              to="/about"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-teal-700/30 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-teal-800/50"
            >
              {t(translations.services.learnMore)}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <div
                key={i}
                className="rounded-2xl border border-teal-700/30 bg-teal-800/50 p-6 text-center"
              >
                <AnimatedCounter target={s.value} suffix={s.suffix} />
                <p className="mt-2 text-sm text-gray-400">{t(s.label)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
