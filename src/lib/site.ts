import { readJsonFile } from './content';

export async function getSiteSettings() {
  try {
    return readJsonFile('settings/site.json');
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
      },
      footerNavigation: [],
      footerResources: [],
      contactFormUrl: '',
      sermonsUrl: '',
    };
  }
}

