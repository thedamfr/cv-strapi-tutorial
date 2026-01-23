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
export async function fetchResumeFromStrapi(): Promise<StrapiResume | null> {
  try {
    const res = await fetch(`${STRAPI_URL}/api/resume?populate=*`, {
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
