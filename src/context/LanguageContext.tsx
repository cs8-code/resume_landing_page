import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type Language = 'de' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Always start in German: the page is pre-rendered in German at build time, and the first
  // browser render must match that HTML for hydration to work.
  const [language, setLanguage] = useState<Language>('de');

  // After hydration, switch to the language the user explicitly picked earlier, if any.
  useEffect(() => {
    try {
      const savedLanguage = localStorage.getItem('language');
      const userSetFlag = localStorage.getItem('languageSetByUser') === 'true';

      if (userSetFlag && (savedLanguage === 'de' || savedLanguage === 'en')) {
        document.getElementById('html-root')?.setAttribute('lang', savedLanguage);
        setLanguage(savedLanguage);
      }
    } catch (error) {
      // localStorage might not be available (disabled in browser, etc.)
      console.warn('localStorage not available, using default language:', error);
    }
  }, []);

  const setLanguageWithLog = (lang: Language) => {
    try {
      localStorage.setItem('language', lang);
      // Mark that the user explicitly chose a language so we respect it on future loads.
      localStorage.setItem('languageSetByUser', 'true');
      // Update HTML lang attribute
      document.getElementById('html-root')?.setAttribute('lang', lang);
      setLanguage(lang);
    } catch (error) {
      // If localStorage fails, still update the language state
      console.warn('Could not save language preference to localStorage:', error);
      document.getElementById('html-root')?.setAttribute('lang', lang);
      setLanguage(lang);
    }
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: setLanguageWithLog }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}