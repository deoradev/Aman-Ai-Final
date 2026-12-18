
import React, { createContext, useState, useContext, useEffect, ReactNode, useCallback } from 'react';
import { translateAll } from '../services/translationService';
import { safeLocalStorage } from '../utils';
import enTranslations from '../locales/en.json';
import hiTranslations from '../locales/hi.json';
import esTranslations from '../locales/es.json';
const BUNDLED: Record<string, Translations> = { en: enTranslations, hi: hiTranslations, es: esTranslations };

// Define the structure for our translations
type Translations = { [key: string]: any };

interface LocalizationContextType {
  language: string;
  setLanguage: (language: string) => void;
  t: (key: string, params?: { [key: string]: string | number }) => any;
  isLoaded: boolean;
  isTranslating: boolean; 
}

const LocalizationContext = createContext<LocalizationContextType | undefined>(undefined);

// Helper function to get nested properties from the translation object
const getNestedTranslation = (obj: Translations, key: string): any => {
    return key.split('.').reduce((o, i) => (o ? o[i] : undefined), obj);
};

export const LocalizationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<string>(() => {
    return safeLocalStorage.getItem('amandigitalcare-language') || 'en';
  });
  
  const [sourceTranslations, setSourceTranslations] = useState<Translations>(enTranslations);
  const [activeTranslations, setActiveTranslations] = useState<Translations>(() => BUNDLED[safeLocalStorage.getItem('amandigitalcare-language') || 'en'] || enTranslations);
  const [isLoaded, setIsLoaded] = useState(true);
  const [isTranslating, setIsTranslating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 1. Load the source English file on initial mount
  useEffect(() => {
    // Already loaded synchronously via import
    setIsLoaded(true);
  }, []);

  // 2. This effect triggers when the language is changed
  useEffect(() => {
    if (!sourceTranslations) return; 

    safeLocalStorage.setItem('amandigitalcare-language', language);
    document.documentElement.lang = language;
    document.documentElement.dir = ['ar','ur','fa','he','ps','sd','yi','dv','ku','ckb'].includes(language.split('-')[0]) ? 'rtl' : 'ltr';

    if (BUNDLED[language]) {
      // Bundled locales apply instantly — no AI round-trip, no English flash.
      setActiveTranslations(BUNDLED[language]);
      setIsTranslating(false);
      return;
    }

    if (!navigator.onLine) {
      setActiveTranslations(sourceTranslations);
      return;
    }

    const performTranslation = async () => {
      setIsTranslating(true);
      try {
        const translatedData = await translateAll(sourceTranslations, language, (partial) => setActiveTranslations(partial));
        setActiveTranslations(translatedData);
      } catch (e) {
        console.error(`Translation failed for: ${language}`, e);
        setActiveTranslations(sourceTranslations); // Fallback to English
      } finally {
        setIsTranslating(false);
      }
    };
    
    performTranslation();

  }, [language, sourceTranslations]);

  const t = useCallback((key: string, params?: { [key: string]: string | number }): any => {
    // If translations haven't loaded yet, return an empty string or the last part of the key for a cleaner look
    if (!activeTranslations) return '';

    let translation = getNestedTranslation(activeTranslations, key);

    // Fallback to English source if the translated key is missing
    if (translation === undefined && sourceTranslations) {
        translation = getNestedTranslation(sourceTranslations, key);
    }
    
    let result = translation !== undefined ? translation : key;

    if (params && typeof result === 'string') {
      Object.keys(params).forEach(pKey => {
        result = result.replace(`{${pKey}}`, String(params[pKey]));
      });
    }
    return result;
  }, [activeTranslations, sourceTranslations]);

  if (error && !isLoaded) {
    return <div className="h-screen w-full flex items-center justify-center bg-red-50 text-red-800 p-10 text-center">
      <div>
        <p className="font-bold text-xl mb-2">{(BUNDLED[language]?.err?.init_title) || enTranslations.err?.init_title || 'System Initialization Error'}</p>
        <p>{error}</p>
      </div>
    </div>;
  }
  
  return (
    <LocalizationContext.Provider value={{ language, setLanguage, t, isLoaded, isTranslating }}>
      {children}
    </LocalizationContext.Provider>
  );
};

export const useLocalization = (): LocalizationContextType => {
  const context = useContext(LocalizationContext);
  if (context === undefined) {
    throw new Error('useLocalization must be used within a LocalizationProvider');
  }
  return context;
};
