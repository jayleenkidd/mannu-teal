import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { translations } from '../../data/translations';

const places = [
  {
    name: { en: 'Krishna Janmabhoomi', hi: 'कृष्ण जन्मभूमि' },
    image: 'https://images.pexels.com/photos/2161467/pexels-photo-2161467.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: { en: 'Dwarkadhish Temple', hi: 'द्वारकाधीश मंदिर' },
    image: 'https://images.pexels.com/photos/2614818/pexels-photo-2614818.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: { en: 'Vishram Ghat', hi: 'विश्राम घाट' },
    image: 'https://images.pexels.com/photos/5458388/pexels-photo-5458388.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: { en: 'Govardhan Hill', hi: 'गोवर्धन पर्वत' },
    image: 'https://images.pexels.com/photos/2132180/pexels-photo-2132180.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
];

export default function TravelGuidePreview() {
  const { t } = useLanguage();

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-transparent via-teal-500/[0.03] to-transparent">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">{t(translations.travelGuide.title)}</h2>
          <p className="mt-3 text-gray-400">{t(translations.travelGuide.subtitle)}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {places.map((p) => (
            <Link
              key={p.name.en}
              to="/guide"
              className="group relative aspect-square overflow-hidden rounded-xl"
            >
              <img
                src={p.image}
                alt={t(p.name)}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-950 via-teal-950/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <div className="flex items-center gap-1 text-amber-400">
                  <MapPin className="h-3.5 w-3.5" />
                </div>
                <h3 className="text-sm font-bold text-white">{t(p.name)}</h3>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/guide"
            className="inline-flex items-center gap-2 rounded-full border border-teal-700/30 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-teal-800/50"
          >
            {t(translations.travelGuide.readMore)}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
