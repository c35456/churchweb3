import { fetchStrapiData } from './strapi';

export async function getHomepage() {
  const data = await fetchStrapiData<{
    heroHeader?: string;
    heroText?: string;
    heroImages?: Array<{ url: string }> | null;
  }>('/homepage?populate=*');

  // Debug logging
  if (process.env.NODE_ENV === 'development') {
    console.log('🔍 Homepage API Response:', {
      hasData: !!data,
      heroHeader: data?.heroHeader || 'empty',
      heroText: data?.heroText ? data.heroText.substring(0, 50) + '...' : 'empty',
      heroImagesCount: Array.isArray(data?.heroImages) ? data.heroImages.length : 'null/not array',
    });
  }

  if (!data) {
    return {
      heroHeader: '',
      heroText: '',
      heroImages: [],
    };
  }

  // Transform heroImages from Strapi media objects to URL strings
  // Handle null or empty heroImages - return empty array early
  if (!data.heroImages || (Array.isArray(data.heroImages) && data.heroImages.length === 0)) {
    return {
      heroHeader: data.heroHeader || '',
      heroText: data.heroText || '',
      heroImages: [],
    };
  }
  
  const heroImages = (data.heroImages || []).map((img: any) => {
    if (!img) return '';
    if (typeof img === 'string') {
      const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
      return img.startsWith('http') ? img : (img.startsWith('/uploads/') ? `${strapiUrl}${img}` : `${strapiUrl}/uploads/${img}`);
    }
    // Handle Strapi v5 media object structure
    // Media objects have url property directly, or nested in formats
    let url = '';
    if (img.url) {
      url = img.url;
    } else if (img.data?.attributes?.url) {
      url = img.data.attributes.url;
    } else if (img.attributes?.url) {
      url = img.attributes.url;
    }
    
    if (!url) return '';
    // Ensure URL starts with /uploads/ if it's a relative path
    if (!url.startsWith('http') && !url.startsWith('/uploads/')) {
      url = `/uploads/${url}`;
    }
    // Prepend Strapi base URL if it's a relative path
    // Use environment variable or default to localhost:1337
    const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
    if (url.startsWith('/uploads/') && !url.startsWith('http')) {
      url = `${strapiUrl}${url}`;
    }
    return url;
  }).filter(Boolean);

  return {
    heroHeader: data.heroHeader || '',
    heroText: data.heroText || '',
    heroImages,
  };
}

