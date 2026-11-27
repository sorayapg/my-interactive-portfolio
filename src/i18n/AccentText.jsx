import { Fragment } from 'react';

/**
 * Renderiza un texto traducido con una palabra destacada marcada con asteriscos,
 * p. ej. 'Mis *Proyectos* Destacados' → Mis <span>Proyectos</span> Destacados.
 * Cada idioma decide el orden de las palabras y los espacios dentro de su cadena;
 * si no hay marcas, se devuelve el texto tal cual.
 */
function AccentText({ text, accentClassName }) {
  const parts = String(text).split(/\*([^*]+)\*/);

  return parts.map((part, index) => {
    if (part === '') return null;
    return index % 2 === 1
      ? <span key={index} className={accentClassName}>{part}</span>
      : <Fragment key={index}>{part}</Fragment>;
  });
}

export default AccentText;
