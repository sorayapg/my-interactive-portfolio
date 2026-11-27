import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[45vh] py-8 md:py-12 flex items-center justify-center text-center text-gray-800"
             style={{ backgroundColor: '#FCE7F3' }}> {/* Padding vertical, fondo rosa pastel ligero */}
      <div className="container mx-auto px-4 max-w-md"> {/* Mantenemos max-w-md */}
        <h1 className="portfolio-title text-5xl md:text-6xl mb-4">
          {t('hero.greeting')} <span className="portfolio-accent">Soraya</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8">
          {t('hero.tagline')}
        </p>
        {/* Aquí podrías añadir tu foto, si quieres que esté en la sección Hero */}
        {/* <img src="/images/tu-foto.jpg" alt="Soraya Povedano" className="mx-auto rounded-full w-40 h-40 object-cover mb-8" /> */}
        <p className="text-lg">
          {t('hero.intro')}
        </p>
        {/* Podríamos añadir un botón o enlace aquí que lleve a la sección de proyectos o sobre mí */}
      </div>
    </section>
  );
}

export default Hero;