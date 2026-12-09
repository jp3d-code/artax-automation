# Artax Automation

Sitio corporativo en español para presentar servicios de ingeniería y automatización industrial, explorar productos y aplicaciones, y solicitar una cotización con el servicio o producto ya seleccionado. La primera versión utiliza contenido local tipado y fotografías industriales ilustrativas.

## Ejecutar en local

Requiere Node.js 20.19 o superior y npm. Desde la raíz del proyecto:

```sh
npm ci
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). Para comprobar los tipos, revisar el código y ejecutar la compilación de producción:

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

El sitio utiliza Next.js 16 (App Router), TypeScript, Tailwind CSS 4, Lucide y Manrope Variable. La fuente y las imágenes se sirven localmente.

## Rutas

| Ruta | Contenido |
| --- | --- |
| `/` | Portada con servicios, aplicaciones, forma de trabajo y productos destacados. |
| `/nosotros` | Enfoque de ingeniería y colaboración con operación y mantenimiento. |
| `/servicios` y `/servicios/[slug]` | Índice y seis fichas de servicio. |
| `/productos` y `/productos/[slug]` | Catálogo y seis fichas de categorías consultables. |
| `/aplicaciones` | Cinco sectores con escenarios ilustrativos. |
| `/contacto` y `/cotizacion` | Formularios de contacto y cotización. |
| `/proyectos` y `/proyectos/[slug]` | Rutas preparadas para casos autorizados. Devuelven 404 hasta que tengan contenido publicado. |

## Actualizar contenido y marca

| Archivo o carpeta | Qué contiene |
| --- | --- |
| `src/content/company.ts` | Nombre, descripción institucional, correo, teléfono, WhatsApp, dirección, enlaces externos, equipo e instalaciones. |
| `src/content/navigation.ts` | Navegación principal y llamada a cotizar. |
| `src/content/home.ts` | Mensaje de portada, presentación, forma de trabajo y enfoque técnico. |
| `src/content/services.ts`, `products.ts` y `applications.ts` | Catálogo, fichas, vínculos técnicos y escenarios por sector. |
| `src/content/projects.ts` | Modelo para casos, con situación, alcance, resultados, fotografía y servicios relacionados. |
| `app/globals.css` y `src/components/logo.tsx` | Paleta, tipografía, espaciado y logotipo provisional. El icono de pestaña está en `app/icon.svg`. |
| `public/images/` y `RECURSOS.md` | Imágenes optimizadas, procedencia y prompts de generación. |
| `src/lib/seo.ts` y `.env.example` | URL canónica, metadatos sociales y variables de entorno. |

Mantén slugs únicos y estables. Si cambias un slug, actualiza sus referencias cruzadas, los accesos de portada y los vínculos externos que lo usen. Las fichas conservan la selección mediante `/cotizacion?servicio=<slug>` o `/cotizacion?producto=<slug>`.

Usa imágenes autorizadas con un texto alternativo concreto. Para publicar un proyecto, completa un registro con información verificable y marca `published: true`. La navegación y el sitemap incorporan la sección cuando existe un caso publicado.

## Recepción de formularios

Contacto y cotización comparten el endpoint `POST /api/solicitudes`. El servidor valida los datos y usa la API de Resend para entregar la solicitud al buzón configurado. El visitante recibe confirmación cuando Resend acepta el mensaje. Los reintentos del mismo contenido reutilizan una clave de idempotencia durante la sesión del formulario. Resend conserva estas claves durante 24 horas.

Copia `.env.example` a `.env.local` en desarrollo. En el alojamiento, registra estas variables en la configuración del servicio de Node.js:

| Variable | Valor |
| --- | --- |
| `SITE_URL` | Origen HTTPS del dominio público confirmado. Déjala vacía en local. |
| `RESEND_API_KEY` | Clave de servidor con permisos de envío en Resend. |
| `INQUIRY_FROM_EMAIL` | Remitente en un dominio verificado en Resend. Admite el formato `Nombre <correo@dominio>`. |
| `INQUIRY_TO_EMAIL` | Buzón interno donde se recibirán las solicitudes. |

El buzón interno recibe los datos en texto plano y puede responder al correo indicado en el formulario. Si faltan las variables de correo, el endpoint devuelve 503 y conserva los datos escritos en pantalla. Si el proveedor falla, devuelve 502. Las variables de correo son privadas del servidor. [Documentación de envío de Resend](https://resend.com/docs/api-reference/emails/send-email) · [Claves de idempotencia](https://resend.com/docs/dashboard/emails/idempotency-keys).

## Despliegue

1. Configura `SITE_URL` y las variables de Resend en un alojamiento compatible con Next.js App Router y ejecución de Node.js.
2. Ejecuta `npm ci` y `npm run build` en ese entorno. Si administras el proceso, inicia con `npm start` detrás del proxy HTTPS.
3. Abre las rutas públicas, verifica `/robots.txt` y `/sitemap.xml`, y realiza una solicitud de prueba para confirmar su recepción en el buzón interno.

`SITE_URL` activa las URLs canónicas, las imágenes sociales con URL absoluta y el sitemap con rutas públicas. Si está vacía, el sitemap no enumera rutas y `robots.txt` solicita que la vista previa quede fuera de los buscadores. Recompila tras cambiar el dominio o el contenido local.

## Información por confirmar

- Dominio público, logotipo definitivo y fotografías propias con permiso de uso.
- Datos comerciales y legales, incluyendo razón social o RUC donde aplique, dirección, teléfono, correo y número de WhatsApp.
- Alcance definitivo del catálogo, equipo, instalaciones, trayectoria, certificaciones, clientes y proyectos autorizados para publicación.
- Cuenta de Resend, dominio remitente verificado y buzón interno de recepción.
- Destinos oficiales de redes sociales y textos legales que Artax decida publicar.

## Referencias de diseño

Se revisaron portadas e interiores en escritorio y móvil para orientar la arquitectura de servicios, fichas y solicitudes. La diapositiva de portada de Soltec no llegó a mostrarse en la prueba móvil. [Dinaut](https://dinaut.com/) · [Soltec](https://soltec-corp.com/) · [Nakama](https://nakama.com.pe/).

## Verificación de la primera versión

- Compilación de producción, TypeScript y ESLint completados con Node.js 24. La auditoría de dependencias de producción de npm no reportó vulnerabilidades.
- Navegación y capturas en Chrome a 360, 390, 768, 1024 y 1440 px. Se comprobaron las 19 páginas públicas y muestras de nueve páginas en los cinco anchos, con imágenes cargadas, sin desbordamiento horizontal y sin errores de ejecución.
- Flujo con teclado, enlace de salto, foco del diálogo móvil, cierre con Escape, bloqueo de desplazamiento y movimiento reducido. Axe no detectó incidencias A/AA en las vistas analizadas.
- Precarga de servicio y producto, validación cliente y servidor, bloqueo del doble envío y conservación de valores ante el HTTP 503 del servidor local. El adaptador se probó con respuestas simuladas del proveedor. La recepción de correo real requiere las credenciales y el buzón de Artax.
