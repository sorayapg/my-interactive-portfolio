import React from 'react';
import { CodeBracketIcon } from '@heroicons/react/24/outline'; // Importa el icono de Heroicons
import { useLanguage } from '../i18n/LanguageContext';
import ContactIcon from './ContactIcon';

function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-gradient-to-r from-[#e9d5ff] via-[#fbcfe8] to-[#bfdbfe] border-t border-white/40 mt-10 pt-6 pb-8 text-center">
      <div className="container mx-auto px-4">
        {/* Enlaces a redes sociales */}
        <div className="flex justify-center gap-4 mb-4">

          {/* GitHub */}
          <a
            href="https://github.com/sorayapg"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full text-purple-500 hover:text-purple-700 hover:bg-white/60 hover:scale-110 hover:-translate-y-0.5 transition-all duration-200"
            aria-label="GitHub"
          >
            <ContactIcon kind="github" className="h-6 w-6" />
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/soraya-povedano/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full text-blue-500 hover:text-blue-600 hover:bg-white/60 hover:scale-110 hover:-translate-y-0.5 transition-all duration-200"
            aria-label="LinkedIn"
          >
            <ContactIcon kind="linkedin" className="h-6 w-6" />
          </a>

          {/* CodePen */}
          <a
            href="https://codepen.io/Soraya-Povedano-Gallardo"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full text-pink-500 hover:text-pink-600 hover:bg-white/60 hover:scale-110 hover:-translate-y-0.5 transition-all duration-200"
            aria-label="CodePen"
          >
            <CodeBracketIcon className="h-6 w-6" />
          </a>

        </div>

        {/* Texto de derechos de autor */}
        <p className="text-sm text-purple-700/70">
          &copy; {new Date().getFullYear()} Soraya Povedano Gallardo. {t('footer.rights')}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
