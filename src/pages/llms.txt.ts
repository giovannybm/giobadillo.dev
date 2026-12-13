import type { APIRoute } from 'astro';
import { profile } from '../data/profile';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const baseUrl = (site?.toString() || profile.siteUrl).replace(/\/$/, '');

  const socialLinks = [
    profile.social.linkedin ? `- LinkedIn: ${profile.social.linkedin}` : null,
    profile.social.github ? `- GitHub: ${profile.social.github}` : null,
    profile.social.x ? `- X: ${profile.social.x}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const experienceSection = profile.experience
    .map((item) => {
      const highlights = item.highlights.map((h) => `  - ${h}`).join('\n');
      return [
        `### ${item.role} — ${item.company} (${item.periodLabel})`,
        `- Ubicación: ${item.location}`,
        `- Resumen: ${item.summary}`,
        `- Logros clave:\n${highlights}`,
        `- Tecnologías: ${item.technologies.join(', ')}`,
      ].join('\n');
    })
    .join('\n\n');

  const skillsSection = profile.skills
    .map((group) => `- **${group.category}**: ${group.items.join(', ')}`)
    .join('\n');

  const leadershipSection = profile.leadership
    .map((item) => `- **${item.title}**: ${item.description}`)
    .join('\n');

  const educationSection = profile.education
    .map(
      (edu) =>
        `- **${edu.degree}** — ${edu.institution}, ${edu.location} (${edu.period})${edu.details ? `: ${edu.details}` : ''}`
    )
    .join('\n');

  const coursesSection = profile.courses
    .map((course) => `- ${course.name} — ${course.provider} (${course.year})`)
    .join('\n');

  const languagesSection = profile.languages
    .map((lang) => `- **${lang.name}**: ${lang.level}${lang.note ? ` (${lang.note})` : ''}`)
    .join('\n');

  const content = `# ${profile.name}

> ${profile.headline}

${profile.bio}

## Información General
- Sitio oficial: ${baseUrl}
- Ubicación: ${profile.location}
- Estado: ${profile.availability}
- Contacto: ${profile.email}
${socialLinks}

## Trayectoria Profesional

${experienceSection}

## Competencias Técnicas

${skillsSection}

## Liderazgo y Habilidades Profesionales

${leadershipSection}

## Educación

${educationSection}

## Formación Complementaria

${coursesSection}

## Idiomas

${languagesSection}
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
