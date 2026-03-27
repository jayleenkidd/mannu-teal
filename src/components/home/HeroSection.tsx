import { Link } from 'react-router-dom';
import { Phone, Shield, Clock, Users } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { translations } from '../../data/translations';
import { openWhatsApp, buildBookingMessage } from '../../utils/whatsapp';

export default function HeroSection() {
  const { t } = useLanguage();

  const handleBook = () => {
    openWhatsApp(buildBookingMessage({ service: 'General Enquiry' }));
  };

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750"
          alt="Premium car"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-teal-950 via-teal-950/90 to-teal-950/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-teal-950 via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 pb-32 pt-28 sm:pt-32">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-sm font-medium text-amber-400 backdrop-blur-sm">
            <Clock className="h-4 w-4" />
            {t(translations.hero.badge)}
          </div>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            {t(translations.hero.title1)}{' '}
            <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
              {t(translations.hero.title2)}
            </span>
            {t(translations.hero.title3) && (
              <>
                <br />
                {t(translations.hero.title3)}
              </>
            )}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-gray-300 sm:text-lg">
            {t(translations.hero.subtitle)}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <button
              onClick={handleBook}
              className="flex items-center justify-center gap-2 rounded-full bg-amber-500 px-8 py-3.5 text-base font-bold text-teal-950 shadow-lg shadow-amber-500/20 transition-all hover:bg-amber-400 hover:shadow-amber-500/30 hover:scale-[1.02] active:scale-[0.98]"
            >
              {t(translations.hero.bookRide)}
            </button>
            <Link
              to="/pricing"
              className="flex items-center justify-center gap-2 rounded-full border border-teal-600/40 bg-teal-900/50 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-teal-800/70 hover:border-teal-600/60"
            >
              {t(translations.hero.viewPricing)}
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-amber-400" />
              {t(translations.hero.since)}
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-amber-400" />
              {t(translations.hero.happyCustomers)}
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-amber-400" />
              {t(translations.hero.safeRides)}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-teal-950 to-transparent" />
    </section>
  );
}
