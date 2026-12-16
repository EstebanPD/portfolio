import { Dictionary } from "./types";

const es: Dictionary = {
  meta: {
    title: "Esteban Pinilla Delgado | Desarrollador Full Stack React, Next.js y Node.js",
    description:
      "Desarrollador Full Stack con más de 8 años creando productos web, SaaS y plataformas B2B/B2C con React, Next.js, Node.js y TypeScript. Backend, frontend, SEO técnico, IA aplicada y liderazgo técnico.",
    keywords: [
      "Esteban Pinilla",
      "Desarrollador Full Stack",
      "React Developer",
      "Next.js Developer",
      "Node.js",
      "NestJS",
      "TypeScript",
      "SEO técnico",
      "Automatización con IA",
      "Líder técnico",
      "Portafolio desarrollador",
    ],
  },
  nav: {
    about: "Sobre mí",
    experience: "Experiencia",
    skills: "Habilidades",
    projects: "Proyectos",
    contact: "Contacto",
    resumeCta: "Ver CV",
  },
  hero: {
    eyebrow: "Full Stack Developer · Disponible",
    name: "Esteban Pinilla Delgado",
    role: "React · Next.js · Node.js · NestJS · TypeScript",
    tagline:
      "Llevo productos web de la idea a producción: APIs sólidas, interfaces rápidas y código que el equipo puede mantener. Más de 8 años trabajando en plataformas B2B, B2C y SaaS.",
    ctaPrimary: "Ver proyectos",
    ctaSecondary: "Hablemos",
    stats: [
      { value: "+8", label: "años de experiencia" },
      { value: "+20%", label: "de tráfico orgánico" },
      { value: "-20%", label: "en tiempos de entrega" },
      { value: "4", label: "devs liderados" },
    ],
  },
  about: {
    title: "Sobre mí",
    paragraphs: [
      "Soy desarrollador full stack y llevo más de 8 años construyendo aplicaciones web. Me muevo con la misma comodidad en el backend (Node.js, NestJS, PostgreSQL) y en el frontend (React, Next.js, TypeScript), y participo en todo el ciclo: planeación técnica, desarrollo, despliegue y seguimiento en producción.",
      "En Magneto, una plataforma de empleo y selección, ayudé a reducir un 20% los tiempos de entrega y a aumentar un 20% el tráfico orgánico. Antes, en Ariadna, lideré un equipo de 4 desarrolladores con proyectos para varios clientes en paralelo.",
      "Hoy sumo IA a mi trabajo diario: creo agentes y automatizaciones con n8n, integro modelos de lenguaje en productos reales y uso Claude Code y Cursor para entregar más rápido sin descuidar la calidad.",
    ],
  },
  experience: {
    title: "Experiencia profesional",
    subtitle:
      "Producto, liderazgo técnico y resultados que se pueden medir.",
    entries: [
      {
        company: "Space City Sanitizers",
        period: "Freelance — En curso",
        roles: [
          {
            title: "Full Stack Developer — WordPress, IA y app móvil",
            period: "Remoto",
            bullets: [
              "Creé un plugin con IA que genera contenido y lo publica de forma masiva desde archivos JSON o Excel aprobados por el equipo: ahorró casi 6 meses de trabajo de redacción.",
              "Desarrollé plugins de WordPress de principio a fin en PHP: vista del cliente, panel de administración y backend.",
              "Construí las páginas locales por ciudad y servicio, que aumentaron un 15% la búsqueda orgánica por ubicación.",
              "Rediseñé el sitio completo para alinearlo con la marca y simplificar la navegación.",
              "Actualmente desarrollo la app móvil del cliente en React Native.",
            ],
          },
        ],
      },
      {
        company: "Magneto",
        period: "Diciembre 2021 — Junio 2026",
        roles: [
          {
            title: "Full Stack Developer — Producto B2B",
            period: "Año 3 — Junio 2026",
            bullets: [
              "Desarrollé funcionalidades, migraciones y refactors de la plataforma B2B con Node.js, React y TypeScript, desde la planeación técnica hasta el despliegue.",
              "Introduje buenas prácticas de desarrollo que redujeron un 20% el tiempo de entrega.",
              "Participé en la migración de Next.js 12 a 15 con App Router y Server Components, midiendo Core Web Vitals durante el proceso.",
              "Aceleré listados de gran volumen en React y Redux con memoización, code splitting y un estado mejor estructurado.",
              "Optimicé consultas SQL y procesos de carga masiva con colas RabbitMQ, e integré APIs de terceros al producto.",
            ],
          },
          {
            title: "Full Stack Developer — SEO & B2C",
            period: "Año 2",
            bullets: [
              "Apliqué SEO técnico que aumentó un 20% el tráfico orgánico.",
              "Propuse y lideré la migración de un MVP en Express a NestJS con arquitectura modular.",
              "Desarrollé el producto B2C con React, Next.js y Node.js, con WordPress como CMS headless.",
            ],
          },
          {
            title: "Full Stack Developer — Soporte a Marketing",
            period: "Año 1",
            bullets: [
              "Convertí solicitudes de clientes y del equipo de Marketing en desarrollos web con React, Next.js y WordPress.",
              "Trabajé de la mano con Marketing y Producto para traducir necesidades de negocio en soluciones técnicas.",
            ],
          },
        ],
      },
      {
        company: "Ariadna Communications Group",
        period: "Julio 2018 — Diciembre 2021",
        roles: [
          {
            title: "Full Stack Developer & Líder Técnico de Equipo",
            period: "Liderazgo desde mitad del período",
            bullets: [
              "Lideré un equipo de 4 desarrolladores con code review, capacitación y acompañamiento técnico, sin dejar de programar.",
              "Construí la plataforma interna de proyectos y recursos humanos con Laravel y Vue: base de datos, API, autenticación, roles e interfaz. Reemplazó las hojas de cálculo y la usó toda la empresa.",
              "Entregué soluciones a medida para varios clientes en paralelo con Node.js, React, Laravel, WordPress y Drupal.",
              "Desarrollé el flujo de pago en el frontend con Stripe, incluidas las validaciones y el checkout.",
              "Lideré la migración de sitios a tecnologías más modernas, con mejoras en velocidad y seguridad.",
            ],
          },
        ],
      },
    ],
  },
  skills: {
    title: "Habilidades técnicas",
    subtitle: "Tecnologías que he usado en proyectos reales, del backend a la interfaz.",
    groups: [
      {
        label: "Front-end",
        items: [
          "React",
          "Next.js",
          "TypeScript",
          "JavaScript",
          "Angular",
          "Vue",
          "React Native",
          "Redux Toolkit",
          "Zustand",
          "RxJS",
          "Tailwind CSS",
          "Sass",
          "Material UI",
          "Framer Motion",
        ],
      },
      {
        label: "Back-end",
        items: [
          "Node.js",
          "NestJS",
          "Express",
          "REST APIs",
          "GraphQL",
          "TypeORM",
          "RabbitMQ",
          "JWT",
          "PHP",
          "Laravel",
          "Java",
          "Spring Boot",
        ],
      },
      {
        label: "Datos",
        items: [
          "PostgreSQL",
          "MySQL",
          "MongoDB",
          "Supabase",
          "Firebase",
        ],
      },
      {
        label: "Cloud & DevOps",
        items: [
          "AWS Lambda",
          "Amazon S3",
          "API Gateway",
          "CloudWatch",
          "Docker",
          "Kubernetes",
          "GitHub Actions",
          "Jenkins",
          "Vercel",
          "Cloudflare",
        ],
      },
      {
        label: "IA y automatización",
        items: [
          "n8n",
          "Agentes de IA",
          "API de Anthropic",
          "MCP",
          "Claude Code",
          "Cursor",
        ],
      },
      {
        label: "Arquitectura y calidad",
        items: [
          "Microfrontends",
          "Clean Architecture",
          "SOLID",
          "Patrones de diseño",
          "Storybook",
          "Jest",
          "Playwright",
          "Accesibilidad (WCAG)",
        ],
      },
      {
        label: "SEO y analítica",
        items: [
          "SEO técnico",
          "Core Web Vitals",
          "Datos estructurados",
          "Google Analytics 4",
          "Tag Manager",
          "Search Console",
        ],
      },
      {
        label: "CMS, e-commerce y equipo",
        items: [
          "WordPress",
          "Drupal",
          "Shopify",
          "WooCommerce",
          "HubSpot",
          "Stripe",
          "Figma",
          "Scrum",
          "Code review",
          "Mentoría",
        ],
      },
    ],
  },
  education: {
    title: "Educación y certificaciones",
    items: [
      {
        degree: "Ingeniería de Software — séptimo semestre",
        school: "Politécnico Grancolombiano",
        period: "En curso",
      },
      {
        degree: "Analista y Desarrollador de Sistemas de Información",
        school: "SENA, Manizales, Caldas",
        period: "Diciembre 2018",
      },
      {
        degree: "Claude Code 101",
        school: "Claude Academy (Anthropic)",
        period: "Noviembre 2026",
        url: "https://academy.claude.com/verify/25e2f5dad3b2bdd1d834c0837ffee4eb",
      },
      {
        degree: "Fundamentos de AWS: Cloud, Serverless y Operación",
        school: "Commit Academy",
        period: "Septiembre 2026",
        url: "https://www.commitacademy.io/app/verify-certificate/cert_juZI6Vt6_2",
      },
    ],
    viewCertificate: "Ver certificado",
  },
  projects: {
    title: "Proyectos",
    subtitle: "Una selección de trabajos personales y de producto.",
    placeholderNote:
      "Estos proyectos son marcadores de posición — reemplázalos en lib/content.ts con tus proyectos reales, capturas y enlaces.",
    viewCode: "Ver código",
    viewDemo: "Ver demo",
    items: [
      {
        slug: "restaurant-dashboard",
        title: "Panel de Gestión para Restaurantes",
        description:
          "Dashboard full stack para la administración de restaurantes: gestión de menú, pedidos y usuarios. Construido con Next.js y Supabase (Auth + base de datos Postgres), desplegado en Vercel. Demo con acceso: repd.admintest@yopmail.com / 123456789.",
        tags: ["Next.js", "Supabase", "PostgreSQL", "Vercel"],
        demoUrl: "https://restaurantes.estebanpinilladev.com/dashboard",
        placeholder: false,
        accent: "violet",
      },
      {
        slug: "productos-upc",
        title: "Catálogo de Productos UPC",
        description:
          "Aplicación full stack para administrar productos por código de barras: API en NestJS con roles y sesiones revocables, carga de CSV validada fila por fila y front en Next.js con búsqueda y filtros. Demo con acceso: administrador admin@demo.local / Admin123! · consulta manager@demo.local / Manager123!. Los datos se restauran cada noche.",
        tags: ["NestJS", "Next.js", "TypeScript", "PostgreSQL", "Docker", "Jest"],
        repoUrl: "https://github.com/EstebanPD/Productos-UPC",
        demoUrl: "https://productos.estebanpinilladev.com",
        placeholder: false,
        accent: "cyan",
      },
      // {
      //   slug: "b2b-platform",
      //   title: "Plataforma B2B — Automatización de flujos",
      //   description:
      //     "Producto full stack sobre Node.js para el área B2B: integración de APIs de terceros, paneles internos y flujos que redujeron el tiempo de entrega en 20%.",
      //   tags: ["Node.js", "React", "REST APIs", "PostgreSQL"],
      //   repoUrl: "https://github.com/EstebanPD",
      //   demoUrl: "#",
      //   placeholder: true,
      //   accent: "magenta",
      // },
      // {
      //   slug: "seo-headless",
      //   title: "Rediseño SEO — CMS Headless",
      //   description:
      //     "Migración e implementación de prácticas de SEO técnico sobre WordPress headless, con foco en Core Web Vitals. Incremento del tráfico orgánico en 20%.",
      //   tags: ["Next.js", "WordPress Headless", "SEO técnico"],
      //   repoUrl: "https://github.com/EstebanPD",
      //   demoUrl: "#",
      //   placeholder: true,
      //   accent: "cyan",
      // },
      // {
      //   slug: "multi-client-cms",
      //   title: "Soluciones multi-cliente",
      //   description:
      //     "Desarrollo de soluciones full stack a medida para múltiples clientes en paralelo, sobre Node.js, WordPress y Drupal según requerimiento.",
      //   tags: ["Node.js", "Drupal", "WordPress", "MySQL"],
      //   repoUrl: "https://github.com/EstebanPD",
      //   demoUrl: "#",
      //   placeholder: true,
      //   accent: "magenta",
      // },
      // {
      //   slug: "ai-automation",
      //   title: "Automatizaciones con IA",
      //   description:
      //     "Flujos de automatización con n8n integrando modelos de IA (ChatGPT, Claude) para acelerar procesos internos y de contenido.",
      //   tags: ["n8n", "Claude AI", "ChatGPT", "Automatización"],
      //   repoUrl: "https://github.com/EstebanPD",
      //   demoUrl: "#",
      //   placeholder: true,
      //   accent: "amber",
      // },
    ],
  },
  contact: {
    title: "Hablemos",
    subtitle:
      "¿Tienes una vacante o un proyecto en mente? Cuéntame qué necesitas y te respondo lo antes posible.",
    emailLabel: "Email",
    phoneLabel: "Teléfono",
    locationLabel: "Ubicación",
    locationValue: "Colombia · Remoto",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    ctaButton: "Escribir un email",
  },
  footer: {
    tagline:
      "Desarrollador Full Stack — React · Next.js · Node.js · NestJS · TypeScript",
    rights: "Todos los derechos reservados.",
    backToTop: "Volver arriba",
  },
};

const en: Dictionary = {
  meta: {
    title: "Esteban Pinilla Delgado | Full Stack Developer React, Next.js & Node.js",
    description:
      "Full Stack Developer with 8+ years building web products, SaaS and B2B/B2C platforms with React, Next.js, Node.js and TypeScript. Back end, front end, technical SEO, applied AI and technical leadership.",
    keywords: [
      "Esteban Pinilla",
      "Full Stack Developer",
      "React Developer",
      "Next.js Developer",
      "Node.js",
      "NestJS",
      "TypeScript",
      "Technical SEO",
      "AI Automation",
      "Tech Lead",
      "Developer Portfolio",
    ],
  },
  nav: {
    about: "About",
    experience: "Experience",
    skills: "Skills",
    projects: "Projects",
    contact: "Contact",
    resumeCta: "View Resume",
  },
  hero: {
    eyebrow: "Full Stack Developer · Available",
    name: "Esteban Pinilla Delgado",
    role: "React · Next.js · Node.js · NestJS · TypeScript",
    tagline:
      "I take web products from idea to production: solid APIs, fast interfaces and code the team can maintain. 8+ years working on B2B, B2C and SaaS platforms.",
    ctaPrimary: "View projects",
    ctaSecondary: "Let's talk",
    stats: [
      { value: "8+", label: "years of experience" },
      { value: "+20%", label: "organic traffic" },
      { value: "-20%", label: "delivery time" },
      { value: "4", label: "developers led" },
    ],
  },
  about: {
    title: "About me",
    paragraphs: [
      "I'm a full stack developer who has been building web applications for over 8 years. I'm equally at home on the back end (Node.js, NestJS, PostgreSQL) and the front end (React, Next.js, TypeScript), and I work across the whole cycle: technical planning, development, deployment and production follow-up.",
      "At Magneto, a jobs and recruiting platform, I helped cut delivery times by 20% and grow organic traffic by 20%. Before that, at Ariadna, I led a team of 4 developers working on projects for several clients in parallel.",
      "AI is now part of my daily work: I build agents and automations with n8n, integrate language models into real products, and use Claude Code and Cursor to ship faster without letting quality slip.",
    ],
  },
  experience: {
    title: "Professional Experience",
    subtitle: "Product, technical leadership and results you can measure.",
    entries: [
      {
        company: "Space City Sanitizers",
        period: "Freelance — Ongoing",
        roles: [
          {
            title: "Full Stack Developer — WordPress, AI & Mobile App",
            period: "Remote",
            bullets: [
              "Created an AI plugin that generates content and publishes it in bulk from team-approved JSON or Excel files, saving almost 6 months of copywriting work.",
              "Developed WordPress plugins end to end in PHP: customer-facing views, admin dashboard and back end.",
              "Built the local pages by city and service, which grew location-based organic search by 15%.",
              "Redesigned the entire site to match the brand and simplify navigation.",
              "Currently developing the client's mobile app in React Native.",
            ],
          },
        ],
      },
      {
        company: "Magneto",
        period: "December 2021 — June 2026",
        roles: [
          {
            title: "Full Stack Developer — B2B Product",
            period: "Year 3 — June 2026",
            bullets: [
              "Delivered features, migrations and refactors for the B2B platform with Node.js, React and TypeScript, from technical planning to deployment.",
              "Introduced development best practices that cut delivery time by 20%.",
              "Took part in the migration from Next.js 12 to 15 with App Router and Server Components, tracking Core Web Vitals along the way.",
              "Sped up high-volume React and Redux listings with memoization, code splitting and better-structured state.",
              "Optimized SQL queries and bulk upload processes using RabbitMQ queues, and integrated third-party APIs into the product.",
            ],
          },
          {
            title: "Full Stack Developer — SEO & B2C",
            period: "Year 2",
            bullets: [
              "Applied technical SEO that grew organic traffic by 20%.",
              "Proposed and led the migration of an Express MVP to NestJS with a modular architecture.",
              "Developed the B2C product with React, Next.js and Node.js, using WordPress as a headless CMS.",
            ],
          },
          {
            title: "Full Stack Developer — Marketing Support",
            period: "Year 1",
            bullets: [
              "Turned requests from clients and the Marketing team into web features with React, Next.js and WordPress.",
              "Worked closely with Marketing and Product to translate business needs into technical solutions.",
            ],
          },
        ],
      },
      {
        company: "Ariadna Communications Group",
        period: "July 2018 — December 2021",
        roles: [
          {
            title: "Full Stack Developer & Technical Team Lead",
            period: "Team lead from mid-period",
            bullets: [
              "Led a team of 4 developers through code review, training and technical guidance while staying hands-on.",
              "Built the internal project and HR platform with Laravel and Vue: database, API, authentication, roles and interface. It replaced spreadsheets and was used by the whole company.",
              "Delivered custom solutions for several clients in parallel with Node.js, React, Laravel, WordPress and Drupal.",
              "Developed the front-end payment flow with Stripe, including validation and checkout.",
              "Led the migration of websites to more modern technologies, improving speed and security.",
            ],
          },
        ],
      },
    ],
  },
  skills: {
    title: "Technical Skills",
    subtitle: "Technologies I've used in real projects, from back end to interface.",
    groups: [
      {
        label: "Front-end",
        items: [
          "React",
          "Next.js",
          "TypeScript",
          "JavaScript",
          "Angular",
          "Vue",
          "React Native",
          "Redux Toolkit",
          "Zustand",
          "RxJS",
          "Tailwind CSS",
          "Sass",
          "Material UI",
          "Framer Motion",
        ],
      },
      {
        label: "Back-end",
        items: [
          "Node.js",
          "NestJS",
          "Express",
          "REST APIs",
          "GraphQL",
          "TypeORM",
          "RabbitMQ",
          "JWT",
          "PHP",
          "Laravel",
          "Java",
          "Spring Boot",
        ],
      },
      {
        label: "Data",
        items: [
          "PostgreSQL",
          "MySQL",
          "MongoDB",
          "Supabase",
          "Firebase",
        ],
      },
      {
        label: "Cloud & DevOps",
        items: [
          "AWS Lambda",
          "Amazon S3",
          "API Gateway",
          "CloudWatch",
          "Docker",
          "Kubernetes",
          "GitHub Actions",
          "Jenkins",
          "Vercel",
          "Cloudflare",
        ],
      },
      {
        label: "AI & Automation",
        items: [
          "n8n",
          "AI agents",
          "Anthropic API",
          "MCP",
          "Claude Code",
          "Cursor",
        ],
      },
      {
        label: "Architecture & Quality",
        items: [
          "Micro-frontends",
          "Clean Architecture",
          "SOLID",
          "Design patterns",
          "Storybook",
          "Jest",
          "Playwright",
          "Accessibility (WCAG)",
        ],
      },
      {
        label: "SEO & Analytics",
        items: [
          "Technical SEO",
          "Core Web Vitals",
          "Structured data",
          "Google Analytics 4",
          "Tag Manager",
          "Search Console",
        ],
      },
      {
        label: "CMS, E-commerce & Team",
        items: [
          "WordPress",
          "Drupal",
          "Shopify",
          "WooCommerce",
          "HubSpot",
          "Stripe",
          "Figma",
          "Scrum",
          "Code review",
          "Mentoring",
        ],
      },
    ],
  },
  education: {
    title: "Education & Certifications",
    items: [
      {
        degree: "Software Engineering — seventh semester",
        school: "Politécnico Grancolombiano",
        period: "In progress",
      },
      {
        degree: "Information Systems Analyst & Developer",
        school: "SENA, Manizales, Caldas",
        period: "December 2018",
      },
      {
        degree: "Claude Code 101",
        school: "Claude Academy (Anthropic)",
        period: "November 2026",
        url: "https://academy.claude.com/verify/25e2f5dad3b2bdd1d834c0837ffee4eb",
      },
      {
        degree: "AWS Fundamentals: Cloud, Serverless & Operations",
        school: "Commit Academy",
        period: "September 2026",
        url: "https://www.commitacademy.io/app/verify-certificate/cert_juZI6Vt6_2",
      },
    ],
    viewCertificate: "View certificate",
  },
  projects: {
    title: "Projects",
    subtitle: "A selection of personal and product work.",
    placeholderNote:
      "These projects are placeholders — replace them in lib/content.ts with your real projects, screenshots and links.",
    viewCode: "View code",
    viewDemo: "View demo",
    items: [
      {
        slug: "restaurant-dashboard",
        title: "Restaurant Management Dashboard",
        description:
          "Full stack dashboard for restaurant administration: menu, orders and user management. Built with Next.js and Supabase (Auth + Postgres database), deployed on Vercel. Demo login: repd.admintest@yopmail.com / 123456789.",
        tags: ["Next.js", "Supabase", "PostgreSQL", "Vercel"],
        demoUrl: "https://restaurantes.estebanpinilladev.com/dashboard",
        placeholder: false,
        accent: "violet",
      },
      {
        slug: "productos-upc",
        title: "UPC Product Catalog",
        description:
          "Full stack app for managing products by barcode: a NestJS API with roles and revocable sessions, CSV import validated row by row, and a Next.js front end with search and filters. Demo logins: admin admin@demo.local / Admin123! · read-only manager@demo.local / Manager123!. Data resets every night.",
        tags: ["NestJS", "Next.js", "TypeScript", "PostgreSQL", "Docker", "Jest"],
        repoUrl: "https://github.com/EstebanPD/Productos-UPC",
        demoUrl: "https://productos.estebanpinilladev.com",
        placeholder: false,
        accent: "cyan",
      },
      // {
      //   slug: "b2b-platform",
      //   title: "B2B Platform — Workflow Automation",
      //   description:
      //     "Full stack Node.js product for the B2B area: third-party API integrations, internal dashboards, and workflows that cut delivery time by 20%.",
      //   tags: ["Node.js", "React", "REST APIs", "PostgreSQL"],
      //   repoUrl: "https://github.com/EstebanPD",
      //   demoUrl: "#",
      //   placeholder: true,
      //   accent: "magenta",
      // },
      // {
      //   slug: "seo-headless",
      //   title: "SEO Revamp — Headless CMS",
      //   description:
      //     "Migration and implementation of technical SEO practices on a headless WordPress stack, focused on Core Web Vitals. Grew organic traffic by 20%.",
      //   tags: ["Next.js", "Headless WordPress", "Technical SEO"],
      //   repoUrl: "https://github.com/EstebanPD",
      //   demoUrl: "#",
      //   placeholder: true,
      //   accent: "cyan",
      // },
      // {
      //   slug: "multi-client-cms",
      //   title: "Multi-client Solutions",
      //   description:
      //     "Custom full stack solutions built for multiple clients in parallel, on Node.js, WordPress and Drupal depending on requirements.",
      //   tags: ["Node.js", "Drupal", "WordPress", "MySQL"],
      //   repoUrl: "https://github.com/EstebanPD",
      //   demoUrl: "#",
      //   placeholder: true,
      //   accent: "magenta",
      // },
      // {
      //   slug: "ai-automation",
      //   title: "AI Automations",
      //   description:
      //     "n8n automation workflows integrating AI models (ChatGPT, Claude) to speed up internal and content processes.",
      //   tags: ["n8n", "Claude AI", "ChatGPT", "Automation"],
      //   repoUrl: "https://github.com/EstebanPD",
      //   demoUrl: "#",
      //   placeholder: true,
      //   accent: "amber",
      // },
    ],
  },
  contact: {
    title: "Let's talk",
    subtitle:
      "Have a role or a project in mind? Tell me what you need and I'll get back to you soon.",
    emailLabel: "Email",
    phoneLabel: "Phone",
    locationLabel: "Location",
    locationValue: "Colombia · Remote",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    ctaButton: "Send an email",
  },
  footer: {
    tagline: "Full Stack Developer — React · Next.js · Node.js · NestJS · TypeScript",
    rights: "All rights reserved.",
    backToTop: "Back to top",
  },
};

export const content = { es, en };

export const siteConfig = {
  name: "Esteban Pinilla Delgado",
  url: "https://www.estebanpinilladev.com",
  email: "estebanp825@gmail.com",
  phone: "+57 312 812 8900",
  linkedinUrl: "https://www.linkedin.com/in/esteban-pinilla-delgado",
  githubUrl: "https://github.com/EstebanPD",
  defaultLocale: "es" as const,
};
