import { Plane, Brain as Train, Map, Navigation, Heart, Clock, AlertCircle, DollarSign } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import { useLanguage } from '../hooks/useLanguage';
import { translations } from '../data/translations';
import { localPackages } from '../data/localPackages';
import { openWhatsApp, buildServiceEnquiry, buildLocalPackageEnquiry } from '../utils/whatsapp';

const serviceDetails = [
  {
    key: 'airport' as const,
    icon: Plane,
    color: 'border-sky-500/20',
    iconBg: 'bg-sky-500/10',
    iconColor: 'text-sky-400',
    extra: {
      en: 'We cover Delhi IGI Airport and all major airports accessible from Mathura. Our drivers track your flight status to ensure timely pickup even if your flight is delayed. Available 24/7 for early morning and late night flights.',
      hi: 'हम दिल्ली IGI एयरपोर्ट और मथुरा से सुलभ सभी प्रमुख एयरपोर्ट कवर करते हैं। हमारे ड्राइवर आपकी फ्लाइट स्टेटस ट्रैक करते हैं। सुबह और रात की फ्लाइट के लिए 24/7 उपलब्ध।',
    },
  },
  {
    key: 'railway' as const,
    icon: Train,
    color: 'border-emerald-500/20',
    iconBg: 'bg-emerald-500/10',
    iconColor: 'text-emerald-400',
    extra: {
      en: 'Quick and comfortable transfer to/from Mathura Junction, Mathura Cantt, and nearby stations. We track your train for timely service. Sedan, Ertiga, and Innova available for station transfers.',
      hi: 'मथुरा जंक्शन, मथुरा कैंट और आसपास के स्टेशनों के लिए तेज़ और आरामदायक ट्रांसफर। समय पर सेवा के लिए ट्रेन ट्रैकिंग। सेडान, अर्टिगा और इनोवा उपलब्ध।',
    },
  },
  {
    key: 'sightseeing' as const,
    icon: Map,
    color: 'border-amber-500/20',
    iconBg: 'bg-amber-500/10',
    iconColor: 'text-amber-400',
    extra: {
      en: 'Explore the holy cities of Mathura, Vrindavan, Gokul, Barsana, Nandgaon, and Govardhan. Our drivers are locals who know every temple, ghat, and hidden gem. Half-day and full-day packages available.',
      hi: 'मथुरा, वृंदावन, गोकुल, बरसाना, नंदगांव और गोवर्धन जैसे पवित्र शहरों का भ्रमण करें। हमारे ड्राइवर स्थानीय हैं जो हर मंदिर और घाट जानते हैं। आधे दिन और पूरे दिन के पैकेज उपलब्ध।',
    },
  },
  {
    key: 'outstation' as const,
    icon: Navigation,
    color: 'border-rose-500/20',
    iconBg: 'bg-rose-500/10',
    iconColor: 'text-rose-400',
    extra: {
      en: 'Travel across North India — Delhi, Jaipur, Haridwar, Shimla, Manali, Agra, Lucknow, Varanasi, Ayodhya, and many more. Round-trip bookings only. Per-km rates starting from just Rs 12/km.',
      hi: 'पूरे उत्तर भारत में यात्रा करें — दिल्ली, जयपुर, हरिद्वार, शिमला, मनाली, आगरा, लखनऊ, वाराणसी, अयोध्या और बहुत कुछ। केवल राउंड-ट्रिप बुकिंग। ₹12/किमी से शुरू।',
    },
  },
  {
    key: 'wedding' as const,
    icon: Heart,
    color: 'border-pink-500/20',
    iconBg: 'bg-pink-500/10',
    iconColor: 'text-pink-400',
    extra: {
      en: 'Make your special day truly memorable with our wedding car services. Decorated vehicles for baraat, fleet arrangement for guests, and reliable coordination from start to finish. Innova, Crysta, and luxury options available.',
      hi: 'हमारी वेडिंग कार सेवाओं से अपने खास दिन को यादगार बनाएं। बारात के लिए सजे हुए वाहन, मेहमानों के लिए वाहन, और शुरू से अंत तक भरोसेमंद तालमेल। इनोवा, क्रिस्टा और लग्ज़री विकल्प उपलब्ध।',
    },
  },
];

export default function ServicesPage() {
  const { t, lang } = useLanguage();

  return (
    <>
      <PageHero
        title={t(translations.services.title)}
        subtitle={t(translations.services.subtitle)}
        image="https://images.pexels.com/photos/1638459/pexels-photo-1638459.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750"
      />

      <section className="py-16 px-4">
        <div className="mx-auto max-w-5xl space-y-8">
          {serviceDetails.map((s) => {
            const data = translations.services[s.key];
            return (
              <div
                key={s.key}
                className={`rounded-2xl border ${s.color} bg-teal-800/50 p-6 sm:p-8`}
              >
                <div className="flex items-start gap-4">
                  <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${s.iconBg} ${s.iconColor}`}>
                    <s.icon className="h-7 w-7" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-white sm:text-2xl">{t(data.title)}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-gray-400">{t(data.desc)}</p>
                    <p className="mt-3 text-sm leading-relaxed text-gray-300">{t(s.extra)}</p>
                    <button
                      onClick={() => openWhatsApp(buildServiceEnquiry(t(data.title)))}
                      className="mt-5 rounded-full bg-amber-500 px-6 py-2.5 text-sm font-bold text-teal-950 transition-all hover:bg-amber-400"
                    >
                      {t(translations.services.enquire)}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-16 px-4 bg-gradient-to-b from-transparent via-teal-500/[0.03] to-transparent">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold text-white mb-8 text-center sm:text-3xl">
            {t(translations.localPackages.title)}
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
                    <div key={p.vehicle} className="flex items-center justify-between rounded-lg bg-teal-800/30 px-3 py-2">
                      <div>
                        <span className="text-sm font-medium text-white">
                          {lang === 'hi' ? p.vehicleHi : p.vehicle}
                        </span>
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
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            {t(translations.pricing.additionalCharges)}
          </h2>
          <div className="space-y-3">
            {[
              { icon: DollarSign, text: translations.pricing.tollParking },
              { icon: Clock, text: translations.pricing.nightCharge },
              { icon: AlertCircle, text: translations.pricing.driverDA },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 rounded-xl border border-teal-700/30 bg-teal-800/50 p-4">
                <item.icon className="h-5 w-5 shrink-0 text-amber-400" />
                <span className="text-sm text-gray-300">{t(item.text)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
