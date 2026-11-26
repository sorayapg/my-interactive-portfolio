import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react';
import { GlobeAltIcon } from '@heroicons/react/24/outline';
import { CheckIcon, ChevronDownIcon } from '@heroicons/react/20/solid';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * Selector de idioma del Header.
 * Usa Listbox de Headless UI: navegación con teclado (flechas, Enter, Escape),
 * cierre al pulsar fuera, retorno del foco y roles/estados ARIA incluidos.
 * Elegir una opción es una preferencia manual: LanguageContext la persiste.
 */
function LanguageSelector() {
  const { lang, setLang, t, supportedLanguages } = useLanguage();

  return (
    <Listbox value={lang} onChange={setLang}>
      <div className="relative shrink-0">
        <ListboxButton
          aria-label={`${t('language.label')}: ${t(`language.${lang}`)}`}
          // Headless UI no abre el Listbox con Enter; en un botón con menú se espera que sí
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              e.currentTarget.click();
            }
          }}
          className="flex items-center gap-1 px-2.5 sm:px-3 py-2 rounded-full border border-pink-100 bg-white/70 text-sm font-medium text-purple-500
            hover:bg-pink-100 hover:text-pink-600 data-[open]:bg-pink-100
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-200
            transition-colors duration-200"
        >
          <GlobeAltIcon className="w-5 h-5 shrink-0 text-purple-400" aria-hidden="true" />
          <span className="uppercase" aria-hidden="true">{lang}</span>
          <ChevronDownIcon className="hidden sm:block w-4 h-4 shrink-0 text-purple-300" aria-hidden="true" />
        </ListboxButton>

        <ListboxOptions
          className="absolute right-0 z-50 mt-2 w-40 p-1 rounded-2xl bg-white border border-pink-100 shadow-lg focus:outline-none"
        >
          {supportedLanguages.map((code) => (
            <ListboxOption
              key={code}
              value={code}
              lang={code}
              className="group flex items-center justify-between gap-2 px-3 py-2 rounded-xl cursor-pointer select-none text-sm text-purple-600
                data-[focus]:bg-pink-50 data-[focus]:text-pink-600 data-[selected]:font-semibold"
            >
              <span>{t(`language.${code}`)}</span>
              <CheckIcon className="hidden group-data-[selected]:block w-4 h-4 shrink-0 text-pink-500" aria-hidden="true" />
            </ListboxOption>
          ))}
        </ListboxOptions>
      </div>
    </Listbox>
  );
}

export default LanguageSelector;
