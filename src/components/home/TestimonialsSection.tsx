import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { translations } from '../../data/translations';
import { testimonials } from '../../data/testimonials';

export default function TestimonialsSection() {
  const { t } = useLanguage();
  const [current, setCurrent] = useState(0);
  const visible = 3;

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const getVisible = () => {
    const items = [];
    for (let i = 0; i < visible; i++) {
      items.push(testimonials[(current + i) % testimonials.length]);
    }
    return items;
  };

  return (
    <section className="py-20 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">{t(translations.testimonials.title)}</h2>
          <p className="mt-3 text-gray-400">{t(translations.testimonials.subtitle)}</p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {getVisible().map((review) => (
            <div
              key={review.id}
              className="rounded-2xl border border-teal-700/30 bg-teal-800/50 p-6 transition-all hover:border-teal-600/40"
            >
              <Quote className="mb-3 h-8 w-8 text-amber-500/30" />
              <p className="text-sm leading-relaxed text-gray-300">
                "{t(review.text)}"
              </p>
              <div className="mt-4 flex items-center gap-1">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <div className="mt-3 border-t border-teal-700/20 pt-3">
                <p className="text-sm font-semibold text-white">{review.name}</p>
                <p className="text-xs text-gray-500">
                  {t(review.location)} &middot; {t(review.service)}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center gap-3">
          <button
            onClick={prev}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-teal-700/30 text-gray-400 transition-colors hover:bg-teal-800/50 hover:text-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={next}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-teal-700/30 text-gray-400 transition-colors hover:bg-teal-800/50 hover:text-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
