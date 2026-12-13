export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  startDate: string; // YYYY-MM
  endDate?: string; // YYYY-MM o undefined si es actual
  periodLabel: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface SkillGroup {
  category: string;
  description: string;
  items: string[];
}

export interface LeadershipItem {
  title: string;
  description: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  details?: string;
}

export interface CourseItem {
  name: string;
  provider: string;
  year: string;
}

export interface LanguageItem {
  name: string;
  level: string;
  note?: string;
}

export interface ProfileData {
  name: string;
  shortName: string;
  headline: string;
  tagline: string;
  bio: string;
  location: string;
  availability: string;
  email: string;
  siteUrl: string;
  language: string;
  social: {
    linkedin?: string;
    github?: string;
    x?: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  experience: ExperienceItem[];
  skills: SkillGroup[];
  leadership: LeadershipItem[];
  education: EducationItem[];
  courses: CourseItem[];
  languages: LanguageItem[];
}

/**
 * Fuente única de verdad para el sitio, los metadatos SEO, el esquema JSON-LD
 * y el archivo /llms.txt (GEO).
 */
export const profile: ProfileData = {
  name: 'Giovanny Alberto Badillo Morales',
  shortName: 'Giovanny Badillo',
  headline: 'Desarrollador Full Stack apoyado con IA · JavaScript / TypeScript · React · Vue · Node.js',
  tagline: 'Construyendo aplicaciones web escalables, seguras y mantenibles con especificaciones y pruebas como contrato.',
  bio: 'Desarrollador Full Stack apoyado con IA, con más de cuatro años de experiencia en el ecosistema JavaScript y TypeScript (React, Vue y Node.js), construyendo aplicaciones web con foco en calidad, rendimiento y seguridad. En productos financieros, plataformas SaaS y soluciones geoespaciales he unido ejecución técnica integral con liderazgo de equipos frontend, coordinación directa con producto y autonomía sobre el ciclo de entrega. Mi base en Diseño Industrial aporta criterio de usabilidad, y trabajo con especificaciones y pruebas automatizadas para entregar software confiable y mantenible.',
  location: 'Bogotá, Colombia · Remoto',
  availability: 'Disponible para nuevos retos y liderazgo técnico',
  email: 'giovannybm@gmail.com',
  siteUrl: 'https://giobadillo.dev',
  language: 'es',
  social: {
    linkedin: 'https://linkedin.com/in/giovannybadillo',
    github: 'https://github.com/giovannybm',
  },
  seo: {
    title: 'Giovanny Badillo — Desarrollador Full Stack apoyado con IA | Experiencia',
    description:
      'Trayectoria profesional de Giovanny Alberto Badillo Morales: más de 4 años desarrollando aplicaciones Full Stack con React, Vue, TypeScript, Node.js, arquitectura GIS, fintech y flujos asistidos por IA.',
    keywords: [
      'Giovanny Badillo',
      'Giovanny Alberto Badillo Morales',
      'Desarrollador Full Stack',
      'Desarrollador Full Stack apoyado con IA',
      'TypeScript',
      'React',
      'Next.js',
      'Vue.js',
      'Node.js',
      'Spec-Driven Development',
      'Fintech',
      'PostgreSQL',
      'Bogotá Colombia',
    ],
  },
  experience: [
    {
      id: 'quick-help-smartquick-2026',
      role: 'Desarrollador Frontend IA',
      company: 'Quick Help / Smartquick',
      location: 'Bogotá · Remoto',
      startDate: '2026-03',
      endDate: '2026-09',
      periodLabel: 'Mar 2026 — Sep 2026',
      summary:
        'Liderazgo de modernización arquitectónica y migración de aplicación empresarial en producción de Vue 2 a React con TypeScript aplicando Spec-Driven Development e IA.',
      highlights: [
        'Modernización y entrega acelerada: lideré la migración de Vue 2 a React con TypeScript aplicando Spec-Driven Development (SDD) e IA (Engram, CodeGraph), reduciendo un estimado de 1 año a 6 semanas sin detener el sistema legacy.',
        'Calidad guiada por contrato: definí pruebas unitarias y de integración (Jest, Vitest) desde la especificación como barrera de control del código generado, junto con pruebas E2E en flujos críticos que respaldaron la documentación.',
        'Rendimiento y manejo de datos: optimicé carga y consumo de memoria migrando la capa geoespacial de Leaflet a MapLibre, refactorizando grillas masivas e integrando caché reactiva con TanStack Query y React Router.',
        'Seguridad aplicada (SecOps): fortalecí accesos y sesiones críticas migrando tokens de localStorage a cookies seguras (HttpOnly) e implementando validación OTP.',
      ],
      technologies: [
        'React',
        'Vue 2',
        'TypeScript',
        'MapLibre',
        'TanStack Query',
        'React Router',
        'Jest',
        'Vitest',
        'Testing E2E',
        'SDD',
        'Engram',
        'CodeGraph',
        'Docker',
      ],
    },
    {
      id: 'hanoit-2025',
      role: 'Desarrollador Fullstack',
      company: 'HanoIT',
      location: 'Miami / Bogotá · Remoto',
      startDate: '2025-09',
      endDate: '2026-02',
      periodLabel: 'Sep 2025 — Feb 2026',
      summary:
        'Desarrollo integral de un marketplace SaaS por suscripción, librerías de widgets GIS a medida y automatización de publicación en la nube.',
      highlights: [
        'Autonomía en producto SaaS: desarrollé un marketplace por suscripción con pagos recurrentes en Stripe y backend en Strapi (Node.js), además de una API de licencias con descarga dinámica del núcleo para proteger el producto.',
        'Arquitectura modular y GIS: lideré el desarrollo de widgets para ArcGIS Experience Builder con librerías reutilizables bajo Atomic Design, integrando React, TypeScript y PostgreSQL/PostGIS.',
        'Automatización y adopción: implementé un pipeline de CI/CD con AWS S3 y notificaciones automáticas de nuevas versiones, y centralicé documentación técnica interactiva en BookStack.',
        'Iniciativa técnica con IA: impulsé el desarrollo asistido por IA con Cursor IDE bajo reglas técnicas e historias de usuario para sostener la consistencia del código.',
      ],
      technologies: [
        'React',
        'TypeScript',
        'Node.js',
        'Strapi',
        'Stripe',
        'ArcGIS Experience Builder',
        'PostgreSQL',
        'PostGIS',
        'Atomic Design',
        'AWS S3',
        'CI/CD',
        'Docker',
        'BookStack',
        'Cursor',
      ],
    },
    {
      id: 'novopayment-2023',
      role: 'Analista Senior de Desarrollo Web',
      company: 'Novopayment S.A.S.',
      location: 'Bogotá · Remoto',
      startDate: '2023-03',
      endDate: '2025-03',
      periodLabel: 'Mar 2023 — Mar 2025',
      summary:
        'Liderazgo frontend e integración de billeteras digitales PWA de alta concurrencia para banca digital y fintech bajo estándares OWASP.',
      highlights: [
        'Liderazgo frontend en fintech: lideré el desarrollo de billeteras digitales PWA con React, Next.js y TypeScript, cubriendo el ciclo completo de transacciones financieras (Cash-in y Cash-out).',
        'Criterio UX y cumplimiento: diseñé flujos de onboarding integrando Experian KYC, equilibrando baja fricción para el usuario con estándares de seguridad bancaria y lineamientos OWASP.',
        'Sincronización en tiempo real: desarrollé una arquitectura cross-device con Socket.io y Redis para completar capturas biométricas vía código QR en móvil y retomar automáticamente el flujo en PC.',
        'Integridad transaccional: implementé validación OTP y gestión segura de estado con tokens criptográficos JWE, JWS y JWT junto con AWS Cognito en billeteras digitales y backoffices.',
      ],
      technologies: [
        'React',
        'Next.js',
        'TypeScript',
        'PWA',
        'Socket.io',
        'AWS Cognito',
        'Experian KYC',
        'Redis',
        'Docker',
        'Tailwind CSS',
        'TanStack Query',
        'OWASP',
        'JWE/JWS/JWT',
      ],
    },
    {
      id: 'quick-help-2021',
      role: 'Desarrollador Frontend',
      company: 'Quick Help S.A.S.',
      location: 'Bogotá · Remoto',
      startDate: '2021-09',
      endDate: '2023-01',
      periodLabel: 'Sep 2021 — Ene 2023',
      summary:
        'Dirección del equipo frontend en Vue.js, coordinación con producto, mantenimiento de microservicios en Node.js y visualización operativa en tiempo real.',
      highlights: [
        'Liderazgo y coordinación con producto: dirigí el equipo frontend en Vue.js junto con producto, planificando entregas y gestionando asignación, seguimiento y revisión de resultados en Jira.',
        'Alineación interdisciplinaria: acordé contratos de API con el equipo de backend e impulsé mejoras continuas enfocadas en rendimiento, Clean Code y experiencia de usuario.',
        'Confiabilidad operativa: gestioné el mantenimiento evolutivo de microservicios críticos en Node.js desplegados sobre AWS EC2 en Linux.',
        'Visibilidad para el negocio: construí un tablero de indicadores de operación con ECharts y Socket.io actualizado en tiempo casi real para el seguimiento continuo del servicio.',
      ],
      technologies: [
        'Vue.js',
        'React',
        'Node.js',
        'ECharts',
        'Socket.io',
        'Docker',
        'AWS EC2',
        'Tailwind CSS',
        'APIs REST',
        'Jira',
      ],
    },
  ],
  skills: [
    {
      category: 'Frontend',
      description: 'Interfaces reactivas, accesibles, sistemas de diseño y aplicaciones PWA de alto rendimiento.',
      items: ['React', 'Next.js', 'Vue 3', 'Pinia', 'Nuxt.js', 'TypeScript', 'Tailwind CSS', 'SASS'],
    },
    {
      category: 'Backend y APIs',
      description: 'Servicios modulares, contratos REST claros y comunicación en tiempo real.',
      items: ['Node.js', 'Express', 'Nest', 'Strapi', 'APIs REST', 'Microservicios', 'Socket.io'],
    },
    {
      category: 'Datos y caché',
      description: 'Modelado relacional, datos geoespaciales y caché transaccional de baja latencia.',
      items: ['PostgreSQL', 'PostGIS', 'MongoDB', 'Redis'],
    },
    {
      category: 'Cloud e infraestructura',
      description: 'Contenerización, despliegue continuo y operación en entornos Linux y AWS.',
      items: ['Docker', 'AWS (S3, EC2, Cognito)', 'CI/CD', 'Git', 'Linux Shell'],
    },
    {
      category: 'Calidad y seguridad',
      description: 'Pruebas automatizadas como contrato técnico y cumplimiento de estándares OWASP.',
      items: ['Jest', 'Vitest', 'Pruebas E2E', 'SonarQube', 'OWASP', 'JWT / JWE / JWS', 'Cookies HttpOnly', 'OTP'],
    },
    {
      category: 'Desarrollo asistido por IA',
      description: 'Flujos estructurados guiados por especificaciones para acelerar entregas sin sacrificar calidad.',
      items: ['Spec-Driven Development (SDD)', 'Cursor', 'Engram', 'CodeGraph', 'Pruebas como contrato'],
    },
  ],
  leadership: [
    {
      title: 'Liderazgo técnico y coordinación',
      description: 'Dirección de equipos frontend, planificación con producto y definición de contratos técnicos con backend.',
    },
    {
      title: 'Autogestión y criterio de producto',
      description: 'Responsabilidad integral sobre las entregas, foco en usabilidad y equilibrio entre calidad y alcance.',
    },
    {
      title: 'Colaboración ágil',
      description: 'Trabajo multidisciplinario bajo Scrum, revisión de entregables y documentación clara para equipos y clientes.',
    },
    {
      title: 'Adaptabilidad y aprendizaje continuo',
      description: 'Adopción temprana de nuevas arquitecturas y flujos con IA, con criterio para abordar retos diversos.',
    },
  ],
  education: [
    {
      degree: 'Diseñador Industrial',
      institution: 'Universidad Industrial de Santander',
      location: 'Bucaramanga, Colombia',
      period: 'Marzo 2020',
      details: 'Base sólida en pensamiento de diseño, usabilidad, estética y diseño centrado en el usuario aplicada al desarrollo de software.',
    },
  ],
  courses: [
    { name: 'Databases and SQL for Data Science with Python', provider: 'Coursera', year: '2023' },
    { name: 'JavaScript (Intermediate)', provider: 'HackerRank', year: '2023' },
    { name: 'Curso Práctico de React JS 2019', provider: 'Platzi', year: '2021' },
    { name: 'Frontend Developer 2019', provider: 'Platzi', year: '2021' },
    { name: 'Curso Profesional de WordPress', provider: 'Platzi', year: '2021' },
    { name: 'Diseño de interfaz (UI) esencial', provider: 'LinkedIn Learning', year: '2020' },
  ],
  languages: [
    { name: 'Español', level: 'Nativo', note: 'Lengua materna' },
    { name: 'Inglés', level: 'A2', note: 'En curso · Formación continua' },
  ],
};
