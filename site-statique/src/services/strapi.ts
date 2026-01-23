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

interface StrapiResume {
  data: {
    id: number;
    documentId: string;
    avatar?: StrapiMedia;
    fullName?: string;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
  };
}

/**
 * Récupère les données du resume depuis Strapi
 */
export async function getResume(): Promise<StrapiResume | null> {
  try {
    const res = await fetch(`${STRAPI_URL}/api/resume?populate=avatar`, {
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
 * Extrait l'URL de l'avatar depuis les données du resume
 */
export function getAvatarUrl(resume: StrapiResume | null): string | null {
  if (!resume?.data?.avatar) {
    return null;
  }

  const avatarUrl = resume.data.avatar.url;
  
  // Si l'URL est relative, la préfixer avec l'URL Strapi
  if (avatarUrl.startsWith('/')) {
    return `${STRAPI_URL}${avatarUrl}`;
  }

  return avatarUrl;
}

/**
 * Extrait le nom complet depuis les données du resume
 */
export function getFullName(resume: StrapiResume | null): string | null {
  return resume?.data?.fullName || null;
}
