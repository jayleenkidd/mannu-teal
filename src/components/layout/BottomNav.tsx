import { Link, useLocation } from 'react-router-dom';
import { Home, Briefcase, Car, DollarSign, Phone } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { translations } from '../../data/translations';

const tabs = [
  { path: '/', icon: Home, label: translations.nav.home },
  { path: '/services', icon: Briefcase, label: translations.nav.services },
  { path: '/fleet', icon: Car, label: translations.nav.fleet },
  { path: '/pricing', icon: DollarSign, label: translations.nav.pricing },
  { path: '/contact', icon: Phone, label: translations.nav.contact },
];

export default function BottomNav() {
  const location = useLocation();
  const { t } = useLanguage();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-teal-700/30 bg-teal-900/95 backdrop-blur-md safe-bottom md:hidden">
      <div className="flex items-stretch justify-around">
        {tabs.map((tab) => {
          const active = location.pathname === tab.path;
          return (
            <Link
              key={tab.path}
              to={tab.path}
              className={`flex flex-1 flex-col items-center gap-0.5 py-2 pt-2.5 text-[10px] font-medium transition-colors ${
                active ? 'text-amber-400' : 'text-gray-500'
              }`}
            >
              <div className={`relative flex items-center justify-center ${active ? '' : ''}`}>
                {active && (
                  <span className="absolute -top-1 h-1 w-6 rounded-full bg-amber-400" />
                )}
                <tab.icon className={`h-5 w-5 ${active ? 'stroke-[2.5]' : ''}`} />
              </div>
              <span>{t(tab.label)}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
