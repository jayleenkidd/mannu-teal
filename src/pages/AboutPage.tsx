import { useEffect, useRef, useState } from 'react';
import { Shield, Heart, Eye, Target, Phone, MessageCircle } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import { useLanguage } from '../hooks/useLanguage';
import { translations } from '../data/translations';
import { getWhatsAppUrl } from '../utils/whatsapp';

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !animated.current) {
          animated.current = true;
          const dur = 2000;
          const steps = 60;
          const inc = target / steps;
          let cur = 0;
          const timer = setInterval(() => {
            cur += inc;
            if (cur >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(cur));
            }
          }, dur / steps);
        }
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-4xl font-extrabold text-amber-400">
      {count.toLocaleString()}{suffix}
    </div>
  );
}

const values = [
  {
    icon: Heart,
    title: { en: 'Customer First', hi: 'ग्राहक पहले' },
    desc: { en: 'Every decision we make starts with our customers', hi: 'हमारा हर फैसला ग्राहकों से शुरू होता है' },
  },
  {
    icon: Eye,
    title: { en: 'Transparency', hi: 'पारदर्शिता' },
    desc: { en: 'Clear pricing, honest communication, no surprises', hi: 'स्पष्ट मूल्य, ईमानदार संवाद, कोई आश्चर्य नहीं' },
  },
  {
    icon: Shield,
    title: { en: 'Reliability', hi: 'भरोसेमंदी' },
    desc: { en: 'On-time service you can always count on', hi: 'समय पर सेवा जिस पर आप भरोसा कर सकते हैं' },
  },
  {
    icon: Target,
    title: { en: 'Safety', hi: 'सुरक्षा' },
    desc: { en: 'Well-maintained vehicles and trained drivers', hi: 'सुव्यवस्थित वाहन और प्रशिक्षित ड्राइवर' },
  },
];

export default function AboutPage() {
  const { t } = useLanguage();

  const stats = [
    { value: 6, suffix: '+', label: translations.about.stats.years },
    { value: 5000, suffix: '+', label: translations.about.stats.customers },
    { value: 15000, suffix: '+', label: translations.about.stats.trips },
    { value: 20, suffix: '+', label: translations.about.stats.vehicles },
  ];

  return (
    <>
      <PageHero
        title={t(translations.about.title)}
        subtitle={t(translations.about.subtitle)}
        image="https://images.pexels.com/photos/1638459/pexels-photo-1638459.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750"
      />

      <section className="py-16 px-4">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">{t(translations.about.ourStory)}</h2>
          <p className="mt-4 text-gray-400 leading-relaxed">{t(translations.about.storyText)}</p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-teal-700/30 bg-teal-800/50 p-6">
              <h3 className="text-lg font-bold text-white">{t(translations.about.mission)}</h3>
              <p className="mt-3 text-sm text-gray-400 leading-relaxed">{t(translations.about.missionText)}</p>
            </div>
            <div className="rounded-2xl border border-teal-700/30 bg-teal-800/50 p-6">
              <h3 className="text-lg font-bold text-white">{t(translations.about.vision)}</h3>
              <p className="mt-3 text-sm text-gray-400 leading-relaxed">{t(translations.about.visionText)}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gradient-to-b from-transparent via-teal-500/[0.03] to-transparent">
        <div className="mx-auto max-w-4xl">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((s, i) => (
              <div key={i} className="rounded-2xl border border-teal-700/30 bg-teal-800/50 p-6 text-center">
                <Counter target={s.value} suffix={s.suffix} />
                <p className="mt-2 text-sm text-gray-400">{t(s.label)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-white text-center mb-10 sm:text-3xl">
            {t({ en: 'Our Values', hi: 'हमारे मूल्य' })}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {values.map((v) => (
              <div key={v.title.en} className="flex items-start gap-4 rounded-2xl border border-teal-700/30 bg-teal-800/50 p-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/10">
                  <v.icon className="h-6 w-6 text-amber-400" />
                </div>
                <div>
                  <h3 className="font-bold text-white">{t(v.title)}</h3>
                  <p className="mt-1 text-sm text-gray-400">{t(v.desc)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl border border-teal-700/30 bg-teal-800/50 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center gap-6">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-amber-500/10 text-3xl font-extrabold text-amber-400">
                V
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  {t({ en: 'Vikash', hi: 'विकास' })}
                </h3>
                <p className="text-sm text-amber-400">
                  {t({ en: 'Founder & Owner', hi: 'संस्थापक और मालिक' })}
                </p>
                <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                  {t({
                    en: 'With a passion for travel and commitment to customer satisfaction, Vikash founded Mannu Tour and Travels in 2019. His hands-on approach ensures every customer receives personalized attention and the best travel experience.',
                    hi: 'यात्रा के प्रति जुनून और ग्राहक संतुष्टि के प्रति प्रतिबद्धता के साथ, विकास ने 2019 में मन्नू टूर एंड ट्रैवल्स की स्थापना की। उनका व्यक्तिगत दृष्टिकोण सुनिश्चित करता है कि हर ग्राहक को व्यक्तिगत ध्यान और सर्वोत्तम यात्रा अनुभव मिले।',
                  })}
                </p>
                <div className="mt-4 flex gap-3">
                  <a
                    href="tel:8384880133"
                    className="flex items-center gap-2 rounded-full bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-400 hover:bg-amber-500/20"
                  >
                    <Phone className="h-4 w-4" />
                    8384880133
                  </a>
                  <a
                    href={getWhatsAppUrl('Hi Vikash ji, I would like to enquire about your services.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-full bg-green-500/10 px-4 py-2 text-sm font-medium text-green-400 hover:bg-green-500/20"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
