import { useState, useEffect } from 'react';
import StoryboardModal from '../components/StoryboardModal';
import { listStorybook } from '../services/contentService';
import { useLanguage } from '../i18n/LanguageContext';
import AccentText from '../i18n/AccentText';

// Fallback local — se usa solo si Firestore está vacío
const VINETAS_FALLBACK = [
  {
    id: 1,
    title: '🎀 Viñeta 1: ¡Hola mundo!',
    text: '¡Soy Soraya! Desarrolladora Front-End apasionada por crear experiencias digitales mágicas. 📍 Desde Luanco, creando interfaces con alegría y mucho código.',
    img: '/images/storyboard/hola-mundo.png',
    alt: 'Viñeta 1: ¡Hola mundo!',
    bg: 'bg-white',
  },
  {
    id: 2,
    title: '🧁 Viñeta 2: Formación, el inicio',
    text: '🎓 Me formé en Desarrollo de Aplicaciones Web en CIFP Avilés. Aquí aprendí JavaScript, React, HTML, CSS y Bootstrap. ¡Fue el inicio de mi hechizo tecnológico!',
    img: '/images/storyboard/formacion-daw.png',
    alt: 'Viñeta 2: Formación, el inicio',
    bg: 'bg-pink-100',
  },
  {
    id: 3,
    title: '☁️ Viñeta 3: Cloud Portal Telefónica',
    text: '💻 Trabajé en el desarrollo frontend del Cloud Portal corporativo de Telefónica, creando componentes reutilizables dentro de una arquitectura híbrida Joomla (PHP) + JavaScript. ⚙️ Aquí trabajé con integración real con backend, lógica de negocio y entorno enterprise, mejorando rendimiento, estructura y experiencia de usuario. 🚀 Fue el paso donde mis habilidades pasaron de aprendizaje a experiencia profesional real en producto corporativo.',
    img: '/images/storyboard/cloud-telefonica.png',
    alt: 'Viñeta 3: Cloud Portal Telefónica',
    bg: 'bg-indigo-100',
  },
  {
    id: 4,
    title: '🍡 Viñeta 4: Primeras prácticas',
    text: '🔰 En Visualia 360 me enfrenté a APIs, traducciones dinámicas y WordPress. ¡Mis poderes crecían entre idiomas y plugins!',
    img: '/images/storyboard/visualia-practicas.png',
    alt: 'Viñeta 4: Primeras prácticas',
    bg: 'bg-blue-100',
  },
  {
    id: 5,
    title: '🌟 Viñeta 5: Misiones en DXC Technology',
    text: '👩‍💻 Desde febrero a mayo 2024, desarrollé apps con React, pruebas automatizadas con Selenium y Jest, y trabajé con equipos ágiles (Scrum y Waterfall). 💚 ¡Incluso participé en un proyecto premiado de huella de carbono!',
    img: '/images/storyboard/dxc-experiencia.png',
    alt: 'Viñeta 5: Misiones en DXC Technology',
    bg: 'bg-green-100',
  },
  {
    id: 6,
    title: '🛠️ Viñeta 6: Mi stack kawaii',
    text: '🧠 Mi arsenal: JavaScript (ES6+), React, Figma, GitHub, Jenkins, Selenium, pruebas unitarias y diseño UX/UI. 📈 ¡Siempre aprendiendo para subir de nivel!',
    img: '/images/storyboard/stack-tecnologico.png',
    alt: 'Viñeta 6: Mi stack kawaii',
    bg: 'bg-yellow-100',
  },
  {
    id: 7,
    title: '🧑‍🚀 Viñeta 7: Proyecto con superpoderes',
    text: '🗓️ App de calendario con React, Node.js, MongoDB: 🔗 Frontend / Backend 👾 Tecnologías utilizadas: React, Redux Toolkit, Node, Express, MongoDB Compass.',
    img: '/images/storyboard/calendar-app.png',
    alt: 'Viñeta 7: Proyecto con superpoderes',
    bg: 'bg-purple-100',
  },
  {
    id: 8,
    title: '📚 Viñeta 8: Certificaciones mágicas',
    text: '🎓 Cursos que me han dado +100 puntos de experiencia: ✔️ Generative AI (AWS) ✔️ JavaScript, diseño web, IA aplicada ✔️ ¡Y muchos más!',
    img: '/images/storyboard/certificaciones.png',
    alt: 'Viñeta 8: Certificaciones mágicas',
    bg: 'bg-blue-100',
  },
  {
    id: 9,
    title: '🎯 Viñeta 9: ¿Qué busco ahora?',
    text: '✨ Busco nuevos desafíos donde pueda crear interfaces adorables, eficientes y llenas de UX/UI kawaii. 🫶 Si tu equipo cree en la magia de la tecnología, ¡conectemos!',
    img: '/images/storyboard/busqueda-actual.png',
    alt: 'Viñeta 9: ¿Qué busco ahora?',
    bg: 'bg-pink-100',
  },
];

function Storyboard() {
  const { t } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [vinetas, setVinetas] = useState(VINETAS_FALLBACK);

  useEffect(() => {
    listStorybook().then(({ data }) => {
      if (data && data.length > 0) {
        // Firestore como fuente principal — filtrar solo visibles y ordenar
        const visibles = data
          .filter((v) => v.visible !== false)
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
        setVinetas(visibles);
      }
      // Si Firestore está vacío o falla, VINETAS_FALLBACK ya es el estado inicial
    });
  }, []);

  return (
    <>
      <section id="storyboard" className="py-14 bg-purple-100 text-gray-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="portfolio-title text-center mb-2"><AccentText text={t('sections.storyboard.title')} accentClassName="portfolio-accent" /></h2>
                    <p className="portfolio-subtitle text-center mb-10">{t('sections.storyboard.subtitle')}</p>

          {/* Grid: 1 col móvil → 2 sm → 3 md → 4 lg → 5 xl */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {vinetas.map((vineta, index) => (
              <div
                key={vineta.id ?? index}
                onClick={() => setSelectedIndex(index)}
                className={`group flex flex-col ${vineta.bg} rounded-xl shadow-md border-2 border-gray-300 overflow-hidden cursor-pointer
                  transition-all duration-200 hover:-translate-y-1 hover:shadow-xl`}
              >
                {/* Bloque imagen — aspect cuadrado, ocupa todo el ancho de la card */}
                <div className="w-full aspect-square overflow-hidden">
                  <img
                    src={vineta.img}
                    alt={vineta.alt}
                    style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center' }}
                    className="group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                {/* Título + CTA — compacto, no roba protagonismo */}
                <div className="w-full px-3 py-2 text-left border-t border-white/40">
                  <h3 className="text-[0.85rem] font-semibold text-gray-800 leading-snug mb-1 line-clamp-2">{vineta.title}</h3>
                  <span className="text-xs text-purple-500 font-medium group-hover:underline">
                    {t('sections.storyboard.viewStory')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal con carrusel de viñetas */}
      {selectedIndex !== null && (
        <StoryboardModal
          vinetas={vinetas}
          selectedIndex={selectedIndex}
          onClose={() => setSelectedIndex(null)}
          onNavigate={setSelectedIndex}
        />
      )}
    </>
  );
}

export default Storyboard;
