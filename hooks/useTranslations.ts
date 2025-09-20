import { useCallback } from 'react';
import { translations } from '../lib/translations';

export const useTranslations = (language: string) => {
  const t = useCallback((key: string): string => {
    const translationSet = translations[key];
    if (!translationSet) {
      console.warn(`Translation key "${key}" not found.`);
      return key; // Return the key as a fallback
    }
    return translationSet[language] || translationSet['en'] || key;
  }, [language]);

  return t;
};
