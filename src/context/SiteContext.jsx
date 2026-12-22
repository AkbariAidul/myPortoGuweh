import { useCallback, useEffect, useMemo, useState } from 'react';
import { content } from '../data/content';
import { SiteContext } from './site';

const readLang = () => {
  try {
    return window.localStorage.getItem('aidul-lang') === 'id' ? 'id' : 'en';
  } catch {
    return 'en';
  }
};

export function SiteProvider({ children }) {
  const [lang, setLang] = useState(readLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('aidul-lang', lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang]);

  const toggleLang = useCallback(() => setLang((value) => (value === 'en' ? 'id' : 'en')), []);

  const value = useMemo(
    () => ({ lang, toggleLang, t: content[lang] }),
    [lang, toggleLang]
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}
