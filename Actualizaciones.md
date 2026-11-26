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
