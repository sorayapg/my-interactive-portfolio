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
 *
 * Prioridad del idioma inicial:
 *   1. Preferencia manual válida guardada en localStorage  → source 'manual'
 *   2. Idioma del navegador (solo si autoDetect está activo) → source 'detected'
 *   3. Español                                               → source 'default'
 * Solo la elección manual (setLang) se persiste; el idioma detectado no se guarda.
 */

const DICTIONARIES = { es, en };

export const DEFAULT_LANGUAGE = 'es';
export const SUPPORTED_LANGUAGES = Object.keys(DICTIONARIES);
export const LANGUAGE_STORAGE_KEY = 'portfolio.lang';

// Desactivada por defecto hasta que todos los contenidos estén traducidos.
// Se activa con VITE_I18N_AUTODETECT=true (nunca en .env.local: Vite lo carga también en el build).
export const AUTO_DETECT_ENABLED = import.meta.env.VITE_I18N_AUTODETECT === 'true';

const hasOwn = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

const isSupportedLanguage = (value) => typeof value === 'string' && hasOwn(DICTIONARIES, value);

// localStorage puede lanzar (modo privado, cookies bloqueadas) o contener un valor ajeno
const readStoredLanguage = () => {
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return isSupportedLanguage(stored) ? stored : null;
  } catch {
    return null;
  }
};

// Reconoce variantes regionales: 'es-ES', 'es_MX', 'EN-gb' → 'es', 'es', 'en'
const toPrimaryLanguage = (tag) =>
  typeof tag === 'string' ? tag.trim().toLowerCase().split(/[-_]/)[0] : '';

// Primer idioma soportado de navigator.languages; navigator.language como alternativa
const detectBrowserLanguage = () => {
  try {
    const { languages, language } = window.navigator;
    const candidates = [...(Array.isArray(languages) ? languages : []), language];
    for (const tag of candidates) {
      const primary = toPrimaryLanguage(tag);
      if (isSupportedLanguage(primary)) return primary;
    }
  } catch {
    // navigator no disponible: se ignora la detección
  }
  return null;
};

const resolveInitialLanguage = (autoDetect) => {
  const stored = readStoredLanguage();
  if (stored) return { lang: stored, source: 'manual' };

  const detected = autoDetect ? detectBrowserLanguage() : null;
  if (detected) return { lang: detected, source: 'detected' };

  return { lang: DEFAULT_LANGUAGE, source: 'default' };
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
  source: 'default',
  setLang: () => {},
  t: createTranslator(DEFAULT_LANGUAGE),
  supportedLanguages: SUPPORTED_LANGUAGES,
};

const LanguageContext = createContext(defaultValue);

export const LanguageProvider = ({ children, autoDetect = AUTO_DETECT_ENABLED }) => {
  const [{ lang, source }, setState] = useState(() => resolveInitialLanguage(autoDetect));

  const setLang = useCallback((next) => {
    if (!isSupportedLanguage(next)) return;
    setState({ lang: next, source: 'manual' });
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
    () => ({ lang, source, setLang, t: createTranslator(lang), supportedLanguages: SUPPORTED_LANGUAGES }),
    [lang, source, setLang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => useContext(LanguageContext);

export default LanguageContext;
