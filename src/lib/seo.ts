import type { ProfileData } from '../data/profile';

export function buildProfileJsonLd(profile: ProfileData, canonicalUrl: string) {
  const baseUrl = canonicalUrl.replace(/\/$/, '');
  const sameAs = Object.values(profile.social).filter((url): url is string => Boolean(url));
  const allSkills = Array.from(new Set(profile.skills.flatMap((group) => group.items)));
  const currentRole = profile.experience.find((item) => !item.endDate);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${baseUrl}/#website`,
        url: `${baseUrl}/`,
        name: profile.shortName,
        description: profile.seo.description,
        inLanguage: profile.language,
      },
      {
        '@type': 'ProfilePage',
        '@id': `${baseUrl}/#profilepage`,
        url: `${baseUrl}/`,
        name: profile.seo.title,
        description: profile.seo.description,
        inLanguage: profile.language,
        isPartOf: { '@id': `${baseUrl}/#website` },
        mainEntity: { '@id': `${baseUrl}/#person` },
      },
      {
        '@type': 'Person',
        '@id': `${baseUrl}/#person`,
        name: profile.name,
        alternateName: profile.shortName,
        jobTitle: profile.headline,
        description: profile.bio,
        url: `${baseUrl}/`,
        image: `${baseUrl}/images/giovanny-profile.webp`,
        email: `mailto:${profile.email}`,
        sameAs,
        knowsAbout: allSkills,
        knowsLanguage: profile.languages.map((lang) => `${lang.name} (${lang.level})`),
        ...(currentRole
          ? {
              worksFor: {
                '@type': 'Organization',
                name: currentRole.company,
                ...(currentRole.companyUrl ? { url: currentRole.companyUrl } : {}),
              },
            }
          : {}),
        alumniOf: profile.education.map((edu) => ({
          '@type': 'EducationalOrganization',
          name: edu.institution,
        })),
      },
    ],
  };
}
