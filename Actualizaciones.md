# Actualizaciones del Portfolio — Registro de implementaciones

Portfolio personal con CMS integrado, diseño kawaii/pastel y animaciones SVG.

---

## Stack tecnológico

| Capa | Tecnología |
|---|---|
| UI | React 18 + Vite |
| Estilos | Tailwind CSS v3 |
| Iconos | @heroicons/react/24/outline |
| Base de datos | Firebase Firestore |
| Autenticación | Firebase Auth (Google + email/password) |
| Hosting | Firebase Hosting (`soraya-porfolio`) |
| Animaciones | CSS keyframes + IntersectionObserver (DrawStory) |

---

## Estructura de rutas

```
/                     → Portfolio público (todas las secciones)
/admin                → Panel CMS (requiere autenticación)
/admin/home           → Dashboard admin
/admin/profile        → Editar perfil/hero
/admin/experiences    → CRUD experiencias
/admin/projects       → CRUD proyectos
/admin/certifications → CRUD certificaciones
/admin/cover-letter   → Editar carta de presentación
/admin/storyboard     → CRUD viñetas storyboard
/admin/settings       → Configuración general
/login                → Acceso admin
```

---

## Lo que se ha implementado

### CMS — Panel de Administración

- **Arquitectura CMS completa**: Panel protegido en `/admin` con `PrivateRoute` + Firebase Auth. Solo accesible con UID autorizado.
- **7 secciones editables** desde el panel:
  - Perfil / Hero
  - Experiencias (CRUD completo con Firestore)
  - Proyectos (CRUD completo con Firestore)
  - **Certificaciones** — implementada de cero:
    - Colección `certifications` en Firestore
    - `contentService.js` con `listCertifications`, `addCertification`, `updateCertification`, `deleteCertification`
    - Formulario con campos: título, organización, fecha, URL verificación, imagen, skills, descripción
    - Badge automático "Reciente" para las 2 últimas certificaciones añadidas
  - Carta de presentación
  - Storyboard (CRUD viñetas)
  - Configuración general
- **`src/config/adminSections.js`**: Fuente única de verdad para la navegación admin — clases Tailwind definidas de forma estática para evitar purge en producción.
- **Firestore Rules**: Colección `certifications` con `read: public, write: isAdmin()`. Desplegadas correctamente.
- **`useAdmin.js` / `useAuth.js`**: Hooks de autenticación y verificación de rol admin.
- **AdminLayout + AdminNav**: Layout con navegación lateral responsive.

---

### Portfolio Público

#### Corrección global — `App.css`
- **Problema**: Vite genera boilerplate en `App.css` con `#root { max-width: 1280px; padding: 2rem; text-align: center }` que restringe todo el ancho del portfolio y centra el texto globalmente.
- **Solución**: Reemplazado completamente por `#root { width: 100%; }` únicamente.

#### Sección Hero
- Altura compactada: `min-h-[55vh] py-10` (antes ocupaba pantalla completa)
- Fondo pastel: `backgroundColor: '#FCE7F3'`

#### Sección About
- Sin `min-height` fijo — altura basada en contenido: `py-14 bg-white`

#### Sección CoverLetter
- Sin `min-height` fijo — altura basada en contenido: `py-14 bg-pink-50`

#### Sección Projects
- Tema visual kawaii/pastel unificado:
  - Fondo: `bg-violet-50`
  - Cards: `rounded-2xl border-violet-100 hover:-translate-y-1`
  - Tech chips: `bg-pink-100 text-pink-700 rounded-full`
  - Links: rosa (`text-pink-500`) y violeta (`text-violet-500`)

#### Sección Certifications (nueva — completa)
- Sección pública implementada de cero, consume datos de Firestore en tiempo real
- Cards con diseño kawaii: `border-pink-200`, sombra rosa en hover
- Badge "Reciente" automático para las 2 últimas (lógica `getRecentIds`)
- Zona imagen con gradiente `from-pink-50 to-purple-50`
- Skills como chips `bg-purple-50 text-purple-400`
- **`CertificationModal.jsx`**: Modal detalle con animación `certModalIn`, imagen `object-contain`, botón verificar con gradiente rosa, cierre por Escape/overlay/X, bloqueo scroll body

#### Sección Storyboard (refactorizada)
- **Antes**: 9 bloques estáticos con imágenes `h-96` → scroll enorme en la página
- **Ahora**: Array de datos `vinetas[]` + grid compacto + modal de detalle
  - Grid: `grid-cols-2 sm:grid-cols-3 gap-4` — 3 columnas desktop, 2 móvil
  - Cards compactas con imagen `h-44` móvil / `h-52` desktop
  - Imagen con `object-contain` + fondo `bg-white/70 shadow-inner` → se ve completa sin recortes agresivos
  - Hover: `scale-105` en imagen + `hover:-translate-y-1 hover:shadow-xl` en card
  - **`StoryboardModal.jsx`**: Modal con historia completa, imagen `object-contain`, cierre por Escape/overlay/X, animación `certModalIn` reutilizada
  - Todos los textos originales preservados — visibles en el modal al hacer clic

#### Sección ProfessionalStory / DrawStory (Whiteboard Animation)
- Espaciado entre escenas compactado para reducir scroll:
  - Wrapper de escena: `min-h-[60vh] py-3 px-4` (antes `min-h-screen`)
  - Grid interno: `gap-6 lg:gap-10 lg:items-start`
  - Columna de texto: `space-y-4`
- **No modificados** (críticos para el funcionamiento):
  - `IntersectionObserver` con `rootMargin: '-40% 0px -40% 0px'`
  - Sentinel `absolute top-1/2 left-0 w-full h-1`
  - Paginador `fixed bottom-8 left-1/2` con auto-hide

#### `src/index.css`
- `@keyframes certModalIn` definida una sola vez al final del archivo
- Reutilizada por `CertificationModal.jsx` y `StoryboardModal.jsx`

---

## Pendiente — Portfolio Público

### Fase 2 · Navegación entre secciones
- [ ] Añadir `id` a cada sección: `#about`, `#cover-letter`, `#storyboard`, `#professional-story`, `#projects`, `#certifications`
  - La sección DrawStory necesita el `id` en el wrapper externo **sin tocar** la lógica interna del IntersectionObserver
- [ ] Mejorar `Header.jsx` con anchor links a cada sección
- [ ] Menú hamburguesa para móvil
- [ ] Scroll suave (`scroll-behavior: smooth` o `scrollIntoView`)
- [ ] Indicador de sección activa en la navegación (highlight del link actual)

### Fase 3 · Mejoras visuales
- [ ] Continuidad visual entre imagen y zona de texto en cards del Storyboard
- [ ] Animaciones de entrada al hacer scroll (fade-in sutil por sección)
- [ ] Modo oscuro opcional (las secciones usan `bg-*` de Tailwind, compatible con dark mode)

### Fase 4 · SEO y rendimiento
- [ ] Meta tags (`og:title`, `og:description`, `og:image`) en `index.html`
- [ ] `<title>` dinámico por sección
- [ ] Lazy loading de imágenes del Storyboard y Certificaciones
- [ ] Comprimir imágenes en `public/images/storyboard/`

---

## Notas técnicas

- **Tailwind y clases dinámicas**: No usar interpolación de strings para clases Tailwind. El compilador de producción purga las clases no encontradas como literals. Definir siempre las clases completas de forma estática (ver `adminSections.js` como ejemplo correcto).
- **DrawStory — no tocar**: El `IntersectionObserver` usa un sentinel `absolute top-1/2` para activar el paginador. Modificar el padding/margin de las escenas puede romper el trigger.
- **`firestore.rules`**: Cada nueva colección debe añadirse explícitamente. Tras modificar: `npx firebase deploy --only firestore:rules`.
- **Despliegue completo**: `npm run build` → `firebase deploy`.

---

## Sandbox — Evolución de la Demo CMS a entorno interactivo

Evolución de la Demo CMS (ya aislada con `mockService`) hacia un Sandbox completo: el Usuario Demo podrá editar datos ficticios en el CMS Demo y visualizar el resultado en un Portfolio Demo en vivo, sin afectar nunca a Firestore ni al Portfolio Real. Desarrollo por fases pequeñas, cada una validada antes de continuar con la siguiente.

### Fase 1 · Infraestructura mínima del Sandbox

**Objetivo**: crear la ruta `/sandbox/portfolio` y comprobar que puede consumir `mockService` de forma aislada, antes de adaptar ningún componente real del Portfolio.

**Decisiones**:
- Nuevo namespace de rutas `/sandbox/*`, independiente de `/demo/*` (que se mantiene intacto, sin modificar).
- Reutilización del `ServiceProvider`/`ServiceContext` ya existente (el mismo que usan `AdminLayout` y `DemoLayout`) — no se crea un provider nuevo.
- Se crea un componente de verificación dedicado (`SandboxPortfolio`) en lugar de reutilizar `About.jsx`, para aislar por completo la validación de infraestructura de cualquier cambio sobre componentes compartidos con el Portfolio Real.

**Archivos creados/modificados**:
- Creado: `src/pages/sandbox/SandboxPortfolio.jsx` — obtiene los datos exclusivamente vía `useService()`, sin ningún import de `contentService`.
- Modificado: `src/App.jsx` — nueva ruta `/sandbox/portfolio`, envuelta en `<ServiceProvider service={mockService} isDemo={true}>`.

**Validaciones realizadas**:
- Build de producción limpio (`npm run build`), sin errores ni warnings nuevos.
- `/` (Portfolio Real) sigue mostrando los datos reales de Firestore, sin cambios.
- `/admin` sin sesión redirige igual que antes de la fase.
- `/demo` (Demo CMS) funciona exactamente igual que antes de la fase.
- `/sandbox/portfolio` muestra correctamente `isDemo: true` y el perfil ficticio de `mockService` ("Alex Demo").
- Confirmado mediante búsqueda en el código que `SandboxPortfolio.jsx` no importa `contentService` en ningún punto.

**Resultado**: infraestructura base del Sandbox operativa y completamente aislada. Portfolio Real, CMS Real y Demo CMS sin regresiones.

### Fase 2 · Primer componente real compartido (`About.jsx`)

**Objetivo**: adaptar `About.jsx` para que obtenga `getProfile()` exclusivamente mediante `useService()`, eliminando su import directo de `contentService`, y reutilizar ese mismo componente en `/sandbox/portfolio` en sustitución de la pantalla de verificación `SandboxPortfolio` de la Fase 1.

**Decisiones**:
- `About.jsx` pasa a ser el primer componente de presentación compartido entre el Portfolio Real y el Sandbox, sin duplicar su lógica ni su JSX.
- `SandboxPortfolio.jsx` deja de usarse como vista de la ruta `/sandbox/portfolio`, pero se conserva en el repositorio sin eliminar, disponible para futuras pruebas internas de infraestructura si hiciera falta.
- No se ha modificado `ServiceContext.jsx`, `contentService.js` ni `mockService.js`: el cambio se limita exclusivamente al componente y al punto de montaje de la ruta.

**Archivos modificados**:
- `src/sections/About.jsx` — sustituido el import directo de `getProfile` desde `contentService` por el consumo vía `useService()`. Sin cambios en estado, efectos ni JSX.
- `src/App.jsx` — la ruta `/sandbox/portfolio` renderiza ahora `<About />` dentro del `ServiceProvider` con `mockService`; eliminado el import ya no usado de `SandboxPortfolio`.

**Validaciones realizadas**:
- Build de producción limpio, sin errores ni warnings nuevos.
- `/` (Portfolio Real): la sección "Sobre Mí" sigue mostrando los datos reales de Firestore, sin ningún cambio visual.
- `/sandbox/portfolio`: muestra ahora `About.jsx` alimentado por `mockService` (perfil ficticio "Alex Demo").
- `/demo` (Demo CMS) y `/admin` (sin sesión) funcionan exactamente igual que antes de la fase.
- Confirmado mediante búsqueda en el código que `About.jsx` ya no contiene ningún import de `contentService`.

**Resultado**: primer componente real del Portfolio compartido con éxito entre Portfolio Real y Sandbox, cambiando únicamente su fuente de datos según el `ServiceProvider` que lo envuelve. Portfolio Real, CMS Real y Demo CMS sin regresiones.

### Fase 4 · Segundo componente real compartido (`Certifications.jsx`)

**Objetivo**: adaptar `Certifications.jsx` para que obtenga `listCertifications()` exclusivamente mediante `useService()`, eliminando su import directo de `contentService`, y añadirlo a `/sandbox/portfolio` junto a `About.jsx` para que el resultado de la fase sea visible.

**Decisiones**:
- `Certifications.jsx` pasa a ser el segundo componente de presentación compartido entre el Portfolio Real y el Sandbox, repitiendo exactamente el mismo patrón ya validado en la Fase 2 con `About.jsx`.
- `CertificationModal.jsx` no requiere ningún cambio: ya recibe `cert`/`onClose` vía props, sin dependencia propia de ningún servicio.
- No se ha modificado `ServiceContext.jsx`, `contentService.js` ni `mockService.js`.

**Archivos modificados**:
- `src/sections/Certifications.jsx` — sustituido el import directo de `listCertifications` desde `contentService` por el consumo vía `useService()`. Sin cambios en estado, efectos ni JSX.
- `src/App.jsx` — añadido `<Certifications />` junto a `<About />` dentro de la ruta `/sandbox/portfolio`.

**Validaciones realizadas**:
- Build de producción limpio, sin errores ni warnings nuevos.
- `/` (Portfolio Real): la sección "Certificaciones" sigue mostrando los datos reales de Firestore, sin ningún cambio visual.
- `/sandbox/portfolio`: muestra ahora `About` + `Certifications`, con las 3 certificaciones ficticias de `mockService` (React - The Complete Guide, JavaScript Algorithms and Data Structures, Responsive Web Design).
- `/demo` (Demo CMS) y `/admin` (sin sesión) funcionan exactamente igual que antes de la fase.
- Confirmado mediante búsqueda en el código que `Certifications.jsx` ya no contiene ningún import de `contentService`.

**Resultado**: segundo componente real del Portfolio compartido con éxito entre Portfolio Real y Sandbox. Portfolio Real, CMS Real y Demo CMS sin regresiones.

### Fase 5 · Tercer componente real compartido (Projects.jsx)

#### Objetivo

Continuar la adaptación progresiva del Portfolio al modelo basado en `ServiceProvider`, incorporando la sección de Proyectos al Sandbox sin modificar el comportamiento del Portfolio Real.

#### Decisiones tomadas

- `Projects.jsx` deja de depender directamente de `contentService`.
- El componente obtiene `listProjects()` exclusivamente mediante `useService()`.
- Se reutiliza el mismo componente tanto en el Portfolio Real como en el Sandbox.
- La ruta `/sandbox/portfolio` incorpora la sección de proyectos utilizando `mockService`.

#### Archivos modificados

- `src/sections/Projects.jsx`
- `src/App.jsx`

#### Validaciones realizadas

- Build de producción sin errores.
- Portfolio Real mostrando los proyectos reales desde Firestore.
- Demo CMS funcionando sin cambios.
- CMS Real funcionando sin cambios.
- Sandbox mostrando correctamente:
  - About
  - Certifications
  - Projects

#### Resultado obtenido

El Sandbox continúa evolucionando reutilizando componentes reales del Portfolio. La sección de Proyectos pasa a ser compartida entre el Portfolio Real y el Sandbox, cambiando únicamente la fuente de datos mediante `ServiceProvider`.

---

## Internacionalización (i18n) — Portfolio multilingüe ES/EN

Nueva línea de evolución, independiente del Sandbox (que queda temporalmente pausado en la Fase 5). Objetivo final: que cualquier visitante pueda consultar el Portfolio público íntegramente en español o en inglés, tanto en los textos estáticos de la interfaz como en los contenidos dinámicos gestionados desde el CMS. Español como idioma predeterminado; arquitectura preparada para añadir más idiomas y para internacionalizar el CMS en una etapa posterior.

La numeración de las fases de i18n es independiente de la del Sandbox.

**Etapas**:
- **Etapa 1 — Portfolio público** (en curso).
- **Etapa 2 — CMS** (pendiente): gestión de contenidos en ambos idiomas desde el panel de administración. No se aborda hasta que la Etapa 1 esté implementada, validada y documentada.

**Decisiones de arquitectura aprobadas para toda la evolución**:
- Solución propia ligera, sin instalar dependencias ni incorporar `react-i18next`. La API `t('clave')` es compatible con i18next por si en el futuro se decide migrar.
- `LanguageContext` completamente independiente de `ServiceContext`: no conoce ni condiciona el origen de los datos (`contentService` / `mockService`).
- Español por defecto, inglés como segundo idioma, diccionarios independientes por idioma.
- Persistencia de la preferencia mediante `localStorage`, con validación y manejo de errores.
- Contenidos dinámicos: el español permanece en los campos actuales de cada documento (sin migraciones) y las traducciones se añaden de forma aditiva en `translations.<idioma>` (por ejemplo `translations.en.title`). Es el contrato futuro; **todavía no se ha aplicado a ningún documento de Firestore**.
- Se reutilizan los componentes existentes: no se duplican componentes, páginas ni lógica por idioma.
- Cambiar de idioma es un re-render, sin volver a consultar datos: cada documento ya contiene todos sus idiomas.

### Fase 1 · Infraestructura de internacionalización

**Objetivo**: crear la base técnica multilingüe (contexto de idioma, diccionarios y helper de contenidos traducibles) sin introducir cambios visuales y sin habilitar todavía el selector de idioma ni traducir ningún componente.

**Decisiones**:
- `LanguageProvider` se limita al Portfolio público (`/`) y a `/sandbox/portfolio`. El CMS real (`/admin`), el Demo CMS (`/demo`) y el Login (`/login`) quedan fuera del provider y siguen mostrándose en español durante esta primera etapa. Así tampoco modifican `<html lang>`. Decisión aprobada expresamente. Cuando se aborde la Etapa 2, bastará con ampliar el alcance del provider.
- Fuera de un `LanguageProvider`, `useLanguage()` devuelve el idioma predeterminado (`es`) y un `setLang` sin efecto, de modo que cualquier componente puede usar el hook sin romper las rutas que no tienen provider.
- `localize()` es una función pura, no destructiva, con lista explícita de campos permitidos (`fields`): una traducción nunca puede sobrescribir campos como `id`, `order` o `visible`.
- Se mantiene el patrón del proyecto de exportar el hook junto al provider (igual que `ServiceContext.jsx` con `useService`).

**Funcionamiento**:
- **`LanguageContext`** — exporta `LanguageProvider`, `useLanguage()` y las constantes `DEFAULT_LANGUAGE` (`'es'`), `SUPPORTED_LANGUAGES` (`['es', 'en']`) y `LANGUAGE_STORAGE_KEY` (`'portfolio.lang'`).
- **`useLanguage()`** — devuelve `{ lang, setLang, t, supportedLanguages }`.
  - `setLang(idioma)` ignora cualquier valor no soportado (incluidas claves del prototipo como `__proto__` o `constructor`).
  - `t('seccion.clave')` busca la clave en el idioma activo; si no existe (o está vacía) usa el español; si tampoco existe devuelve la propia clave.
- **`localize(item, lang, fields)`** — devuelve una copia superficial de `item` en la que cada campo de `fields` se sustituye por `item.translations[lang][campo]` si existe. Fallback por campo, no por documento: una traducción ausente, `null`, cadena vacía o solo con espacios, o array vacío, conserva el valor base en español. Los valores `0` y `false` son válidos. No muta el objeto original, y devuelve tal cual lo que no sea un objeto (`null`, `undefined`, cadenas, arrays). Sin lista `fields`, no sustituye nada.
- **Diccionarios `es.js` / `en.js`** — de momento solo contienen la sección `language` (`label` y nombres de idioma). Se ampliarán fase a fase manteniendo las mismas claves en ambos idiomas.
- **Persistencia** — el idioma inicial se lee de forma síncrona de `localStorage` (sin parpadeo en español) y se valida contra los idiomas soportados. Si el valor es desconocido o corrupto, o `localStorage` lanza una excepción (modo privado, acceso bloqueado, cuota llena), se usa `es` sin errores y el idioma sigue aplicándose durante la sesión. Un valor ajeno almacenado no se sobrescribe hasta que se llame a `setLang`.
- **`<html lang>`** — el provider lo mantiene sincronizado con el idioma activo y lo restaura al desmontarse (navegación SPA hacia rutas sin provider).

**Archivos creados**:
- `src/i18n/LanguageContext.jsx`
- `src/i18n/localize.js`
- `src/i18n/locales/es.js`
- `src/i18n/locales/en.js`

**Archivos modificados**:
- `src/App.jsx` — importado `LanguageProvider`; envuelve la ruta `/` y la ruta `/sandbox/portfolio` (por fuera del `ServiceProvider` existente, que no cambia). +9 / −6 líneas.

**No modificados**: `contentService.js`, `mockService.js`, `serviceFactory.js`, `ServiceContext.jsx`, ningún componente del Portfolio ni del CMS, Firestore (datos, estructura y reglas) ni `package.json` / `package-lock.json`. No se ha instalado ninguna dependencia.

**Validaciones realizadas**:
- **Build de producción** (`npm run build`) correcto: 757 módulos (antes 754). JS 870,87 → 871,91 kB (gzip 219,64 → 220,17 kB); CSS sin cambios (57,40 kB). Sin warnings nuevos: el aviso de chunks >500 kB y el de `browserslist` ya existían antes de la fase.
- **Pilares del proyecto** (servidor de desarrollo, navegador integrado): se capturó una huella (hash SHA-1 del `innerHTML` de `#root`) de `/`, `/sandbox/portfolio`, `/demo`, `/admin` y `/login` antes y después de los cambios. Los hashes son idénticos en las cinco rutas, y sin errores ni warnings en la consola del navegador.
  - `/` (Portfolio Real): sin cambios.
  - `/sandbox/portfolio` (Sandbox): sin cambios.
  - `/demo` (Demo CMS): sin cambios, y `<html lang>` permanece en `es`.
  - `/admin` **sin autenticación**: redirige a `/`, igual que antes de la fase.
  - `/login`: sin cambios, y `<html lang>` permanece en `es`.
  - Con `en` almacenado manualmente en `localStorage`: `/` y `/sandbox/portfolio` pasan a `<html lang="en">` con el DOM idéntico (todavía ningún componente consume el idioma); `/demo` y `/login` siguen en `es`; la navegación SPA de `/` a `/login` restaura `<html lang>` a `es`. (`/admin` sin sesión muestra `en` únicamente porque redirige a `/`.)
- **Contexto de idioma y persistencia** (arnés temporal fuera de `src/`, ya eliminado): idioma inicial `es`; `setLang('en')` actualiza `t()`, `<html lang>` y `localStorage`; el idioma se recupera tras recargar; fuera del provider `useLanguage()` devuelve `es` y `setLang` no tiene efecto; claves de `t()` inexistentes devuelven la propia clave; con el provider bajo `StrictMode` no hay efectos duplicados incorrectos.
- **Valores no soportados o corruptos**: con `fr`, cadena vacía, `{"bad`, `EN`, `constructor`, `__proto__` y `toString` almacenados se usa `es`; `setLang` ignora `fr`, `undefined`, `__proto__` y `constructor`.
- **`localStorage` no disponible**: sin errores de página y con el idioma funcionando durante la sesión en tres escenarios: getter de `localStorage` que lanza, `getItem`/`setItem` que lanzan y `setItem` con cuota excedida.
- **`localize()`** (Node, unas 30 aserciones): traducción aplicada; fallback por campo para valores vacíos, solo espacios, `null` y arrays vacíos; campos fuera de `fields` protegidos; objeto original intacto (incluidos objetos congelados) y resultado como copia; idioma sin traducciones o desconocido (incluido `toString` y `__proto__`) conserva la base; `translations` ausente, `null` o de tipo inválido; entradas no objeto devueltas tal cual; `0` y `false` válidos.

**Problemas preexistentes de configuración de ESLint (no corregidos)**:
- `npm run lint` falla antes de analizar ningún archivo, tanto antes como después de esta fase: el script usa `--ext`, opción no válida con la configuración flat (`eslint.config.js`), y dicha configuración importa `eslint/config` (propio de ESLint 9) mientras que en `node_modules` hay ESLint 8.57.1 (`package.json` declara `^8.45.0`). Por tanto, el lint oficial del proyecto no se ha podido ejecutar.
- Queda pendiente decidir en otra evolución si se actualiza ESLint o se adapta la configuración.

**Lint alternativo**:
- Se ejecutó ESLint 8.57.1 con `ESLINT_USE_FLAT_CONFIG=false` y las reglas equivalentes (`no-unused-vars`, `no-undef`, `react-hooks/rules-of-hooks`, `react-hooks/exhaustive-deps` y `react-refresh/only-export-components` con `allowConstantExport`) sobre `LanguageContext.jsx`, `localize.js`, `es.js`, `en.js` y `App.jsx`. Resultado: 0 errores y 1 warning nuevo de `react-refresh/only-export-components` en `useLanguage`, por exportar el hook junto al componente `LanguageProvider`.
- Ese mismo warning ya lo produce `ServiceContext.jsx` con `useService` en la misma comprobación, por lo que se mantiene el patrón existente del proyecto en lugar de crear un archivo adicional. No se trata del lint oficial del proyecto.

**Validaciones pendientes** (no realizadas en esta fase):
- `/admin` **con sesión autenticada**: requiere Google Sign-In con una cuenta autorizada. `AdminLayout` no se ha tocado y queda fuera del provider, pero no se ha abierto con sesión.
- Otros navegadores: las pruebas se hicieron únicamente en el navegador integrado (Chromium).
- Build servido: las comprobaciones funcionales se hicieron con el servidor de desarrollo; el build de producción se compiló pero no se ha servido ni probado en ejecución.
- Selector de idioma, textos estáticos, contenidos dinámicos, CV en inglés y metadatos: fuera del alcance de esta fase.

**Resultado**: infraestructura i18n operativa y aislada, sin cambios visibles. El Portfolio Real, el CMS Real, el Demo CMS y el Sandbox no presentan regresiones en lo comprobado, y el CMS, la Demo y el Login siguen en español. Los servicios, Firestore y las dependencias no se han modificado. Queda lista la base para la Fase 2 (pendiente de definir y aprobar).

### Fase 2 · Selector de idioma, detección automática y Header internacionalizado

**Objetivo**: integrar en el Header del Portfolio público un selector de idioma accesible, internacionalizar exclusivamente los textos del Header y preparar la detección automática del idioma del navegador (desactivada por defecto), manteniendo el CMS, la Demo y el Login en español.

**Decisiones**:
- **Prioridad del idioma**: (1) preferencia manual válida en `localStorage`; (2) primer idioma compatible de `navigator.languages` (con `navigator.language` como alternativa), reconociendo variantes regionales (`es-ES`, `es_MX`, `en-GB`…); (3) español. Sin geolocalización, servicios externos ni traducción automática.
- **`source`**: `LanguageContext` expone el origen del idioma activo (`manual`, `detected` o `default`). Solo la elección manual (`setLang`) se persiste; el idioma detectado no se guarda y se reevalúa en cada visita. Un valor guardado inválido o corrupto se ignora sin sobrescribirlo.
- **Detección desactivada por defecto** hasta completar la traducción de los contenidos: se activa con `VITE_I18N_AUTODETECT=true` (constante `AUTO_DETECT_ENABLED`) o con la prop `autoDetect` de `LanguageProvider`. No debe definirse en `.env.local`, porque Vite carga ese archivo también en `npm run build`. No se ha modificado ningún archivo `.env`.
- **Selector** (`LanguageSelector.jsx`): `Listbox` de Headless UI (dependencia ya instalada, sin uso previo) con `GlobeAltIcon`, código del idioma activo, desplegable Español / English, `CheckIcon` en la opción seleccionada y atributo `lang` en cada opción. Ubicado en el grupo derecho del Header, fuera del menú hamburguesa, visible en escritorio y móvil. Se añade un manejador para que Enter abra el desplegable (Headless UI solo lo abre con Espacio y flechas).
- **Ampliación de alcance aprobada (solo `Header.jsx`)** para corregir desbordamientos responsive que ya existían (el Header desbordaba a 320 px y entre 1024 y ~1200 px, y el selector no cabía): la navegación completa pasa del breakpoint `lg` a `xl` (hamburguesa por debajo de 1280 px), menos padding en la píldora (`px-5` → `px-3`), `gap-2` en móvil, logo `text-xl` por debajo de `sm`, Login solo con icono por debajo de `sm` (texto `sr-only`) y estrella del logo oculta por debajo de 360 px. No se ha usado `overflow-x-hidden`.
- **Menú de usuario autenticado** (`UserMenu.jsx`): al comprobarse que con sesión de administrador el Header seguía desbordando en escritorio, se agrupan nombre, Admin Panel y cierre de sesión en un `Menu` de Headless UI (`MenuSection` + `MenuHeading`) con `UserCircleIcon` y `Cog6ToothIcon`. El nombre y el email se muestran completos con salto de línea (sin depender de `title`, para que sean legibles en táctil). Se conserva el degradado morado-rosa de Admin Panel. Se elimina Admin Panel / Salir del menú hamburguesa para no duplicar controles. Componente de presentación: `handleLogout` (confirmación traducida, `signOut`, navegación a `/`), `useAdmin` y la lógica de autenticación permanecen en `Header.jsx` sin cambios.
- **Alcance del provider** sin cambios respecto a la Fase 1: `/` y `/sandbox/portfolio`. CMS, Demo y Login siguen en español.
- Solo se traducen los textos del Header; el resto de secciones no se ha modificado.

**Archivos creados**:
- `src/components/LanguageSelector.jsx`
- `src/components/UserMenu.jsx`

**Archivos modificados**:
- `src/components/Header.jsx` — textos con `t()` (`NAV_LINKS` usa `labelKey`), selector, menú de usuario y ajustes responsive.
- `src/i18n/LanguageContext.jsx` — detección automática, `source`, prop `autoDetect` y `AUTO_DETECT_ENABLED`.
- `src/i18n/locales/es.js` y `src/i18n/locales/en.js` — claves `header.*`.

**No modificados**: `App.jsx`, `contentService.js`, `mockService.js`, `ServiceContext.jsx`, lógica de autenticación, Firestore, `package.json` / `package-lock.json`, archivos `.env*` y el resto de secciones. No se ha instalado ninguna dependencia.

**Validaciones realizadas (automatizadas, servidor de desarrollo y navegador integrado)**:
- **Detección y prioridad**: 33 casos con `navigator.languages` emulado y el flag desactivado/activado y la prop `autoDetect`: variantes regionales, listas con idiomas no soportados (`['fr-FR','en-US']` → `en`; `['fr']` → `es`), valores hostiles (`__proto__`, `constructor`, `toString`, valores no cadena, `navigator` que lanza), alternativa a `navigator.language`, la elección manual gana a la detección en ambos sentidos, valores guardados inválidos ignorados sin sobrescribir, el idioma detectado no se persiste y `localStorage` bloqueado no produce errores. Con el flag desactivado y navegador en `en-GB` el Portfolio permanece en español.
- **Selector**: Enter, Espacio y flecha abajo abren; flechas mueven la opción; Enter selecciona; Escape, Tab y clic fuera cierran; Escape devuelve el foco al botón; nombre accesible «Idioma: Español» / «Language: English»; la elección persiste tras recargar.
- **Textos del Header** (marca, 6 enlaces, `aria-label`, Login, Admin Panel, Salir, `confirm()`) traducidos en ES y EN.
- **Responsive sin sesión**: barrido de 320 a 1600 px (más 1279/1280/1281 y 1920) en ES y EN, con barra de scroll clásica y sin ella, sin solapes ni desbordes del Header.
- **Menú de usuario con sesión simulada** (se interceptó únicamente el módulo `useAdmin` en el navegador, sin modificar ningún archivo; **no valida la autenticación real**): estados admin, nombre y email largos, sin nombre, 80 caracteres sin espacios, usuario no admin y anónimo, en ES y EN. 1584 mediciones con el menú cerrado y 1320 con el panel abierto, sin fallos: sin desbordes ni solapes, panel siempre dentro del viewport, sin recortes por contenedores y sin texto desbordado; incluido 1920 px. Los dos desplegables (idioma y usuario) nunca están abiertos a la vez (el primer clic sobre el otro botón solo cierra el abierto). Teclado (Enter, Espacio, flechas, Inicio, Fin, Escape, Tab) y roles ARIA correctos. Admin Panel navega a `/admin`; Salir muestra el `confirm()` traducido, cancelar no navega y aceptar ejecuta `signOut` y navega a `/`. El hamburguesa autenticado solo muestra los 6 enlaces.
- **Regresión**: `main` y `footer` de `/`, y el DOM de `/sandbox/portfolio`, `/demo` y `/login`, idénticos a la línea base anterior a la fase; sin errores ni warnings de consola. `<html lang>` sigue al idioma solo en `/` y `/sandbox/portfolio`; `/demo` y `/login` permanecen en `es` aunque haya `en` guardado.
- **Build de producción** correcto, sin warnings nuevos:

| | JS | gzip | CSS | gzip | Módulos |
|---|---|---|---|---|---|
| Línea base de la fase | 871,91 kB | 220,17 kB | 57,40 kB | 9,85 kB | 757 |
| Con selector de idioma | 973,97 kB | 254,95 kB | 58,45 kB | 10,09 kB | 970 |
| Final (con menú de usuario) | 988,88 kB | 257,69 kB | 59,02 kB | 10,15 kB | 971 |

  Incremento total de la fase: +116,97 kB de JS (+37,52 kB gzip) y +1,62 kB de CSS.
- **Lint alternativo** (ESLint 8 con las reglas equivalentes; no es el lint oficial): sin problemas en `UserMenu.jsx`, `LanguageSelector.jsx`, `localize.js` ni los diccionarios; `Header.jsx` mantiene 2 errores `no-unused-vars` sobre `Icon` que ya existían en la versión original; `LanguageContext.jsx` mantiene el warning de `react-refresh` ya registrado en la Fase 1. Sin problemas nuevos. La configuración de ESLint del proyecto sigue sin poder ejecutarse (ver Fase 1).

**Validaciones manuales realizadas por la propietaria del proyecto** (navegador, con autenticación real de Firebase): Header en escritorio, selector ES/EN, traducción de la navegación, autenticación real, menú de usuario autenticado, acceso al panel de administración, cierre de sesión con confirmación, menú hamburguesa responsive y comprobaciones a 375 px y 320 px. Resultado satisfactorio en el Header público; cambios aceptados.

**Consideraciones técnicas y pendientes derivados de la fase**:
- **Desbordamiento del Header del panel de administración a 320 px** (`AdminLayout` / `AdminNav`): detectado en la prueba manual, ajeno al Header público. Pendiente para una fase posterior.
- **Coste de bundle de Headless UI**: +116,97 kB de JS sin comprimir (+37,52 kB gzip) respecto a la línea base de la fase, aceptado provisionalmente. Pendiente de una futura fase de optimización del rendimiento (por ejemplo, división de código). No se ha sustituido Headless UI ni se ha optimizado el bundle.
- **Traducción parcial**: con el inglés activo, `<html lang="en">` convive con secciones aún en español hasta completar las fases de contenido (los lectores de pantalla pronunciarán ese texto con voz inglesa). Es la razón de mantener la detección automática desactivada.
- **`min-width: 320px` global en `src/index.css`**: provoca 5–15 px de scroll horizontal entre 320 y 334 px con barra de scroll clásica. Preexistente y ajeno al Header; no corregido.
- **`VITE_DEMO_MODE=true` en `.env.local`**: Vite carga ese archivo también en el build de producción, por lo que un build local dejaría `/demo` accesible (solo con datos ficticios). Pendiente de revisión antes de un futuro despliegue.
- **Pruebas no realizadas**: otros navegadores, el build servido en producción y revisión visual por captura de pantalla (no disponible en el entorno de pruebas automatizadas).

**Resultado**: Header público internacionalizado ES/EN con selector accesible, menú de usuario autenticado compacto y Header sin desbordamientos en las resoluciones previstas. Detección automática implementada y desactivada por defecto. CMS, Demo, Login y Sandbox sin regresiones en lo comprobado. Servicios, Firestore y dependencias sin modificar.

### Fase 3 - Internacionalización de los textos estáticos del Portfolio público

**Fecha:** 27/11/2026.

**Objetivo:** internacionalizar los textos estáticos de la interfaz pública del Portfolio en español e inglés (ES/EN), reutilizando la infraestructura i18n existente y conservando la estética kawaii, la estructura visual y los textos originales en español.

**Implementación:**

- Ampliación de los diccionarios `es.js` y `en.js` con 18 claves nuevas por idioma.
- Internacionalización de los componentes:
  - `Hero.jsx`.
  - `About.jsx`.
  - `CoverLetter.jsx`.
  - `Storyboard.jsx`.
  - `Projects.jsx`.
  - `Certifications.jsx`.
  - `Footer.jsx`.
- Creación del componente reutilizable `src/i18n/AccentText.jsx`, aprobado por la propietaria del proyecto, para conservar las palabras destacadas mediante la clase `portfolio-accent`.
- Uso de asteriscos en los diccionarios para identificar los fragmentos destacados, permitiendo adaptar el orden gramatical a cada idioma.
- Interpolación del contador de elementos adicionales mediante el placeholder `{count}`.
- Conservación de los nombres propios sin traducción.
- Sin nuevas dependencias ni modificaciones en `LanguageContext`, servicios, Firestore, autenticación o variables de entorno.
- Detección automática del idioma mantenida desactivada.

**Validaciones automatizadas:**

- Comparación del DOM en español frente a la línea base: textos y estructura conservados.
- Paridad de diccionarios: 40 claves en ES y 40 en EN.
- Sin valores vacíos, placeholders incompatibles ni claves sin resolver.
- Cambio dinámico ES/EN sin recarga de página.
- Conservación de los estilos de las palabras destacadas.
- Validación de los títulos durante los estados de carga de Firestore.
- Comprobaciones responsive a 320, 375, 768, 1024, 1440 y 1920 px.
- Sin nuevos desbordamientos horizontales respecto a la línea base.
- Validación de las rutas `/`, `/sandbox/portfolio`, `/demo` y `/login`.
- Conservación del aislamiento entre los datos reales y los datos ficticios del Sandbox.
- Comprobación del atributo `lang` del documento según la ruta y el idioma seleccionado.
- Comprobación del cambio de idioma con una sesión de usuario simulada.
- Build correcto, sin nuevos warnings.

**Impacto en el bundle:**

| Estado | JS | JS gzip | CSS | Módulos |
| --- | --- | --- | --- | --- |
| Antes de la fase | 988,88 kB | 257,69 kB | 59,02 kB | 971 |
| Después de la fase | 990,72 kB | 258,33 kB | 59,02 kB | 972 |

Incremento total: +1,84 kB de JS (+0,64 kB gzip), sin incremento de CSS.

**Lint alternativo:** ESLint 8 con reglas equivalentes, no correspondiente al lint oficial del proyecto. Cero errores en los archivos comprobados y tres warnings preexistentes de `exhaustive-deps` en About, Projects y Certifications. El lint oficial continúa pendiente de revisión.

**Validaciones manuales realizadas por la propietaria del proyecto:**

- Comprobación visual del Portfolio en español e inglés.
- Validación del selector de idioma y de la traducción de los textos estáticos.
- Conservación de la estética, colores y estructura visual.
- Comprobaciones responsive y del menú hamburguesa.
- Autenticación real mediante Firebase y Google.
- Comprobación del acceso al panel de administración.
- Cambio de idioma con sesión autenticada.
- Comprobación del cierre de sesión.
- Validación del rechazo de acceso mediante una cuenta de Google no autorizada.
- Comprobación de la protección de la ruta `/admin`.

Resultado satisfactorio dentro del alcance de la fase, con las incidencias pendientes descritas a continuación.

**Incidencias detectadas durante las pruebas manuales:**

- **INC-02 - Scroll del menú hamburguesa:** en un viewport de 375 × 320 px, el menú abierto supera la altura disponible. Al realizar scroll se desplaza la página de fondo y el menú no dispone de desplazamiento vertical independiente. Las últimas opciones no son visibles inicialmente. Pendiente de revisar `Header.jsx`, la altura máxima del menú, el scroll independiente y el posible bloqueo del desplazamiento de fondo.

- **INC-03 - Redirección tras acceso denegado:** una cuenta de Google no autorizada recibe correctamente el mensaje de acceso denegado, pero permanece en `/login` en lugar de ser redirigida automáticamente al Portfolio público, tal como indica el mensaje informativo de la interfaz. El acceso directo a `/admin` queda bloqueado y redirige al Portfolio público.

Ambas incidencias quedan pendientes de revisión en una fase posterior. No se clasifican como regresiones de la Fase 3 hasta comprobar si existían previamente.

**Limitaciones y consideraciones técnicas:**

- Los contenidos dinámicos procedentes de Firestore y sus fallbacks permanecen en español.
- Los modales y DrawStory permanecen en español.
- Las fechas todavía no están internacionalizadas.
- El botón de descarga del CV en inglés continúa apuntando al documento en español hasta disponer de su versión traducida.
- Se mantiene el desbordamiento horizontal preexistente asociado al `min-width: 320px` global de `index.css`.
- `CoverLetter.jsx` presenta finales de línea LF frente a CRLF en otros archivos, sin impacto funcional observado.
- Pendiente de revisar `VITE_DEMO_MODE` antes de un futuro despliegue.
- No se han realizado pruebas en otros navegadores, dispositivos móviles reales ni sobre el build servido.

**Resultado:** Fase 3 implementada, validada y aprobada por la propietaria del proyecto. Textos estáticos del Portfolio público internacionalizados en ES/EN, conservando el diseño original y sin modificaciones en los servicios, Firestore o autenticación.

La detección automática permanece desactivada hasta completar la internacionalización de los contenidos.

Fase 4 iniciada de forma progresiva, comenzando por la internacionalización de la sección de Proyectos y su modal, exclusivamente en el Portfolio Real.

### Fase 4.1 · Internacionalización de Proyectos y su modal

**Fecha:** 29/11/2026

#### Objetivo

Incorporar la internacionalización de los contenidos dinámicos de la sección de Proyectos y de los textos estáticos de su modal, exclusivamente en el Portfolio Real.

#### Decisiones tomadas

- Reutilizar la función `localize()` de la infraestructura i18n existente.
- Activar la internacionalización de proyectos mediante la propiedad `localizeProjects` exclusivamente en `PublicLayout`.
- Mantener el contenido original en español cuando no exista una traducción válida.
- Incorporar el atributo `lang` en los contenidos que utilizan el idioma de respaldo.
- Gestionar el proyecto seleccionado mediante su identificador.
- Mantener en pausa la evolución del Sandbox y la Demo CMS.
- No modificar Firestore ni la estructura de sus documentos durante esta intervención.

#### Archivos modificados

- `src/App.jsx`
- `src/sections/Projects.jsx`
- `src/components/ProjectModal.jsx`
- `src/i18n/locales/es.js`
- `src/i18n/locales/en.js`

#### Cambios realizados

- Preparación de los siguientes campos para su traducción:
  - `title`
  - `description`
  - `longDescription`
  - `challenge`
  - `learned`
- Incorporación de 8 nuevas claves de traducción por idioma para el modal de proyectos.
- Internacionalización de encabezados, botones y etiqueta accesible de cierre del modal.
- Conservación de los contenidos originales cuando no existen traducciones.

#### Rectificación del alcance de la fase

La implementación inicial realizada por Codex incorporaba un piloto de internacionalización dentro del Sandbox, fuera del alcance acordado.

Se revisaron los cambios mediante Git y se guardó una copia completa utilizando:

`git stash push -u -m "backup: piloto i18n fase 4.1 de Codex en Sandbox"`

Posteriormente, se recuperaron exclusivamente los cambios necesarios y se activó la internacionalización de proyectos en el Portfolio Real.

El respaldo permanece disponible en `stash@{0}`.

#### Validaciones realizadas

- Build de producción completado correctamente.
- 973 módulos transformados.
- Tiempo de compilación: 10,28 segundos.
- JavaScript: 992,63 kB (259,21 kB gzip).
- CSS: 59,02 kB (10,15 kB gzip).
- Portfolio Real en español funcionando correctamente.
- Proyectos reales visibles.
- Apertura y cierre del modal correctos.
- Encabezados y botones del modal traducidos al inglés.
- Contenido dinámico original en español conservado como fallback.
- Sandbox mostrando sus proyectos y certificaciones ficticios.
- Modal del Sandbox conservando sus etiquetas originales.
- Demo CMS operativa y mostrando sus datos ficticios.
- Revisión de Git confirmando únicamente los cinco archivos previstos.

#### Observaciones y pendientes

- Pendiente incorporar y validar traducciones reales de los contenidos dinámicos de proyectos.
- Pendiente internacionalizar el modal de certificaciones.
- Pendiente revisar la accesibilidad del modal de proyectos, especialmente `aria-hidden` y la gestión del foco.
- Pendiente revisar la ruta del CV de respaldo.
- El Sandbox puede heredar el idioma seleccionado en el Portfolio Real debido a la reutilización de componentes compartidos.
- Se mantienen los avisos de Browserslist y del tamaño del bundle de producción.
- No se realiza ningún despliegue a Firebase durante esta intervención.

#### Resultado

Implementación técnica de la Fase 4.1 operativa y validada parcialmente en el Portfolio Real.

La traducción efectiva de los contenidos dinámicos queda pendiente de incorporar y validar los datos traducidos.

La evolución del Sandbox y la Demo CMS permanece en pausa, respetando la hoja de ruta original.

### Fase 4.2 · Internacionalización de Certificaciones y su modal

**Fecha:** 30/11/2026

#### Objetivo

Preparar la internacionalización del contenido dinámico de las certificaciones, traducir los textos estáticos de su modal y mostrar el mes y el año de emisión según el idioma seleccionado, exclusivamente en el Portfolio Real.

#### Decisiones tomadas

- Seguir el patrón definitivo de la Fase 4.1 (`7c3d69a`). La propiedad `localizeCertifications` activa la funcionalidad únicamente en `PublicLayout` (`/`) y está desactivada por defecto en el componente compartido.
- Reutilizar `useLanguage()`, `t()` y `localize()` con el contrato `translations.<idioma>`. Conservar los registros cargados y derivar su presentación al renderizar, sin mutar los datos de origen.
- Resolver la certificación seleccionada por ID a partir de la misma lista que usan las tarjetas. El idioma no forma parte del efecto de carga y el modal recibe la vista del certificado que corresponde al idioma activo.
- Mantener en pausa el Sandbox y la Demo CMS. La invocación de `Certifications` en el Sandbox conserva el comportamiento anterior. `/demo/certifications` sigue utilizando el listado de administración y los datos ficticios de la demo.
- Mantener la detección automática desactivada y conservar los servicios, Firestore y la estructura de sus documentos.

#### Archivos modificados

- `src/App.jsx`
- `src/components/CertificationModal.jsx`
- `src/i18n/locales/en.js`
- `src/i18n/locales/es.js`
- `src/sections/Certifications.jsx`

#### Cambios realizados

- Preparación de `title`, `description`, `skills` y `achievements` para su traducción. Los dos primeros campos requieren cadenas con contenido. Las listas deben contener al menos un elemento y todos deben ser cadenas con contenido.
- Fallback individual al campo original en español si la traducción está ausente, vacía o es inválida. En las listas se conserva el campo base completo cuando la traducción es inválida. El nombre oficial se mantiene cuando falta una traducción explícita del título. Los fragmentos de respaldo llevan `lang="es"` en la vista inglesa. La fase prepara el consumo de traducciones y conserva los datos dinámicos existentes.
- Las tarjetas y el modal comparten el formateador de fechas. En el Portfolio Real se usa mes largo y año con `es-ES` o `en-GB`. Las fechas `YYYY-MM` se formatean en UTC para conservar el mes de emisión. El resto mantiene el parseo anterior y, cuando devuelve una fecha válida, se muestra con la configuración regional seleccionada. Las fechas ausentes o inválidas omiten la línea de emisión en el Portfolio Real. El Sandbox conserva el formato anterior en español.
- Incorporación de cinco claves por idioma en `sections.certifications.modal`: `close` (etiqueta accesible de cierre), `issued` (con el marcador `{date}`), `description`, `skills` y `achievements`. El enlace del modal reutiliza `sections.certifications.verify`.

#### Validaciones realizadas

**Validaciones técnicas**

- Build de producción correcto con `npm run build` tras reintentar por un bloqueo de acceso de esbuild al resolver la configuración. Vite transformó **973 módulos** en **18,61 s**.
- JavaScript: **994,21 kB (259,69 kB gzip)**. CSS: **59,02 kB (10,15 kB gzip)**. El build mostró avisos por la antigüedad de los datos de Browserslist y por el tamaño de los chunks.
- Paridad de diccionarios: **53 claves por idioma**, con los mismos marcadores y sin valores vacíos.
- Comprobaciones en Node de fechas `YYYY-MM` en `America/New_York` al inicio del año, formatos heredados como `YYYY-M` y `YYYY/MM`, valores inválidos o ausentes y conservación del formato del Sandbox.
- El lint oficial se detuvo antes de analizar los archivos por la incompatibilidad de `--ext` con la configuración plana de ESLint. El lint alternativo de los cinco archivos dio **0 errores y 1 aviso preexistente** de `react-hooks/exhaustive-deps` por `loadCertifications`.
- Revisión completa del diff y `git diff --check` correcto. Antes de actualizar este registro, el diff comprendía los cinco archivos previstos, con **95 inserciones y 30 eliminaciones**.

**Pruebas manuales realizadas**

- Visualización de las certificaciones del Portfolio Real en español e inglés. Se comprobó la traducción de títulos de sección, subtítulos, etiquetas, distintivo «Reciente» y botones, junto con la localización de los meses de emisión en las tarjetas.
- Apertura y visualización del modal en ambos idiomas y comprobación de sus etiquetas estáticas. Los registros sin traducción explícita conservaron su contenido original. Las imágenes y las habilidades se mantuvieron visibles.
- En Chrome DevTools, pestaña Network con el filtro Fetch/XHR, el cambio ES → EN y EN → ES se comprobó sin nuevas peticiones observables bajo ese filtro.
- Visualización del modal a **375 × 667 px**. Se comprobó el desplazamiento interno y el bloqueo del desplazamiento del `body` mediante `overflow: hidden` mientras el modal permanecía abierto.
- En `/sandbox/portfolio`, con EN seleccionado, las fechas y las etiquetas del modal de certificaciones permanecieron en español. Algunos textos estáticos compartidos reflejaron la selección de inglés.
- En `/demo/certifications`, comprobación visual del listado de datos ficticios y de sus etiquetas en español.

#### Incidencias y limitaciones

- **INC-04 - Acceso por teclado a las tarjetas de certificaciones:** las tarjetas son elementos `div` pulsables sin una interacción equivalente mediante teclado. Incidencia preexistente, pendiente de corrección.
- **INC-05 - Semántica y foco del modal de certificaciones:** el modal carece de semántica explícita de diálogo y de gestión explícita del foco. Incidencia preexistente, pendiente de corrección.
- Quedan por verificar el cambio de idioma con el modal abierto y el fallback con traducciones parciales de registros reales. También queda pendiente la confirmación individual de los mecanismos de cierre por Escape, botón y clic en el fondo.
- Los formatos almacenados en los registros reales de Firestore quedan pendientes de comprobación. La compatibilidad de los formatos heredados se comprobó en Node.
- Los mensajes de consola relacionados con listeners asíncronos quedan pendientes de identificar. Su origen y su relación con esta implementación siguen sin confirmar.

#### Resultado

Implementación técnica y pruebas manuales registradas para el Portfolio Real. El Sandbox y la Demo CMS permanecen en pausa. La propietaria del proyecto aprueba expresamente el cierre de la Fase 4.2 con las incidencias y comprobaciones pendientes recogidas en esta fase.

---

## Carta de Presentación Kawaii — Enlaces editables en la tarjeta de contacto

**Fecha:** 08/12/2026

### Objetivo

Separar el texto visible del destino de cada contacto en el CMS Real y mostrar los enlaces en el Portfolio Real. Actuación independiente de la internacionalización. La Fase 4.3 permanece en pausa.

### Cambios realizados

- **CMS Real (`/admin/cover-letter`)**. Editor por filas para añadir, editar, eliminar y reordenar contactos. Cada fila conserva su identificador al editarse y permite gestionar tipo, texto visible y destino. La precarga y la cancelación no guardan cambios. Si falla el guardado, se conserva la edición.
- **Compatibilidad de datos**. Se añade `contactLinks` con `id`, `kind`, `label` y `href`. Las `lines` originales se conservan. Se admiten registros heredados con y sin emoji, así como líneas de texto libre. Una lista `contactLinks: []` representa una tarjeta vacía. Una etiqueta antigua sin un destino deducible requiere confirmarlo en el editor para convertirse en enlace.
- **Portfolio Real**. Validación de destinos en el CMS y en el renderizado. Correo con `mailto:`, teléfono con `tel:` y enlaces HTTPS de LinkedIn y GitHub con etiquetas independientes de la URL. Los destinos no válidos se muestran como texto en la vista pública.
- **Iconografía**. `ContactIcon.jsx` centraliza la selección por `kind` mediante `EnvelopeIcon`, `PhoneIcon` y los SVG de LinkedIn y GitHub extraídos del Footer. Se conservan la paleta pastel y los estilos del Footer. Se reutilizan las dependencias instaladas.
- **Ajuste responsive**. Hasta 360 px, solo la tarjeta de contacto usa `max-[360px]:px-3` y conserva el padding vertical. La etiqueta de correo ofrece un salto opcional antes de `@` con `<wbr>` en ese rango. `break-words` se mantiene como respaldo para direcciones largas. El tamaño de la tipografía permanece igual.
- **Alcance**. El Sandbox permanece en pausa y la Demo CMS conserva su editor multilínea. Los identificadores estables permiten incorporar futuras etiquetas bajo `translations.<idioma>.contactLabels`. Las traducciones de la Carta, los servicios y las reglas de Firestore quedan fuera de esta actuación.

### Archivos de la mejora

- Modificados: `src/pages/admin/AdminCoverLetter.jsx`, `src/sections/CoverLetter.jsx` y `src/components/Footer.jsx`.
- Creados: `src/utils/contactLinks.js` y `src/components/ContactIcon.jsx`.

### Validaciones realizadas

**Pruebas manuales confirmadas por la propietaria**

- Precarga de los contactos antiguos en el CMS Real, edición independiente del texto y el destino, adición y reordenación de filas y cancelación de cambios.
- Guardado desde el CMS Real y visualización de los datos actualizados en el Portfolio Real.
- Apertura de los enlaces de correo, LinkedIn y GitHub. Activación del protocolo `tel:` en escritorio.
- Iconografía coherente con la estética pastel y conservación visual del Footer.
- Visualización satisfactoria a **320 × 667**, **360 × 800**, **412 × 922 px** y en escritorio. El ajuste corrigió el salto de línea del correo a 320 px conservando el tamaño de letra.

**Pruebas simuladas y comprobaciones técnicas**

- Lectura de registros antiguos, estructurados y mixtos, listas intencionadamente vacías, líneas con y sin emoji, texto libre y tipos desconocidos. Se comprobó el tratamiento de destinos ausentes, ambiguos, inválidos o inseguros y el respaldo local.
- Simulación del editor con servicios en memoria. Se comprobaron la conservación de identificadores y orden, la ausencia de llamadas de guardado al abrir o cancelar y la conservación de la edición ante fallos. La Demo CMS mantuvo la carga útil de `lines`.
- Resolución de los cuatro iconos y comparación del HTML del Footer antes y después de la extracción. El HTML coincidió.
- Build de producción de la mejora inicial ejecutado en memoria. Vite transformó **975 módulos** en **7,21 s** y avisó de la antigüedad de los datos de Browserslist. El lint oficial siguió bloqueado por `--ext` con la configuración plana. El lint alternativo dio **0 errores y 1 aviso preexistente** por `loadCards`.
- Tras el ajuste responsive se comprobó que Tailwind genera las reglas dentro de `max-width: 360px` y que el HTML conserva el texto completo y el destino `mailto:`. El lint alternativo de `CoverLetter.jsx` dio **0 errores y 0 avisos**.

### Comprobaciones pendientes

- Confirmar en un móvil real que el enlace `tel:` abre el marcador con el número esperado.
- La eliminación de filas, la lista vacía y la conservación de la edición ante fallos quedan cubiertas por comprobaciones simuladas. El guardado real confirmado corresponde al flujo manual de actualización descrito arriba. El editor de la Demo CMS se comprobó en simulación.

### Resultado

La propietaria aprueba la mejora de la tarjeta de contacto y el ajuste responsive. La comprobación de `tel:` en un móvil real queda pendiente. La Fase 4.3 permanece en pausa.
