import React, { createContext, useContext, useEffect, useState } from 'react';

const LanguageContext = createContext({ lang: 'es', setLang: () => {}, t: (es) => es });

const getInitialLang = () => {
  try {
    const saved = window.localStorage.getItem('lang');
    if (saved === 'es' || saved === 'en') return saved;
  } catch (e) { /* localStorage no disponible */ }
  const browser = (navigator.language || 'es').toLowerCase();
  return browser.startsWith('es') ? 'es' : 'en';
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(getInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try { window.localStorage.setItem('lang', lang); } catch (e) { /* ignorar */ }
  }, [lang]);

  // t(textoEnEspañol, textoEnInglés)
  const t = (es, en) => (lang === 'en' && en !== undefined ? en : es);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLang = () => useContext(LanguageContext);
