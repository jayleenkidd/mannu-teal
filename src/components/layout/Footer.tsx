import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import Logo from './Logo';
import { useLanguage } from '../../hooks/useLanguage';
import { translations } from '../../data/translations';
import { getWhatsAppUrl } from '../../utils/whatsapp';

export default function Footer() {
  const { t } = useLanguage();

  const quickLinks = [
    { path: '/', label: translations.nav.home },
    { path: '/services', label: translations.nav.services },
    { path: '/fleet', label: translations.nav.fleet },
    { path: '/pricing', label: translations.nav.pricing },
    { path: '/destinations', label: translations.nav.destinations },
    { path: '/about', label: translations.nav.about },
    { path: '/guide', label: translations.nav.guide },
    { path: '/faq', label: translations.nav.faq },
    { path: '/terms', label: translations.nav.terms },
  ];

  const serviceLinks = [
    { label: translations.services.airport.title },
    { label: translations.services.railway.title },
    { label: translations.services.sightseeing.title },
    { label: translations.services.outstation.title },
    { label: translations.services.wedding.title },
  ];

  return (
    <footer className="bg-teal-900 pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo />
            <p className="text-sm leading-relaxed text-gray-400">
              {t(translations.footer.tagline)}
            </p>
            <div className="flex gap-3">
              <a
                href={getWhatsAppUrl('Hi, I need information about your services.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-800/30 text-gray-400 transition-all hover:bg-green-500/20 hover:text-green-400"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href="tel:8384880133"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-800/30 text-gray-400 transition-all hover:bg-amber-500/20 hover:text-amber-400"
                aria-label="Call"
              >
                <Phone className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              {t(translations.footer.quickLinks)}
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 transition-colors hover:text-amber-400"
                  >
                    {t(link.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              {t(translations.footer.ourServices)}
            </h3>
            <ul className="space-y-2">
              {serviceLinks.map((link, i) => (
                <li key={i}>
                  <Link
                    to="/services"
                    className="text-sm text-gray-400 transition-colors hover:text-amber-400"
                  >
                    {t(link.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              {t(translations.footer.contactInfo)}
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <div>
                  <a href="tel:8384880133" className="block hover:text-amber-400 transition-colors">
                    8384880133
                  </a>
                  <a href="tel:8279637206" className="block hover:text-amber-400 transition-colors">
                    8279637206
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>C-42 Ram Nagar Colony, Balaji Puram, Mathura, UP</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>{t(translations.contact.alwaysOpen)}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-teal-700/20 pt-6 text-center">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Mannu Tour & Travels. {t(translations.footer.rights)}
          </p>
        </div>
      </div>
    </footer>
  );
}
