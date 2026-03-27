import { useLanguage } from '../../hooks/useLanguage';

export default function LanguageToggle() {
  const { lang, toggleLang } = useLanguage();

  return (
    <button
      onClick={toggleLang}
      className="relative flex items-center gap-1.5 rounded-full bg-teal-900/80 backdrop-blur-sm px-3 py-1.5 text-xs font-semibold transition-all hover:bg-teal-800 border border-teal-600/50"
      aria-label="Toggle language"
    >
      <span className={`transition-colors ${lang === 'en' ? 'text-amber-400' : 'text-gray-400'}`}>EN</span>
      <span className="text-gray-500">|</span>
      <span className={`transition-colors ${lang === 'hi' ? 'text-amber-400' : 'text-gray-400'}`}>हि</span>
    </button>
  );
}
