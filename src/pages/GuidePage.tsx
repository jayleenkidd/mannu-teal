import { MapPin, Sun, Calendar, Brain as Train, Plane, Car, Clock } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import { useLanguage } from '../hooks/useLanguage';
import { translations } from '../data/translations';
import { openWhatsApp, buildServiceEnquiry } from '../utils/whatsapp';

const places = [
  {
    name: { en: 'Krishna Janmabhoomi', hi: 'कृष्ण जन्मभूमि' },
    desc: { en: 'The birthplace of Lord Krishna, one of the most sacred sites in Hinduism. The temple complex features beautiful architecture and a deeply spiritual atmosphere.', hi: 'भगवान कृष्ण की जन्मभूमि, हिंदू धर्म के सबसे पवित्र स्थलों में से एक। मंदिर परिसर में सुंदर वास्तुकला और गहरा आध्यात्मिक माहौल है।' },
    image: 'https://images.pexels.com/photos/2161467/pexels-photo-2161467.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: { en: 'Dwarkadhish Temple', hi: 'द्वारकाधीश मंदिर' },
    desc: { en: 'A magnificent temple dedicated to Lord Krishna as the King of Dwarka. Known for its stunning Rajasthani architecture and vibrant evening aarti.', hi: 'द्वारका के राजा के रूप में भगवान कृष्ण को समर्पित एक भव्य मंदिर। अपनी शानदार राजस्थानी वास्तुकला और जीवंत शाम की आरती के लिए प्रसिद्ध।' },
    image: 'https://images.pexels.com/photos/2614818/pexels-photo-2614818.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: { en: 'Vishram Ghat', hi: 'विश्राम घाट' },
    desc: { en: 'The main ghat on the Yamuna river where Lord Krishna is believed to have rested after defeating Kansa. The evening aarti here is a must-see.', hi: 'यमुना नदी पर मुख्य घाट जहां माना जाता है कि भगवान कृष्ण ने कंस को मारने के बाद विश्राम किया था। यहां की शाम की आरती अवश्य देखें।' },
    image: 'https://images.pexels.com/photos/5458388/pexels-photo-5458388.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: { en: 'Govardhan Hill', hi: 'गोवर्धन पर्वत' },
    desc: { en: 'The sacred hill that Lord Krishna lifted on his little finger. Pilgrims perform parikrama (circumambulation) around this holy hill.', hi: 'पवित्र पहाड़ जिसे भगवान कृष्ण ने अपनी छोटी उंगली पर उठाया था। भक्त इस पवित्र पहाड़ की परिक्रमा करते हैं।' },
    image: 'https://images.pexels.com/photos/2132180/pexels-photo-2132180.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: { en: 'Vrindavan', hi: 'वृंदावन' },
    desc: { en: 'The land of Krishna\'s childhood pastimes. Home to over 5000 temples including Banke Bihari, ISKCON, and Prem Mandir.', hi: 'कृष्ण की बचपन की लीलाओं की भूमि। बांके बिहारी, इस्कॉन और प्रेम मंदिर सहित 5000 से अधिक मंदिरों का घर।' },
    image: 'https://images.pexels.com/photos/2161467/pexels-photo-2161467.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: { en: 'Barsana', hi: 'बरसाना' },
    desc: { en: 'The birthplace of Radha Rani, famous for the Lathmar Holi festival. The Radha Rani temple on the hilltop offers panoramic views.', hi: 'राधा रानी की जन्मभूमि, लठमार होली त्योहार के लिए प्रसिद्ध। पहाड़ी पर राधा रानी मंदिर से विहंगम दृश्य दिखता है।' },
    image: 'https://images.pexels.com/photos/2614818/pexels-photo-2614818.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
];

const seasons = [
  {
    period: { en: 'October - March', hi: 'अक्टूबर - मार्च' },
    desc: { en: 'Best time to visit. Pleasant weather, perfect for sightseeing and temple visits.', hi: 'घूमने का सबसे अच्छा समय। सुहावना मौसम, दर्शन और मंदिर भ्रमण के लिए उपयुक्त।' },
    tag: { en: 'Best Season', hi: 'सर्वोत्तम' },
  },
  {
    period: { en: 'March - June', hi: 'मार्च - जून' },
    desc: { en: 'Hot weather but Holi in March makes it special. Visit early morning and evening.', hi: 'गर्म मौसम लेकिन मार्च में होली इसे खास बनाती है। सुबह और शाम में दर्शन करें।' },
    tag: { en: 'Holi Season', hi: 'होली का मौसम' },
  },
  {
    period: { en: 'July - September', hi: 'जुलाई - सितंबर' },
    desc: { en: 'Monsoon season. Janmashtami (Aug/Sep) draws millions of devotees.', hi: 'बारिश का मौसम। जन्माष्टमी (अगस्त/सितंबर) लाखों भक्तों को आकर्षित करती है।' },
    tag: { en: 'Janmashtami', hi: 'जन्माष्टमी' },
  },
];

const itineraries = [
  {
    days: { en: '1 Day', hi: '1 दिन' },
    title: { en: 'Quick Mathura Tour', hi: 'तेज़ मथुरा दर्शन' },
    plan: { en: 'Krishna Janmabhoomi → Dwarkadhish Temple → Vishram Ghat → Potara Kund → Banke Bihari (Vrindavan) → Evening Aarti', hi: 'कृष्ण जन्मभूमि → द्वारकाधीश मंदिर → विश्राम घाट → पोतरा कुंड → बांके बिहारी (वृंदावन) → शाम आरती' },
  },
  {
    days: { en: '2 Days', hi: '2 दिन' },
    title: { en: 'Mathura-Vrindavan Tour', hi: 'मथुरा-वृंदावन दर्शन' },
    plan: { en: 'Day 1: Mathura temples & ghats. Day 2: Vrindavan temples (Banke Bihari, ISKCON, Prem Mandir, Nidhivan) + Gokul', hi: 'दिन 1: मथुरा मंदिर और घाट। दिन 2: वृंदावन मंदिर (बांके बिहारी, इस्कॉन, प्रेम मंदिर, निधिवन) + गोकुल' },
  },
  {
    days: { en: '3 Days', hi: '3 दिन' },
    title: { en: 'Complete Braj Tour', hi: 'संपूर्ण ब्रज दर्शन' },
    plan: { en: 'Day 1: Mathura city. Day 2: Vrindavan & Gokul. Day 3: Barsana, Nandgaon & Govardhan Parikrama', hi: 'दिन 1: मथुरा शहर। दिन 2: वृंदावन और गोकुल। दिन 3: बरसाना, नंदगांव और गोवर्धन परिक्रमा' },
  },
];

export default function GuidePage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        title={t(translations.travelGuide.title)}
        subtitle={t(translations.travelGuide.subtitle)}
        image="https://images.pexels.com/photos/2161467/pexels-photo-2161467.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750"
      />

      <section className="py-16 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-gray-400 leading-relaxed">
            {t({
              en: 'Mathura, located on the banks of the river Yamuna in Uttar Pradesh, is one of the seven sacred cities of Hinduism. As the birthplace of Lord Krishna, it attracts millions of pilgrims and tourists every year. The city and its surroundings — Vrindavan, Gokul, Barsana, Nandgaon, and Govardhan — together form the sacred Braj Bhoomi, offering a deeply spiritual and culturally rich experience.',
              hi: 'उत्तर प्रदेश में यमुना नदी के तट पर स्थित मथुरा हिंदू धर्म के सात पवित्र शहरों में से एक है। भगवान कृष्ण की जन्मभूमि के रूप में, यह हर साल लाखों तीर्थयात्रियों और पर्यटकों को आकर्षित करता है। शहर और इसके आसपास — वृंदावन, गोकुल, बरसाना, नंदगांव और गोवर्धन — मिलकर पवित्र ब्रज भूमि बनाते हैं।',
            })}
          </p>
        </div>
      </section>

      <section className="py-16 px-4 bg-gradient-to-b from-transparent via-teal-500/[0.03] to-transparent">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold text-white text-center mb-10 sm:text-3xl">
            {t(translations.travelGuide.topPlaces)}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {places.map((p) => (
              <div key={p.name.en} className="group overflow-hidden rounded-2xl border border-teal-700/30 bg-teal-800/50">
                <div className="relative h-44 overflow-hidden">
                  <img src={p.image} alt={t(p.name)} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-950 to-transparent" />
                  <div className="absolute bottom-3 left-4 flex items-center gap-1.5 text-amber-400">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm font-bold text-white">{t(p.name)}</span>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-400 leading-relaxed">{t(p.desc)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-white text-center mb-10 sm:text-3xl">
            {t(translations.travelGuide.bestTime)}
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {seasons.map((s) => (
              <div key={s.period.en} className="rounded-2xl border border-teal-700/30 bg-teal-800/50 p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Sun className="h-5 w-5 text-amber-400" />
                  <span className="rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-semibold text-amber-400">
                    {t(s.tag)}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white">{t(s.period)}</h3>
                <p className="mt-2 text-sm text-gray-400">{t(s.desc)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gradient-to-b from-transparent via-teal-500/[0.03] to-transparent">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-white text-center mb-10 sm:text-3xl">
            {t(translations.travelGuide.festivals)}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { name: { en: 'Janmashtami', hi: 'जन्माष्टमी' }, when: { en: 'August/September', hi: 'अगस्त/सितंबर' }, desc: { en: 'Grand celebration of Lord Krishna\'s birth with midnight festivities, temple decorations, and cultural performances across Mathura-Vrindavan.', hi: 'मथुरा-वृंदावन में भगवान कृष्ण के जन्म का भव्य उत्सव, आधी रात का समारोह, मंदिर सजावट और सांस्कृतिक कार्यक्रम।' } },
              { name: { en: 'Holi & Lathmar Holi', hi: 'होली और लठमार होली' }, when: { en: 'February/March', hi: 'फरवरी/मार्च' }, desc: { en: 'World-famous Holi celebrations. Lathmar Holi in Barsana starts a week before, where women playfully beat men with sticks.', hi: 'विश्व प्रसिद्ध होली उत्सव। बरसाना में लठमार होली एक हफ्ते पहले शुरू होती है, जहां महिलाएं पुरुषों को लाठियों से मारती हैं।' } },
              { name: { en: 'Radhashtami', hi: 'राधाष्टमी' }, when: { en: 'September', hi: 'सितंबर' }, desc: { en: 'Celebration of Radha Rani\'s birth in Barsana. Temples are beautifully decorated and special prayers are offered.', hi: 'बरसाना में राधा रानी के जन्म का उत्सव। मंदिर सुंदर रूप से सजाए जाते हैं और विशेष प्रार्थनाएं की जाती हैं।' } },
              { name: { en: 'Govardhan Puja', hi: 'गोवर्धन पूजा' }, when: { en: 'October/November', hi: 'अक्टूबर/नवंबर' }, desc: { en: 'Celebrated the day after Diwali. Devotees perform Govardhan Parikrama and create an annakut (mountain of food) as offering.', hi: 'दीपावली के अगले दिन मनाई जाती है। भक्त गोवर्धन परिक्रमा करते हैं और अन्नकूट का प्रसाद चढ़ाते हैं।' } },
            ].map((f) => (
              <div key={f.name.en} className="rounded-2xl border border-teal-700/30 bg-teal-800/50 p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="h-4 w-4 text-amber-400" />
                  <span className="text-xs text-gray-500">{t(f.when)}</span>
                </div>
                <h3 className="text-base font-bold text-white">{t(f.name)}</h3>
                <p className="mt-2 text-sm text-gray-400">{t(f.desc)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-white text-center mb-10 sm:text-3xl">
            {t(translations.travelGuide.howToReach)}
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-teal-700/30 bg-teal-800/50 p-6">
              <Plane className="h-6 w-6 text-amber-400 mb-3" />
              <h3 className="font-bold text-white">{t({ en: 'By Air', hi: 'हवाई मार्ग' })}</h3>
              <p className="mt-2 text-sm text-gray-400">{t({ en: 'Nearest airport is Delhi IGI (150 km). We provide airport pickup service.', hi: 'निकटतम एयरपोर्ट दिल्ली IGI (150 किमी)। हम एयरपोर्ट पिकअप सेवा प्रदान करते हैं।' })}</p>
            </div>
            <div className="rounded-2xl border border-teal-700/30 bg-teal-800/50 p-6">
              <Train className="h-6 w-6 text-amber-400 mb-3" />
              <h3 className="font-bold text-white">{t({ en: 'By Train', hi: 'रेल मार्ग' })}</h3>
              <p className="mt-2 text-sm text-gray-400">{t({ en: 'Mathura Junction is well-connected to all major cities. We provide station pickup.', hi: 'मथुरा जंक्शन सभी प्रमुख शहरों से जुड़ा है। हम स्टेशन पिकअप देते हैं।' })}</p>
            </div>
            <div className="rounded-2xl border border-teal-700/30 bg-teal-800/50 p-6">
              <Car className="h-6 w-6 text-amber-400 mb-3" />
              <h3 className="font-bold text-white">{t({ en: 'By Road', hi: 'सड़क मार्ग' })}</h3>
              <p className="mt-2 text-sm text-gray-400">{t({ en: 'On NH-2 (Delhi-Agra highway). Well-connected by road from Delhi (3 hrs), Agra (1 hr).', hi: 'NH-2 (दिल्ली-आगरा हाईवे) पर। दिल्ली (3 घंटे), आगरा (1 घंटा) से सड़क से अच्छी तरह जुड़ा।' })}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gradient-to-b from-transparent via-teal-500/[0.03] to-transparent">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-white text-center mb-10 sm:text-3xl">
            {t(translations.travelGuide.itineraries)}
          </h2>
          <div className="space-y-4">
            {itineraries.map((it) => (
              <div key={it.days.en} className="rounded-2xl border border-teal-700/30 bg-teal-800/50 p-6">
                <div className="flex items-start gap-4">
                  <div className="flex items-center gap-2 shrink-0">
                    <Clock className="h-5 w-5 text-amber-400" />
                    <span className="rounded-full bg-amber-500/10 px-3 py-1 text-sm font-bold text-amber-400">
                      {t(it.days)}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold text-white">{t(it.title)}</h3>
                    <p className="mt-2 text-sm text-gray-400">{t(it.plan)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            {t(translations.travelGuide.bookTour)}
          </h2>
          <p className="mt-3 text-gray-400">
            {t({
              en: 'Let us plan your perfect Mathura-Vrindavan tour with comfortable transport and knowledgeable drivers.',
              hi: 'आरामदायक परिवहन और जानकार ड्राइवर के साथ अपना मथुरा-वृंदावन टूर प्लान करें।',
            })}
          </p>
          <button
            onClick={() => openWhatsApp(buildServiceEnquiry('Mathura Sightseeing Tour'))}
            className="mt-6 rounded-full bg-amber-500 px-8 py-3.5 text-base font-bold text-teal-950 hover:bg-amber-400"
          >
            {t(translations.travelGuide.bookTour)}
          </button>
        </div>
      </section>
    </>
  );
}
