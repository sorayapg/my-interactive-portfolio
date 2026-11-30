import { useCallback, useState, useEffect } from 'react';
import { useService } from '../context/ServiceContext';
import { useLanguage } from '../i18n/LanguageContext';
import AccentText from '../i18n/AccentText';
import { localize } from '../i18n/localize';
import CertificationModal from '../components/CertificationModal';
import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';

const translatableFields = ['title', 'description', 'skills', 'achievements'];
const dateOptions = { year: 'numeric', month: 'long' };
const hasText = (value) => typeof value === 'string' && value.trim() !== '';

function localizeCertification(cert, lang) {
  if (lang === 'es') return cert;

  const translatedFields = Object.fromEntries(
    translatableFields.flatMap((field) => {
      const value = cert.translations?.[lang]?.[field];
      const valid = field === 'skills' || field === 'achievements'
        ? Array.isArray(value) && value.length > 0 && value.every(hasText)
        : hasText(value);
      return valid ? [[field, value]] : [];
    })
  );
  const localized = localize({ ...cert, translations: { [lang]: translatedFields } }, lang, translatableFields);
  const fieldLanguages = Object.fromEntries(
    translatableFields
      .filter((field) => !Object.hasOwn(translatedFields, field))
      .map((field) => [field, 'es'])
  );
  return { ...localized, fieldLanguages };
}

function formatIssueDate(issueDate, lang) {
  if (!issueDate) return null;

  const date = new Date(issueDate + '-01');
  if (!lang) return date.toLocaleDateString('es-ES', dateOptions);
  if (Number.isNaN(date.getTime())) return null;

  // Los meses del formulario son ISO. Los demás formatos conservan el parseo anterior.
  const options = /^\d{4}-(0[1-9]|1[0-2])$/.test(issueDate)
    ? { ...dateOptions, timeZone: 'UTC' }
    : dateOptions;
  return date.toLocaleDateString(lang === 'en' ? 'en-GB' : 'es-ES', options);
}

// Devuelve un Set con los IDs de las N certificaciones más recientes (por issueDate)
const getRecentIds = (certs, n = 2) => {
  const sorted = [...certs]
    .filter((c) => c.issueDate)
    .sort((a, b) => b.issueDate.localeCompare(a.issueDate));
  return new Set(sorted.slice(0, n).map((c) => c.id));
};

function Certifications({ localizeCertifications = false }) {
  const { listCertifications } = useService();
  const { lang, t } = useLanguage();
  const [certifications, setCertifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCertId, setSelectedCertId] = useState(null);
  const closeCertification = useCallback(() => setSelectedCertId(null), []);

  useEffect(() => {
    loadCertifications();
  }, []);

  const loadCertifications = async () => {
    setLoading(true);
    const { data } = await listCertifications();
    if (data) {
      setCertifications(data.filter((c) => c.visible !== false));
    }
    setLoading(false);
  };

  // Sección vacía: no mostrar nada si no hay certificaciones en Firestore
  if (!loading && certifications.length === 0) return null;

  if (loading) {
    return (
      <section id="certifications" className="py-14 bg-pink-50 text-gray-800">
        <div className="container mx-auto px-4">
          <h2 className="portfolio-title text-center mb-12"><AccentText text={t('sections.certifications.title')} accentClassName="portfolio-accent" /></h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="animate-pulse bg-pink-100/60 rounded-2xl h-64" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  const recentIds = getRecentIds(certifications, 2);
  const displayedCertifications = localizeCertifications
    ? certifications.map((cert) => localizeCertification(cert, lang))
    : certifications;
  const selectedCert = displayedCertifications.find((cert) => cert.id === selectedCertId);
  const dateLanguage = localizeCertifications ? lang : undefined;

  return (
    <>
      <section id="certifications" className="py-14 bg-pink-50 text-gray-800">
        <div className="container mx-auto px-4">
          {/* Encabezado */}
          <h2 className="portfolio-title text-center mb-3"><AccentText text={t('sections.certifications.title')} accentClassName="portfolio-accent" /></h2>
                    <p className="portfolio-subtitle text-center mb-14">{t('sections.certifications.subtitle')}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedCertifications.map((cert) => {
              const isRecent = recentIds.has(cert.id);
              const formattedDate = formatIssueDate(cert.issueDate, dateLanguage);
              const fieldLanguages = localizeCertifications ? cert.fieldLanguages : undefined;

              return (
                <div
                  key={cert.id}
                  onClick={() => setSelectedCertId(cert.id)}
                  className={`group relative flex flex-col bg-white rounded-2xl overflow-hidden cursor-pointer
                    transition-all duration-200 ease-out
                    hover:-translate-y-1.5
                    ${
                      isRecent
                        ? 'border border-pink-200 shadow-sm hover:shadow-[0_12px_32px_rgba(244,114,182,0.20)]'
                        : 'border border-purple-100 shadow-sm hover:shadow-[0_8px_24px_rgba(167,139,250,0.18)]'
                    }`}
                >
                  {/* Etiqueta Reciente — pequeña y discreta, solo en las 2 más nuevas */}
                  {isRecent && (
                    <span className="absolute top-2.5 right-2.5 z-10 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-pink-50 text-pink-400 border border-pink-100 leading-tight">
                      {t('sections.certifications.recent')}
                    </span>
                  )}

                  {/* Zona imagen — bloque completo, sin padding, imagen al 100% del ancho */}
                  <div className="w-full h-56 md:h-64 bg-gradient-to-br from-pink-50 to-purple-50 overflow-hidden">
                    {cert.imageUrl ? (
                      <img
                        src={cert.imageUrl}
                        alt={cert.title}
                        lang={fieldLanguages?.title}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="w-20 h-20 rounded-full bg-pink-100 flex items-center justify-center text-3xl">
                          🎓
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Contenido de la card — compacto */}
                  <div className="flex flex-col flex-1 px-4 pt-3 pb-2">
                    {/* Plataforma — badge con jerarquía visible */}
                    <span className="inline-block self-start text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full bg-purple-100 text-purple-500 mb-1.5">
                      {cert.platform}
                    </span>

                    {/* Título — peso visual principal */}
                    <h3 className="text-[14px] font-bold text-gray-800 leading-snug mb-1 group-hover:text-pink-500 transition-colors duration-150" lang={fieldLanguages?.title}>
                      {cert.title}
                    </h3>

                    {/* Fecha */}
                    {formattedDate && (
                      <p className="text-xs text-gray-500 font-medium mb-2">
                        {formattedDate}
                      </p>
                    )}

                    {/* Skills — chips suaves al fondo del contenido */}
                    {cert.skills && cert.skills.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-auto">
                        {cert.skills.slice(0, 3).map((skill) => (
                          <span
                            key={skill}
                            lang={fieldLanguages?.skills}
                            className="px-2 py-0.5 text-xs bg-purple-50 text-purple-400 rounded-full"
                          >
                            {skill}
                          </span>
                        ))}
                        {cert.skills.length > 3 && (
                          <span className="px-2 py-0.5 text-xs bg-pink-50 text-pink-300 rounded-full">
                            +{cert.skills.length - 3}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Footer de la card */}
                  <div className="px-5 pb-4 pt-2 flex items-center justify-between border-t border-pink-100">
                    <span className="text-xs text-pink-500 font-medium group-hover:underline">
                      {t('sections.certifications.viewDetails')}
                    </span>
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-1.5 rounded-lg text-pink-200 hover:text-pink-500 hover:bg-pink-50 transition"
                        title={t('sections.certifications.verify')}
                      >
                        <ArrowTopRightOnSquareIcon className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Modal de detalle */}
      {selectedCert && (
        <CertificationModal
          cert={selectedCert}
          formattedDate={formatIssueDate(selectedCert.issueDate, dateLanguage)}
          onClose={closeCertification}
          localizeLabels={localizeCertifications}
        />
      )}
    </>
  );
}

export default Certifications;
