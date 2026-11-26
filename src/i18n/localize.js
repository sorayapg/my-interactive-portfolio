const hasOwn = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

// Una traducción vacía se considera ausente y se conserva el valor base
const isUsable = (value) => {
  if (value === undefined || value === null) return false;
  if (typeof value === 'string') return value.trim() !== '';
  if (Array.isArray(value)) return value.length > 0;
  return true;
};

/**
 * localize(item, lang, fields)
 *
 * Devuelve una copia superficial de `item` en la que cada campo de `fields`
 * se sustituye por `item.translations[lang][campo]` cuando esa traducción existe.
 * Si falta o está vacía, se conserva el valor base (español), campo a campo.
 *
 * No modifica `item`. Solo se pueden sustituir los campos indicados en `fields`.
 * Si `item` no es un objeto, se devuelve tal cual.
 */
export function localize(item, lang, fields) {
  if (item === null || typeof item !== 'object' || Array.isArray(item)) return item;

  const result = { ...item };
  const translations = item.translations;
  const overrides =
    translations !== null && typeof translations === 'object' && hasOwn(translations, lang)
      ? translations[lang]
      : null;

  if (overrides === null || typeof overrides !== 'object' || !Array.isArray(fields)) return result;

  for (const field of fields) {
    if (hasOwn(overrides, field) && isUsable(overrides[field])) {
      result[field] = overrides[field];
    }
  }
  return result;
}
