import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import Logo from './Logo';
import LanguageToggle from '../ui/LanguageToggle';
import { useLanguage } from '../../hooks/useLanguage';
import { translations } from '../../data/translations';

const navLinks = [
  { path: '/', label: translations.nav.home },
  { path: '/services', label: translations.nav.services },
  { path: '/fleet', label: translations.nav.fleet },
  { path: '/pricing', label: translations.nav.pricing },
  { path: '/destinations', label: translations.nav.destinations },
  { path: '/about', label: translations.nav.about },
  { path: '/guide', label: translations.nav.guide },
  { path: '/contact', label: translations.nav.contact },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled || open
          ? 'bg-teal-900/95 backdrop-blur-md shadow-lg shadow-black/10'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                location.pathname === link.path
                  ? 'bg-amber-500/10 text-amber-400'
                  : 'text-gray-300 hover:bg-teal-800/50 hover:text-white'
              }`}
            >
              {t(link.label)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageToggle />
          <a
            href="tel:8384880133"
            className="hidden items-center gap-2 rounded-full bg-amber-500 px-4 py-2 text-sm font-semibold text-teal-950 transition-all hover:bg-amber-400 hover:shadow-lg hover:shadow-amber-500/20 sm:flex"
          >
            <Phone className="h-4 w-4" />
            {t(translations.nav.callNow)}
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-300 transition-colors hover:bg-teal-800/70 lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-teal-700/20 bg-teal-900/98 backdrop-blur-md lg:hidden">
          <nav className="mx-auto max-w-7xl px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                  location.pathname === link.path
                    ? 'bg-amber-500/10 text-amber-400'
                    : 'text-gray-300 hover:bg-teal-800/50 hover:text-white'
                }`}
              >
                {t(link.label)}
              </Link>
            ))}
            <div className="pt-3 border-t border-teal-700/20">
              <a
                href="tel:8384880133"
                className="flex items-center justify-center gap-2 rounded-full bg-amber-500 px-4 py-3 text-base font-semibold text-teal-950"
              >
                <Phone className="h-5 w-5" />
                {t(translations.nav.callNow)} - 8384880133
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
