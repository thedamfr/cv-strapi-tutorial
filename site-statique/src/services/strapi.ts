const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

interface StrapiMedia {
  id: number;
  url: string;
  alternativeText?: string;
  width: number;
  height: number;
  formats?: {
    thumbnail?: { url: string };
    small?: { url: string };
    medium?: { url: string };
    large?: { url: string };
  };
}

interface SkillItem {
  id: number;
  name: string;
  level?: string;
}

interface SkillCategory {
  id: number;
  name: string;
  items?: SkillItem[];
}

interface Experience {
  id: number;
  company: string;
  role: string;
  period: string;
  description?: string;
}

interface Education {
  id: number;
  institution: string;
  degree: string;
  period: string;
  description?: string;
}

interface ProjectItem {
  id: number;
  name: string;
  description?: string;
}

interface ProjectCategory {
  id: number;
  name: string;
  items?: ProjectItem[];
}

interface StrapiResume {
  data: {
    id: number;
    documentId: string;
    avatar?: StrapiMedia;
    fullName?: string;
    jobTitle?: string;
    location?: string;
    about?: string;
    skills?: SkillCategory[];
    experiences?: Experience[];
    education?: Education[];
    projects?: ProjectCategory[];
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
  };
}

/**
 * Récupère les données du resume depuis Strapi
 */
export async function fetchResumeFromStrapi(): Promise<StrapiResume | null> {
  try {
    const params = new URLSearchParams({
      'populate[0]': 'avatar',
      'populate[1]': 'skills.items',
      'populate[2]': 'experiences',
      'populate[3]': 'education',
      'populate[4]': 'projects.items',
    });
    
    const res = await fetch(`${STRAPI_URL}/api/resume?${params.toString()}`, {
      next: { revalidate: 60 }, // Revalidate toutes les 60 secondes
    });

    if (!res.ok) {
      console.warn('Failed to fetch resume from Strapi:', res.statusText);
      return null;
    }
    
    return res.json();
  } catch (error) {
    console.error('Error fetching resume from Strapi:', error);
    return null;
  }
}

/**
 * Construit l'URL complète pour l'avatar
 */
export function buildAvatarUrl(avatarUrl: string): string {
  if (avatarUrl.startsWith('/')) {
    return `${STRAPI_URL}${avatarUrl}`;
  }
  return avatarUrl;
}
