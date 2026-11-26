import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import es from './locales/es';
import en from './locales/en';

/**
 * LanguageContext
 *
 * Idioma activo del Portfolio público. Es independiente de ServiceContext:
 * no conoce ni condiciona el origen de los datos (contentService / mockService).
 *
 * Fuera de un LanguageProvider, useLanguage() devuelve el idioma predeterminado
 * y un setLang sin efecto, de modo que /admin y /demo siguen en español.
 */

const DICTIONARIES = { es, en };

export const DEFAULT_LANGUAGE = 'es';
export const SUPPORTED_LANGUAGES = Object.keys(DICTIONARIES);
export const LANGUAGE_STORAGE_KEY = 'portfolio.lang';

const hasOwn = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

const isSupportedLanguage = (value) => typeof value === 'string' && hasOwn(DICTIONARIES, value);

// localStorage puede lanzar (modo privado, cookies bloqueadas) o contener un valor ajeno
const readStoredLanguage = () => {
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return isSupportedLanguage(stored) ? stored : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
};

const lookup = (dictionary, key) => {
  let node = dictionary;
  for (const part of String(key).split('.')) {
    if (node === null || typeof node !== 'object' || !hasOwn(node, part)) return undefined;
    node = node[part];
  }
  return typeof node === 'string' && node.trim() !== '' ? node : undefined;
};

// Clave inexistente en el idioma activo → español → la propia clave
const createTranslator = (lang) => (key) =>
  lookup(DICTIONARIES[lang], key) ?? lookup(DICTIONARIES[DEFAULT_LANGUAGE], key) ?? String(key);

const defaultValue = {
  lang: DEFAULT_LANGUAGE,
  setLang: () => {},
  t: createTranslator(DEFAULT_LANGUAGE),
  supportedLanguages: SUPPORTED_LANGUAGES,
};

const LanguageContext = createContext(defaultValue);

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState(readStoredLanguage);

  const setLang = useCallback((next) => {
    if (!isSupportedLanguage(next)) return;
    setLangState(next);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    } catch {
      // Sin persistencia: el idioma sigue aplicándose durante la sesión
    }
  }, []);

  // Mantiene <html lang> y lo restaura al salir del Portfolio público
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.lang;
    root.lang = lang;
    return () => {
      root.lang = previous;
    };
  }, [lang]);

  const value = useMemo(
    () => ({ lang, setLang, t: createTranslator(lang), supportedLanguages: SUPPORTED_LANGUAGES }),
    [lang, setLang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => useContext(LanguageContext);

export default LanguageContext;
