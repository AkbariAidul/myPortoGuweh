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

const readTheme = () =>
  document.documentElement.classList.contains('dark') ? 'dark' : 'light';

export function SiteProvider({ children }) {
  const [lang, setLang] = useState(readLang);
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('aidul-lang', lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
    try {
      window.localStorage.setItem('aidul-theme', theme);
    } catch {
      /* storage unavailable */
    }
  }, [theme]);

  const toggleLang = useCallback(() => setLang((value) => (value === 'en' ? 'id' : 'en')), []);
  const toggleTheme = useCallback(
    () => setTheme((value) => (value === 'dark' ? 'light' : 'dark')),
    []
  );

  const value = useMemo(
    () => ({ lang, toggleLang, theme, toggleTheme, t: content[lang] }),
    [lang, toggleLang, theme, toggleTheme]
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}
