# Esteban Pinilla Delgado — Portfolio

Landing page de portafolio personal construida con **Next.js 16 (App Router)**, **React 19**, **TypeScript** y **Tailwind CSS**. 100% responsive, optimizada para SEO, bilingüe (ES/EN) y con headers de seguridad configurados.

## Stack

- Next.js 16.3 (App Router, Turbopack, generación 100% estática)
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion (animaciones)
- `next/og` para generar la imagen Open Graph dinámicamente
- `@fontsource` para tipografías autohospedadas (ver [Notas sobre las fuentes](#notas-sobre-las-fuentes))

Node.js 20.9+ requerido (lo pide Next.js 16).

## Empezar en local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Para probar la build de producción:

```bash
npm run build
npm run start
```

## Estructura clave

```
app/
  layout.tsx        → metadata SEO global, JSON-LD (schema.org Person), fuentes
  page.tsx           → ensambla todas las secciones
  sitemap.ts          → sitemap.xml dinámico
  robots.ts           → robots.txt dinámico
  opengraph-image.tsx → imagen OG generada con next/og
  twitter-image.tsx   → imagen para tarjetas de Twitter/X
components/          → Header, Hero, About, Experience, Skills, Projects, Contact, Footer
context/LanguageContext.tsx → maneja el idioma (ES/EN) con persistencia en localStorage
lib/content.ts       → TODO el texto del sitio (ES y EN) y los datos de proyectos
lib/types.ts         → tipos TypeScript del contenido
next.config.js       → headers de seguridad (CSP, HSTS, X-Frame-Options, etc.)
```

## ✏️ Cómo editar tu contenido

**Todo el texto vive en `lib/content.ts`.** No necesitas tocar los componentes para:

- Cambiar tu resumen, experiencia, habilidades o datos de contacto (objetos `es` y `en`).
- **Reemplazar los proyectos de ejemplo** (`projects.items` en cada idioma) por tus proyectos reales: título, descripción, tags, `repoUrl` (link a GitHub) y `demoUrl` (link al demo en vivo). Los proyectos actuales están marcados `placeholder: true` — bórralo o cámbialo a `false` cuando pongas contenido real, y quita la nota amarilla editando `projects.placeholderNote`.
- Ajustar email, teléfono, LinkedIn y GitHub en el objeto `siteConfig` al final del archivo.

Para imágenes de proyectos (capturas), agrégalas en `public/projects/` y referencia la ruta desde `lib/types.ts` (agrega un campo `image` al tipo `Project`) y desde `components/Projects.tsx` con `next/image` para mantener la optimización automática.

## SEO incluido

- Metadata completa (title template, description, keywords, canonical) en `app/layout.tsx`.
- Open Graph y Twitter Cards con imagen generada dinámicamente (`opengraph-image.tsx`).
- JSON-LD `schema.org/Person` con tu rol, stack y perfiles.
- `sitemap.xml` y `robots.txt` generados automáticamente por Next.js.
- HTML semántico, atributo `lang` dinámico según el idioma activo.
- **Importante:** antes de desplegar, actualiza `siteConfig.url` en `lib/content.ts` y `metadataBase` en `app/layout.tsx` con tu dominio real — esto afecta las URLs canónicas y las imágenes OG.

## Seguridad

`next.config.js` agrega, a todas las rutas:

- `Content-Security-Policy` estricta — todo (`script-src`, `style-src`, `font-src`, `img-src`) restringido a `'self'`, sin ningún host externo permitido (posible porque las fuentes están autohospedadas, ver abajo)
- `Strict-Transport-Security` (HSTS)
- `X-Frame-Options: DENY` (anti-clickjacking)
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` restrictiva

No hay backend, base de datos ni formulario que reciba datos del visitante (el botón de contacto abre el cliente de correo vía `mailto:`), por lo que la superficie de ataque es mínima. Si más adelante agregas un formulario de contacto, hazlo con una Server Action o API route que valide el input y agrega el dominio del servicio de email al `connect-src` del CSP.

## Despliegue recomendado: Vercel

1. Sube este proyecto a un repositorio de GitHub.
2. Impórtalo en [vercel.com](https://vercel.com) (detecta Next.js automáticamente).
3. Deploy. Vercel te da HTTPS, CDN global y despliegues automáticos por commit.
4. Conecta tu dominio propio desde el panel de Vercel y actualiza `siteConfig.url`.

## Notas sobre las fuentes

Las tipografías (Space Grotesk, Inter, JetBrains Mono) se autohospedan con paquetes `@fontsource/*` (los archivos `.woff2` viven en `node_modules` y se empaquetan en el build). No hay ninguna llamada a Google Fonts ni a otro host externo en tiempo de ejecución — por eso el `Content-Security-Policy` puede ser tan estricto (`'self'` únicamente). Los pesos importados están en `app/layout.tsx`; si necesitas un peso adicional (por ejemplo, itálicas), impórtalo igual: `import "@fontsource/inter/400-italic.css"`.
