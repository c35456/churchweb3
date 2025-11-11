const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

export async function fetchStrapiData<T>(endpoint: string): Promise<T | null> {
  const response = await fetch(`${STRAPI_URL}/api${endpoint}`, {
    next: { revalidate: 0 }, // Disable caching for now to see fresh data
    cache: 'no-store', // Force fresh fetch
  });
  
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(`Strapi API endpoint not found: ${endpoint}. Please configure API permissions in Strapi Admin → Settings → Users & Permissions → Roles → Public`);
    }
    throw new Error(`Failed to fetch ${endpoint}: ${response.status} ${response.statusText}`);
  }
  
  const data = await response.json();
  return data.data || data;
}

export async function getSiteSettings() {
  const data = await fetchStrapiData<{
    churchName: string;
    tagline: string;
    serviceTime: string;
    heroText: string;
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
    logo: string | { url: string } | null;
    heroBg: string | { url: string } | null;
    showChurchNameInNavbar: boolean;
    churchOffice: string;
    showChurchOffice: boolean;
    meetingLocation: string;
    showMeetingLocation: boolean;
    phone: string;
    email: string;
    facebook: string;
    showFacebook: boolean;
    instagram: string;
    showInstagram: boolean;
    youtube: string;
    showYouTube: boolean;
    metadataTitle: string;
    metadataDescription: string;
    metadataKeywords: string;
    about: string;
    beliefsIntro: string;
    beliefsCharacteristics: string[];
    beliefsAdditionalInfo: string;
    statementOfFaithIntro: string;
    statementOfFaithQuote: string;
    connectIntro: string;
    connectGenuineRelationships: string;
    connectOpportunitiesTitle: string;
    connectOpportunitiesDescription: string;
    connectCareGroupsTitle: string;
    connectCareGroupsDescription: string;
    connectChildrenTitle: string;
    connectChildrenDescription: string;
    connectYouthTitle: string;
    connectYouthDescription: string;
    connectBridgeCourseTitle: string;
    connectBridgeCourseDescription: string;
    connectMensWomensMinistryTitle: string;
    connectMensWomensMinistryDescription: string;
    visitWhatToExpectIntro: string;
    visitSundayWorshipTitle: string;
    visitSundayWorshipDescription: string;
    visitAtGatheringTitle: string;
    visitAtGatheringIntro: string;
    visitAtGatheringPoints: string[];
    visitWhatToWear: string;
    visitKidsWelcome: string;
    visitContactMessage: string;
    heroImages: Array<{ url: string }> | null;
    footerNavigation: Array<{ label: string; href: string }> | null;
    footerResources: Array<{ label: string; href: string }> | null;
    contactFormUrl: string;
    sermonsUrl: string;
  }>('/site-setting?populate=*');
  
  if (!data) {
    return {
      churchName: 'Grace Community Church',
      tagline: 'Making and Maturing Disciples of Jesus Christ',
      heroText: 'Welcome\nWhether you\'re a believer seeking a gospel-centered church or exploring faith, we\'re glad you\'re here.',
      primaryColor: '#455560',
      secondaryColor: '#5D87A1',
      accentColor: '#A17D5D',
      logo: '/uploads/1761870400172-grace-community-church.svg',
      heroBg: '/uploads/1761873068234-lightstock_65529_full_user_43226757-scaled.jpg',
      showChurchNameInNavbar: false,
      churchOffice: '144 Allentown Rd, Souderton, PA 18964',
      showChurchOffice: true,
      meetingLocation: 'Dock Mennonite Academy\n144 Allentown Rd, Souderton, PA 18964',
      showMeetingLocation: true,
      phone: '215-799-2212',
      social: {
        facebook: 'https://facebook.com/gracecommunity',
        showFacebook: true,
        instagram: 'https://instagram.com/gracecommunity',
        showInstagram: true,
        youtube: 'https://youtube.com/gracecommunity',
        showYouTube: true,
      },
      metadata: {
        title: 'Grace Community Church - Making and Maturing Disciples of Jesus Christ',
        description: 'Join us at Grace Community Church for worship, fellowship, and growth in faith.',
        keywords: 'church, christian, faith, worship, community',
      },
      heroImages: [],
    };
  }
  
  // Transform Strapi data to match original format
  // Handle logo - Strapi v5 media structure
  let logoUrl = '';
  if (data.logo) {
    if (typeof data.logo === 'string') {
      logoUrl = data.logo.startsWith('http') ? data.logo : (data.logo.startsWith('/uploads/') ? data.logo : `/uploads/${data.logo}`);
    } else if (data.logo.data) {
      // Strapi v5 structure: logo.data.attributes.url
      const url = data.logo.data.attributes?.url || data.logo.data?.url || '';
      if (url) {
        const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
        logoUrl = url.startsWith('http') ? url : (url.startsWith('/uploads/') ? `${strapiUrl}${url}` : `${strapiUrl}/uploads/${url}`);
      }
    } else if (data.logo.attributes) {
      // Alternative Strapi v5 structure: logo.attributes.url
      const url = data.logo.attributes?.url || '';
      if (url) {
        const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
        logoUrl = url.startsWith('http') ? url : (url.startsWith('/uploads/') ? `${strapiUrl}${url}` : `${strapiUrl}/uploads/${url}`);
      }
    } else if (data.logo.url) {
      // Direct url property
      const url = data.logo.url;
      const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
      logoUrl = url.startsWith('http') ? url : (url.startsWith('/uploads/') ? `${strapiUrl}${url}` : `${strapiUrl}/uploads/${url}`);
    }
  }
  
  return {
    churchName: data.churchName || '',
    tagline: data.tagline || '',
    serviceTime: data.serviceTime || '',
    heroText: data.heroText || '',
    primaryColor: data.primaryColor || '#455560',
    secondaryColor: data.secondaryColor || '#5D87A1',
    accentColor: data.accentColor || '#A17D5D',
    logo: logoUrl,
    heroBg: data.heroBg ? (typeof data.heroBg === 'string' ? (data.heroBg.startsWith('http') ? data.heroBg : (data.heroBg.startsWith('/uploads/') ? data.heroBg : `/uploads/${data.heroBg}`)) : (data.heroBg.url ? (data.heroBg.url.startsWith('http') ? data.heroBg.url : (data.heroBg.url.startsWith('/uploads/') ? data.heroBg.url : `/uploads/${data.heroBg.url}`)) : '')) : '',
    showChurchNameInNavbar: data.showChurchNameInNavbar || false,
    churchOffice: data.churchOffice || '',
    showChurchOffice: data.showChurchOffice ?? true,
    meetingLocation: data.meetingLocation || '',
    showMeetingLocation: data.showMeetingLocation ?? true,
    phone: data.phone || '',
    email: data.email || '',
    social: {
      facebook: data.facebook || '',
      showFacebook: data.showFacebook ?? true,
      instagram: data.instagram || '',
      showInstagram: data.showInstagram ?? true,
      youtube: data.youtube || '',
      showYouTube: data.showYouTube ?? true,
    },
    metadata: {
      title: data.metadataTitle || '',
      description: data.metadataDescription || '',
      keywords: data.metadataKeywords || '',
      ogImage: '',
      ogType: 'website',
      twitterCard: 'summary_large_image',
      author: data.churchName || '',
      robots: 'index, follow',
    },
    about: data.about || '',
    beliefs: {
      whatWeBelieve: {
        intro: data.beliefsIntro || '',
        characteristics: data.beliefsCharacteristics || [],
        additionalInfo: data.beliefsAdditionalInfo || '',
      },
      statementOfFaith: {
        intro: data.statementOfFaithIntro || '',
        quote: data.statementOfFaithQuote || '',
      },
    },
    sermons: {
      heroImage: '',
      fullLibraryUrl: '',
      spotifyUrl: '',
      applePodcastsUrl: '',
    },
    connect: {
      heroImage: '',
      communityImage: '',
      intro: data.connectIntro || '',
      genuineRelationships: data.connectGenuineRelationships || '',
      opportunities: {
        title: data.connectOpportunitiesTitle || '',
        description: data.connectOpportunitiesDescription || '',
      },
      careGroups: {
        title: data.connectCareGroupsTitle || '',
        description: data.connectCareGroupsDescription || '',
      },
      children: {
        title: data.connectChildrenTitle || '',
        description: data.connectChildrenDescription || '',
      },
      youth: {
        title: data.connectYouthTitle || '',
        description: data.connectYouthDescription || '',
      },
      bridgeCourse: {
        title: data.connectBridgeCourseTitle || '',
        description: data.connectBridgeCourseDescription || '',
      },
      mensWomensMinistry: {
        title: data.connectMensWomensMinistryTitle || '',
        description: data.connectMensWomensMinistryDescription || '',
      },
    },
    visit: {
      photo: '',
      whatToExpect: {
        intro: data.visitWhatToExpectIntro || '',
        sundayWorship: {
          title: data.visitSundayWorshipTitle || '',
          description: data.visitSundayWorshipDescription || '',
        },
        atGathering: {
          title: data.visitAtGatheringTitle || '',
          intro: data.visitAtGatheringIntro || '',
          points: data.visitAtGatheringPoints || [],
        },
      },
      quickInfo: {
        whatToWear: data.visitWhatToWear || '',
        kidsWelcome: data.visitKidsWelcome || '',
      },
      contactMessage: data.visitContactMessage || '',
    },
    heroImages: (data.heroImages || []).map((img: any) => {
      if (!img) return '';
      if (typeof img === 'string') {
        return img.startsWith('http') ? img : (img.startsWith('/uploads/') ? img : `/uploads/${img}`);
      }
      // Handle Strapi media object structure
      const url = img.url || img.data?.attributes?.url || '';
      if (!url) return '';
      return url.startsWith('http') ? url : (url.startsWith('/uploads/') ? url : `/uploads/${url}`);
    }).filter(Boolean),
    footerNavigation: (() => {
      // Handle component data from Strapi
      if (!data.footerNavigation) return null;
      if (Array.isArray(data.footerNavigation)) {
        // Components are returned as arrays of objects with label and href
        return data.footerNavigation.map((item: any) => ({
          label: item.label || item.Label || '',
          href: item.href || item.Href || '',
        })).filter((item: any) => item.label && item.href);
      }
      // Fallback for JSON format
      if (typeof data.footerNavigation === 'string') {
        try {
          return JSON.parse(data.footerNavigation);
        } catch {
          return null;
        }
      }
      return data.footerNavigation;
    })(),
    footerResources: (() => {
      // Handle component data from Strapi
      if (!data.footerResources) return null;
      if (Array.isArray(data.footerResources)) {
        // Components are returned as arrays of objects with label and href
        return data.footerResources.map((item: any) => ({
          label: item.label || item.Label || '',
          href: item.href || item.Href || '',
        })).filter((item: any) => item.label && item.href);
      }
      // Fallback for JSON format
      if (typeof data.footerResources === 'string') {
        try {
          return JSON.parse(data.footerResources);
        } catch {
          return null;
        }
      }
      return data.footerResources;
    })(),
    contactFormUrl: data.contactFormUrl || '',
    sermonsUrl: data.sermonsUrl || '',
  };
}

export async function getPageContent(pageSlug: string) {
  // Try to fetch with heroImage populate first, but fallback to basic query if it fails
  let data: any;
  try {
    data = await fetchStrapiData<{
      slug: string;
      title: string;
      blocks: any[];
      heroImage?: any;
      beliefsContent?: any;
      connectContent?: any;
      visitContent?: any;
      sermonsContent?: any;
    }>(`/pages?filters[slug][$eq]=${pageSlug}&populate=heroImage`);
  } catch (error: any) {
    // If populate fails (e.g., field doesn't exist), try without populate
    if (error.message?.includes('400') || error.message?.includes('Bad Request')) {
      try {
        data = await fetchStrapiData<{
          slug: string;
          title: string;
          blocks: any[];
          heroImage?: any;
          beliefsContent?: any;
          connectContent?: any;
          visitContent?: any;
          sermonsContent?: any;
        }>(`/pages?filters[slug][$eq]=${pageSlug}`);
      } catch (fallbackError) {
        console.error(`Error fetching page "${pageSlug}":`, fallbackError);
        data = null;
      }
    } else {
      throw error;
    }
  }
  
  if (!data) {
    return {
      title: '',
      blocks: [],
      heroImage: '',
      beliefsContent: null,
      connectContent: null,
      visitContent: null,
      sermonsContent: null,
    };
  }
  
  // Handle array response
  const page = Array.isArray(data) ? data[0] : data;
  
  if (!page) {
    return {
      title: '',
      blocks: [],
      heroImage: '',
      beliefsContent: null,
      connectContent: null,
      visitContent: null,
      sermonsContent: null,
    };
  }
  
  // Debug logging for beliefs page
  if (pageSlug === 'beliefs') {
    console.log(`[getPageContent] Raw page data:`, {
      hasPage: !!page,
      pageKeys: page ? Object.keys(page) : [],
      rawBlocks: page?.blocks,
      blocksType: typeof page?.blocks,
      blocksIsArray: Array.isArray(page?.blocks),
      blocksLength: Array.isArray(page?.blocks) ? page?.blocks.length : 'not array',
    });
  }
  
  // Handle heroImage - Strapi v5 media structure
  let heroImageUrl = '';
  if (page.heroImage) {
    if (typeof page.heroImage === 'string') {
      heroImageUrl = page.heroImage.startsWith('http') ? page.heroImage : `/uploads/${page.heroImage}`;
    } else if (page.heroImage.data) {
      // Strapi v5 structure: heroImage.data.attributes.url
      const url = page.heroImage.data.attributes?.url || page.heroImage.data?.url || '';
      if (url) {
        const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
        heroImageUrl = url.startsWith('http') ? url : (url.startsWith('/uploads/') ? `${strapiUrl}${url}` : `${strapiUrl}/uploads/${url}`);
      }
    } else if (page.heroImage.attributes) {
      // Alternative Strapi v5 structure: heroImage.attributes.url
      const url = page.heroImage.attributes?.url || '';
      if (url) {
        const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
        heroImageUrl = url.startsWith('http') ? url : (url.startsWith('/uploads/') ? `${strapiUrl}${url}` : `${strapiUrl}/uploads/${url}`);
      }
    } else if (page.heroImage.url) {
      // Direct url property
      const url = page.heroImage.url;
      const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
      heroImageUrl = url.startsWith('http') ? url : (url.startsWith('/uploads/') ? `${strapiUrl}${url}` : `${strapiUrl}/uploads/${url}`);
    }
  }
  
  // Process blocks to fix image URLs
  // Handle blocks - they might be a JSON string or already parsed
  let blocks = page.blocks || [];
  if (typeof blocks === 'string') {
    try {
      blocks = JSON.parse(blocks);
    } catch (e) {
      console.error(`Error parsing blocks JSON for page "${pageSlug}":`, e);
      blocks = [];
    }
  }
  
  const processedBlocks = (Array.isArray(blocks) ? blocks : []).map((block: any) => {
    if (block.type === 'image' && block.url) {
      // Convert Strapi upload path to Next.js public path
      if (block.url.startsWith('/uploads/')) {
        block.url = block.url;
      } else if (block.url.startsWith('http')) {
        // Already a full URL, keep as is
      } else {
        // Assume it's a Strapi media path
        block.url = `/uploads/${block.url}`;
      }
    }
    return block;
  });
  
  // Debug logging for beliefs page
  if (pageSlug === 'beliefs') {
    console.log(`[getPageContent] Beliefs page blocks:`, {
      rawBlocks: page.blocks,
      parsedBlocks: processedBlocks,
      blockCount: processedBlocks.length,
      hasStatementOfFaith: processedBlocks.some((b: any) => b.id === 'statement-of-faith'),
    });
  }
  
  return {
    title: page.title || '',
    blocks: processedBlocks,
    heroImage: heroImageUrl,
    beliefsContent: page.beliefsContent || null,
    connectContent: page.connectContent || null,
    visitContent: page.visitContent || null,
    sermonsContent: page.sermonsContent || null,
  };
}

export async function getLeaders() {
  const data = await fetchStrapiData<Array<{
    name: string;
    role: string;
    bio: string;
    photo: any;
    order: number;
  }>>('/leaders?populate=photo&sort=order:ASC');
  
  if (!data) return [];
  
  return (Array.isArray(data) ? data : [data]).map(leader => {
    // Handle photo - Strapi v5 media structure
    let photoUrl = '';
    if (leader.photo) {
      if (typeof leader.photo === 'string') {
        photoUrl = leader.photo.startsWith('http') ? leader.photo : `/uploads/${leader.photo}`;
      } else if (leader.photo.data) {
        // Strapi v5 structure: photo.data.attributes.url
        const url = leader.photo.data.attributes?.url || leader.photo.data?.url || '';
        if (url) {
          const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
          photoUrl = url.startsWith('http') ? url : (url.startsWith('/uploads/') ? `${strapiUrl}${url}` : `${strapiUrl}/uploads/${url}`);
        }
      } else if (leader.photo.attributes) {
        // Alternative Strapi v5 structure: photo.attributes.url
        const url = leader.photo.attributes?.url || '';
        if (url) {
          const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
          photoUrl = url.startsWith('http') ? url : (url.startsWith('/uploads/') ? `${strapiUrl}${url}` : `${strapiUrl}/uploads/${url}`);
        }
      } else if (leader.photo.url) {
        // Direct url property
        const url = leader.photo.url;
        const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
        photoUrl = url.startsWith('http') ? url : (url.startsWith('/uploads/') ? `${strapiUrl}${url}` : `${strapiUrl}/uploads/${url}`);
      }
    }
    
    return {
      name: leader.name || '',
      role: leader.role || '',
      bio: leader.bio || '',
      photo: photoUrl,
    };
  });
}

export async function getSermons() {
  const data = await fetchStrapiData<Array<{
    title: string;
    description: string;
    date: string;
    speaker: string;
    audioUrl: string;
    videoUrl: string;
    image: any;
    featured: boolean;
  }>>('/sermons?populate=image&sort=date:DESC');
  
  if (!data) return [];
  
  return (Array.isArray(data) ? data : [data]).map(sermon => {
    // Handle image - Strapi v5 media structure
    let imageUrl = '';
    if (sermon.image) {
      if (typeof sermon.image === 'string') {
        imageUrl = sermon.image.startsWith('http') ? sermon.image : `/uploads/${sermon.image}`;
      } else if (sermon.image.data) {
        // Strapi v5 structure: image.data.attributes.url
        const url = sermon.image.data.attributes?.url || sermon.image.data?.url || '';
        if (url) {
          const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
          imageUrl = url.startsWith('http') ? url : (url.startsWith('/uploads/') ? `${strapiUrl}${url}` : `${strapiUrl}/uploads/${url}`);
        }
      } else if (sermon.image.attributes) {
        // Alternative Strapi v5 structure: image.attributes.url
        const url = sermon.image.attributes?.url || '';
        if (url) {
          const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
          imageUrl = url.startsWith('http') ? url : (url.startsWith('/uploads/') ? `${strapiUrl}${url}` : `${strapiUrl}/uploads/${url}`);
        }
      } else if (sermon.image.url) {
        // Direct url property
        const url = sermon.image.url;
        const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
        imageUrl = url.startsWith('http') ? url : (url.startsWith('/uploads/') ? `${strapiUrl}${url}` : `${strapiUrl}/uploads/${url}`);
      }
    }
    
    return {
      title: sermon.title || '',
      description: sermon.description || '',
      date: sermon.date || '',
      speaker: sermon.speaker || '',
      audioUrl: sermon.audioUrl || '',
      videoUrl: sermon.videoUrl || '',
      image: imageUrl,
      featured: sermon.featured || false,
    };
  });
}

