# TODO — Kernesys Landing

Pendientes de la auditoría digital 2026 (PDF) después de la refactorización técnica.
La refactorización ya cubrió: eliminación de jQuery, SEO técnico, JSON-LD, sitemap, robots, llms.txt,
formulario AJAX, páginas legales, 404, contadores visibles, un solo H1 y FAQ visible.

---

## 1. Código (se puede hacer sin decisiones de negocio)

- [x] **Medición de conversiones** — GA4 `G-KST4F9BKCN` en las 28 páginas (`js/analytics.js`, carga diferida, solo en kernesys.com)
  - [x] Evento: formulario enviado con éxito (`generate_lead`, con el servicio de interés)
  - [x] Evento: clic en WhatsApp (`whatsapp_click`)
  - [x] Evento: clic en teléfono (`phone_click`)
  - [x] Evento: clic en correo (`email_click`)
  - [x] Agregar los dominios de GA4/GTM a la CSP en `netlify.toml`
  - [x] En GA4: `generate_lead`, `whatsapp_click` y `phone_click` son eventos clave (sin valor, recuento "una vez por evento"). Probado en producción el 2026-12-20: el sitio envía los tres a la propiedad correcta
  - [ ] En GA4: crear la dimensión personalizada `service` (alcance: evento) para ver qué servicio piden
- [x] **Página `/gracias/`** después de enviar el formulario (evento de conversión para Google Ads), con `noindex`
- [x] **Quitar promesas absolutas** del texto visible:
  - [x] "adaptados al 100%" / "la solución exacta que necesitas" (Software a la medida)
  - [x] "sin interrumpir tu operación" (Migración y modernización)
  - [x] "alta disponibilidad" (Integración de sistemas y nube; Cloud & DevOps)
  - [x] "asegurando entregas puntuales" (slide 3 del hero)
  - [x] Revisar la FAQ de soporte ("todos nuestros proyectos incluyen…")
- [x] **"Empresa mexicana desde 2019" visible en Nosotros** (hoy solo aparece en la FAQ)
- [x] **Enlace a WhatsApp en el footer**, junto al teléfono y el correo
- [x] **Imágenes sin WebP**: `LogoLabNova.png` y otras que solo existen en PNG
- [x] **Caché de CSS/JS**: los archivos se versionan con `?v=AAAAMMDD` en todas las páginas (regla en `CLAUDE.md`)
- [x] **Borrar código Vue que ya no se usa**: `src/`, `vue.config.js`, dependencias de Vue en `package.json`
      (existe respaldo en la rama `vue-backup`)
- [x] Badges de proyectos: `.project-badge` ya no se estira a todo el ancho

## 2. Decisiones pendientes (negocio / diseño)

- [x] **CTA principal en el hero**: "Agenda una reunión" (WhatsApp) y secundaria "Enviar un mensaje" → `#contact-us` (ES y EN)
- [x] **Oferta de entrada**: reunión de reconocimiento para preparar una propuesta. Aplicada en los botones y mensajes de WhatsApp de la home, las landings y Nosotros, en el cierre de cada landing, en el primer paso del proceso, en el formulario y en la página de gracias (ES y EN)
  - [x] La reunión es sin costo: dicho en la nota del hero (ES y EN)
  - [ ] Decirlo también en los anuncios y, si se quiere, en las landings
- [x] **Reemplazar el carrusel por un hero estático** con un solo mensaje y CTA
- [x] **Título y H1 con "Monterrey"**: "Software a la Medida para Manufactura y Logística en Monterrey | KERNESYS"
      (distinto del título de `/software-a-medida-monterrey/` para que la home y esa landing no compitan por la misma búsqueda)
- [x] **Posicionamiento**: manufactura y logística, con Monterrey como mercado prioritario (título, H1, metadatos, JSON-LD y `llms.txt`)
- [x] **Formulario B2B**: empresa, teléfono y servicio de interés (opcionales)
  - [x] Botón del formulario: "Solicitar reunión" / "Request a meeting"
  - [ ] (Opcional) Usuarios o sucursales, fecha estimada y presupuesto
- [x] **Proyectos**: la home muestra solo proyectos reales (Huasion, LabNOVA, Florería Hortensia y COEXSA)
  - [ ] Agregar problema, duración y resultado de cada uno cuando los clientes los confirmen
  - [ ] Cambiar el logo de COEXSA por una captura de su sistema
- [x] **Cifras de contadores**: +30 proyectos, +15 clientes, +5 migraciones
- [x] **Tech Stack**: reducirlo al stack principal y explicar que la tecnología se elige según los requisitos
      (rehecho como 4 pestañas para perfiles no técnicos: Web, Escritorio, Móvil, Analítica e IA)
  - [x] Confirmar las tecnologías de Escritorio (C# / .NET, C++, Java, Python) y de Analítica e IA (Python, "Machine learning", PostgreSQL, MongoDB, Elasticsearch, AWS)
  - [x] Confirmar que se pueden cumplir los beneficios descritos: apps de escritorio sin conexión, conexión con impresoras, básculas y lectores, y pronósticos de demanda
  - [x] (Opcional) Sustituir las ilustraciones SVG por capturas reales de sistemas cuando existan
  - [x] Actualizar la FAQ y el JSON-LD de "¿Qué tecnologías utiliza Kernesys?" si cambia la lista de tecnologías
- [ ] **Franja de confianza** bajo el hero (ej. "Empresa mexicana desde 2019 | Entregas por sprint | Soporte postimplementación")

## 3. Contenido nuevo

- [x] **Landing pages por servicio** (agregarlas al `sitemap.xml`):
  - [x] `/software-a-medida-monterrey/`
  - [x] `/wms-inventarios/`
  - [x] `/erp-crm-a-medida/`
  - [x] `/modernizacion-sistemas-legacy/`
  - [x] `/integraciones-api/`
  - [x] `/aplicaciones-moviles-empresariales/`
  - [x] `/industrias/manufactura/` y `/industrias/logistica/`
  - [x] Agregadas al `sitemap.xml` y a `llms.txt`; enlazadas desde las tarjetas de servicios de la home ("Conoce más")
  - [ ] Revisar los textos de cada landing (beneficios, preguntas frecuentes y tecnologías) antes de publicar
  - [x] El proceso de 5 pasos empieza con la reunión de reconocimiento (antes "Diagnóstico"), seguida de propuesta y alcance
  - [ ] Agregar casos o capturas reales a las landings que hoy no tienen (integraciones, legacy); ya tienen: manufactura, logística, WMS y móviles
  - [x] Medir los clics de WhatsApp y "Enviar un mensaje" de estas páginas (`whatsapp_click`, `contact_form_click`)
- [ ] **`/casos-de-exito/`** con al menos 2 casos documentados (cliente o sector, problema, línea base, solución, implementación, resultado, prueba)
- [x] **`/nosotros/`**: equipo, trayectoria y metodología
      (misión, principios, equipo por perfiles, trayectoria, clientes y casos, metodología; enlazada desde la home, las landings, `sitemap.xml` y `llms.txt`)
  - [ ] Agregar nombres, puestos y fotos reales del equipo (hoy se describe por perfiles, sin nombres)
  - [ ] Agregar hitos con fecha a la trayectoria (hoy solo 2019 y "Hoy")
  - [ ] Confirmar los perfiles del equipo y los principios ("Lo que nos guía")
- [x] **Versión en inglés** de todas las páginas bajo `/en/`, con banderas MX/US en el navbar, `hreflang`, `sitemap.xml`, `llms.txt` y 404 en inglés
      (regla en `CLAUDE.md`: todo cambio en una página se replica en su contraparte)
  - [ ] Revisar los textos en inglés, de preferencia con un hablante nativo
  - [ ] Confirmar que quien atiende el formulario y WhatsApp puede responder en inglés (los mensajes del sitio en inglés llegan en inglés; el formulario se identifica como "Sitio web Kernesys (EN)")
  - [ ] Volver a enviar `sitemap.xml` en Search Console para que indexe las páginas en inglés
- [ ] **Página o sección de proceso de trabajo** (diagnóstico → alcance → sprints → despliegue → soporte)
- [ ] (Pospuesto) **Testimonios** con nombre, cargo, empresa y resultado. Toda la prueba social (casos, testimonios, reseñas) se pospone por ahora
- [ ] **Sustituir imágenes de banco** (hero, Nosotros, sello "Best Quality Guarantee") por capturas reales de sistemas, diagramas o fotos del equipo
- [ ] **Capturas reales** en los espacios de mockup de la home y de los casos (ES y EN)
  - [x] Huasion, WMS y MES en la home, y galería en `/industrias/manufactura/` (datos ficticios, imágenes en `public/img/casos/`)
  - [x] Huasion y Florería Hortensia autorizan publicar las capturas de sus sistemas
  - [x] TMS
  - [x] Florería Hortensia (pantalla de pedidos, datos ficticios)
  - [ ] COEXSA
- [ ] **Artículos SEO** (2 al mes), por ejemplo:
  - [ ] Software a medida vs. ERP comercial
  - [ ] Cuánto cuesta desarrollar un ERP o WMS a medida
  - [ ] Cómo modernizar un sistema legacy por etapas
  - [ ] Checklist para elegir un WMS en manufactura
  - [ ] Señales de que Excel ya no es suficiente para el almacén

## 4. Legal

- [ ] **Revisar el Aviso de Privacidad** (y su versión en inglés, `/en/privacy/`):
  - [x] Google Analytics instalado; la sección de cookies describe qué mide, la cookie `_ga`, la retención de 14 meses y cómo desactivarlo
  - [x] Los datos del formulario los procesa Web3Forms (tercero); mencionado en "Compartición de datos"
  - [ ] Agregar la identidad y el domicilio del responsable, como exige la LFPDPPP
- [ ] Confirmar el código postal del JSON-LD (`64000`) o quitarlo

## 5. Fuera del código (configuración y marketing)

- [x] **Netlify**: dominio principal `kernesys.com`; `www` y HTTP redirigen con 301 y todas las URLs absolutas del sitio usan `https://kernesys.com`. `http://www.kernesys.com` hace dos saltos (Netlify fuerza HTTPS antes de las reglas de `netlify.toml`; una regla ahí no lo cambia); no afecta el SEO porque nada enlaza a esa URL
- [ ] **Search Console**: usar una propiedad de Dominio (`kernesys.com`) o de prefijo `https://kernesys.com/`, reenviar `sitemap.xml` y revisar la indexación
- [ ] **Validar datos estructurados** en la prueba de resultados enriquecidos de Google
- [x] **Lighthouse** en móvil y escritorio: LCP ~2 s y CLS 0 en laboratorio
  - [ ] Revisar el INP con datos reales de visitantes en Search Console (Core Web Vitals)
- [ ] **Perfil de Empresa de Google**: crear o verificar, con el mismo nombre, teléfono y ubicación que el sitio
- [ ] **Reseñas auténticas** de clientes
- [ ] **LinkedIn**: corregir el tipo de empresa ("Public Company") y el tamaño, y publicar contenido semanal
- [x] **Origen del lead en el formulario**: `analytics.js` guarda UTM, `gclid`/`fbclid`/`msclkid`, sitio de referencia y página de llegada (`localStorage`, 90 días, último clic no directo) y `main.js` los envía con el formulario, con un resumen en `lead_source` ("google / cpc", "google / organic", "(direct) / (none)"). Mencionado en el Aviso de Privacidad (ES y EN)
  - [ ] Usar UTM en todos los enlaces de campañas, LinkedIn y correos (ej. `?utm_source=linkedin&utm_medium=social&utm_campaign=...`)
- [ ] **CRM o registro de leads** con origen y estado
- [ ] **Google Ads (Search)**: solo después de tener CTA, landing pages, casos y medición.
      Campañas por servicio y palabras negativas (empleo, curso, gratis, tutorial…)
- [ ] **Retargeting** (Google/Meta) y **LinkedIn por cuentas** en una segunda fase
