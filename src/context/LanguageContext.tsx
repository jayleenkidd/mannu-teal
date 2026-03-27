import { createContext, useState, useCallback, type ReactNode } from 'react';
import type { Lang } from '../data/translations';

interface LanguageContextType {
  lang: Lang;
  toggleLang: () => void;
  t: (obj: Record<Lang, string>) => string;
}

export const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  toggleLang: () => {},
  t: (obj) => obj.en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en');

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'hi' : 'en'));
  }, []);

  const t = useCallback(
    (obj: Record<Lang, string>) => obj[lang] || obj.en,
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
