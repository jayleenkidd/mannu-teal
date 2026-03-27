import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { translations } from '../../data/translations';
import { faqItems } from '../../data/faqData';

export default function FaqPreview() {
  const { t } = useLanguage();
  const [open, setOpen] = useState<number | null>(0);
  const preview = faqItems.slice(0, 4);

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-transparent via-teal-500/[0.03] to-transparent">
      <div className="mx-auto max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">{t(translations.faq.title)}</h2>
          <p className="mt-3 text-gray-400">{t(translations.faq.subtitle)}</p>
        </div>

        <div className="space-y-3">
          {preview.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-teal-700/30 bg-teal-800/50 overflow-hidden transition-all"
            >
              <button
                onClick={() => setOpen(open === item.id ? null : item.id)}
                className="flex w-full items-center justify-between p-5 text-left"
              >
                <span className="text-sm font-semibold text-white pr-4">{t(item.question)}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-gray-400 transition-transform ${
                    open === item.id ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {open === item.id && (
                <div className="border-t border-teal-700/20 px-5 pb-5 pt-3">
                  <p className="text-sm leading-relaxed text-gray-400">{t(item.answer)}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/faq"
            className="inline-flex items-center gap-2 rounded-full border border-teal-700/30 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-teal-800/50"
          >
            {t(translations.common.viewMore)}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
