import { readJsonFile } from './content';

export interface SiteSettings {
  churchName: string;
  tagline: string;
  serviceTime: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  goldAccent: string;
  logo: string;
  showChurchNameInNavbar: boolean;
  churchOffice: string;
  showChurchOffice: boolean;
  meetingLocation: string;
  showMeetingLocation: boolean;
  phone: string;
  email: string;
  social: {
    facebook: string;
    showFacebook: boolean;
    instagram: string;
    showInstagram: boolean;
    youtube: string;
    showYouTube: boolean;
  };
  metadata: {
    title: string;
    description: string;
    keywords: string;
    author?: string;
    robots?: string;
    ogType?: string;
    ogImage?: string;
    twitterCard?: string;
  };
  footerNavigation: Array<{ label: string; href: string }>;
  footerResources: Array<{ label: string; href: string }>;
  contactFormUrl: string;
  sermonsUrl: string;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    return readJsonFile<SiteSettings>('settings/site.json');
  } catch (error) {
    console.error('Error reading site settings:', error);
    // Fallback to default settings
    return {
      churchName: 'Grace Community Church',
      tagline: 'Making and Maturing Disciples of Jesus Christ',
      serviceTime: 'Sunday 10:00 AM',
      primaryColor: '#455560',
      secondaryColor: '#5D87A1',
      accentColor: '#A17D5D',
      goldAccent: '#D4AF37',
      logo: '',
      showChurchNameInNavbar: false,
      churchOffice: '',
      showChurchOffice: true,
      meetingLocation: '',
      showMeetingLocation: true,
      phone: '',
      email: '',
      social: {
        facebook: '',
        showFacebook: false,
        instagram: '',
        showInstagram: false,
        youtube: '',
        showYouTube: false,
      },
      metadata: {
        title: 'Church Website',
        description: '',
        keywords: '',
        author: '',
        robots: 'index, follow',
        ogType: 'website',
        ogImage: '',
        twitterCard: 'summary_large_image',
      },
      footerNavigation: [],
      footerResources: [],
      contactFormUrl: '',
      sermonsUrl: '',
    };
  }
}

