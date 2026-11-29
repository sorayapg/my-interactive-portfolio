import { useCallback, useState, useEffect } from 'react';
import { useService } from '../context/ServiceContext';
import ProjectModal from '../components/ProjectModal';
import { useLanguage } from '../i18n/LanguageContext';
import AccentText from '../i18n/AccentText';
import { localize } from '../i18n/localize';

const translatableFields = ['title', 'description', 'longDescription', 'challenge', 'learned'];

function localizeProject(project, lang) {
  const translatedFields = Object.fromEntries(
    translatableFields.flatMap((field) => {
      const value = project.translations?.[lang]?.[field];
      return typeof value === 'string' && value.trim() ? [[field, value]] : [];
    })
  );
  const localized = localize(
    { ...project, title: project.name || project.title, translations: { [lang]: translatedFields } },
    lang,
    translatableFields
  );
  const fieldLanguages = Object.fromEntries(
    translatableFields
      .filter((field) => lang !== 'es' && !Object.hasOwn(translatedFields, field))
      .map((field) => [field, 'es'])
  );
  return { ...localized, name: localized.title, fieldLanguages };
}

// Datos de fallback (contenido actual hardcodeado)
const fallbackProjects = [
  {
    id: 'fallback-1',
    name: 'CalendarApp',
    description: 'Una aplicación completa tipo calendario desarrollada para gestionar eventos. Permite a los usuarios crear, visualizar, editar y eliminar eventos de forma sencilla.',
    stack: ['React', 'Node.js', 'MongoDB', 'Redux Toolkit', 'Express'],
    liveUrl: 'https://calendar-app-backend-pro.up.railway.app/auth/login',
    frontendRepo: 'https://github.com/sorayapg/calendarApp',
    backendRepo: 'https://github.com/sorayapg/calendarApp_Backend',
  },
];

function Projects({ localizeProjects = false }) {
  const { listProjects } = useService();
  const { lang, t } = useLanguage();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const closeProject = useCallback(() => setSelectedProjectId(null), []);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    setLoading(true);
    const { data } = await listProjects();

    if (data && data.length > 0 && !data[0].id?.startsWith('temp-')) {
      setProjects(data.filter((p) => p.visible !== false));
    } else {
      setProjects(fallbackProjects);
    }

    setLoading(false);
  };

  if (loading) {
    return (
      <section id="projects" className="py-20 bg-gradient-to-b from-white to-violet-50 text-gray-800">
        <div className="container mx-auto px-4">
          <h2 className="portfolio-title text-center mb-12"><AccentText text={t('sections.projects.title')} accentClassName="portfolio-accent" /></h2>
          <div className="flex justify-center py-12">
            <div className="animate-pulse flex space-x-4">
              <div className="rounded-2xl bg-violet-100 h-64 w-96"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const displayedProjects = localizeProjects
    ? projects.map((project) => localizeProject(project, lang))
    : projects;
  const selectedProject = displayedProjects.find((project) => project.id === selectedProjectId);

  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-white to-violet-50 text-gray-800">
      <div className="container mx-auto px-4">
        <h2 className="portfolio-title text-center mb-12"><AccentText text={t('sections.projects.title')} accentClassName="portfolio-accent" /></h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {displayedProjects.map((project) => {
            const title = project.name || project.title;
            const techs = project.technologies || project.stack || [];
            const visibleTechs = techs.slice(0, 4);
            const extraCount = techs.length - visibleTechs.length;

            return (
              <div
                key={project.id}
                className="bg-white rounded-2xl shadow-md border border-violet-100 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2" lang={localizeProjects ? project.fieldLanguages.title : undefined}>{title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4" lang={localizeProjects ? project.fieldLanguages.description : undefined}>
                    {project.description}
                  </p>

                  {techs.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {visibleTechs.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 bg-pink-100 text-pink-700 rounded-full text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                      {extraCount > 0 && (
                        <span className="px-2.5 py-0.5 bg-violet-100 text-violet-500 rounded-full text-xs font-medium">
                          {t('sections.projects.moreCount').replace('{count}', extraCount)}
                        </span>
                      )}
                    </div>
                  )}

                  <div className="flex-1" />

                  <button
                    onClick={() => setSelectedProjectId(project.id)}
                    className="w-full py-2.5 px-4 bg-gradient-to-r from-violet-400 to-purple-500 text-white font-semibold rounded-xl hover:from-violet-500 hover:to-purple-600 transition text-sm"
                  >
                    {t('sections.projects.viewDetails')}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={closeProject}
          localizeLabels={localizeProjects}
        />
      )}
    </section>
  );
}

export default Projects;
