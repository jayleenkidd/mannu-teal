import { useState } from 'react';
import { ChevronDown, Phone, MessageCircle } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import { useLanguage } from '../hooks/useLanguage';
import { translations } from '../data/translations';
import { faqItems } from '../data/faqData';
import { getWhatsAppUrl } from '../utils/whatsapp';

export default function FaqPage() {
  const { t } = useLanguage();
  const [open, setOpen] = useState<number | null>(1);
  const [filter, setFilter] = useState('all');

  const categories = ['all', ...Array.from(new Set(faqItems.map((f) => f.category.en)))];
  const filtered = filter === 'all' ? faqItems : faqItems.filter((f) => f.category.en === filter);

  return (
    <>
      <PageHero
        title={t(translations.faq.title)}
        subtitle={t(translations.faq.subtitle)}
        image="https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750"
      />

      <section className="py-16 px-4">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  filter === cat
                    ? 'bg-amber-500 text-teal-950'
                    : 'border border-teal-700/30 text-gray-400 hover:bg-teal-800/50'
                }`}
              >
                {cat === 'all'
                  ? t({ en: 'All', hi: 'सभी' })
                  : t(faqItems.find((f) => f.category.en === cat)!.category)}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-teal-700/30 bg-teal-800/50 overflow-hidden"
              >
                <button
                  onClick={() => setOpen(open === item.id ? null : item.id)}
                  className="flex w-full items-center justify-between p-5 text-left"
                >
                  <div className="flex items-center gap-3 pr-4">
                    <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold text-amber-400 shrink-0">
                      {t(item.category)}
                    </span>
                    <span className="text-sm font-semibold text-white">{t(item.question)}</span>
                  </div>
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
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="mx-auto max-w-md text-center">
          <h2 className="text-xl font-bold text-white">{t(translations.faq.stillQuestions)}</h2>
          <p className="mt-2 text-sm text-gray-400">
            {t({ en: 'We are here to help. Reach out to us anytime!', hi: 'हम मदद के लिए यहां हैं। कभी भी संपर्क करें!' })}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href="tel:8384880133"
              className="flex items-center justify-center gap-2 rounded-full bg-amber-500 px-6 py-3 text-sm font-bold text-teal-950 hover:bg-amber-400"
            >
              <Phone className="h-4 w-4" />
              {t(translations.nav.callNow)}
            </a>
            <a
              href={getWhatsAppUrl('Hi, I have a question about your services.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-green-600 px-6 py-3 text-sm font-bold text-white hover:bg-green-500"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
