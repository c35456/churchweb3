// Static site data - replaces Strapi CMS
export const siteSettings = {
  churchName: 'Grace Community Church',
  tagline: 'Making and Maturing Disciples of Jesus Christ',
  serviceTime: 'Sunday 10:00 AM',
  heroText: 'Welcome\nWhether you\'re a believer seeking a gospel-centered church or exploring faith, we\'re glad you\'re here.',
  primaryColor: '#455560',
  secondaryColor: '#5D87A1',
  accentColor: '#A17D5D',
  goldAccent: '#D4AF37',
  logo: '/uploads/1761870400172-grace-community-church.svg',
  showChurchNameInNavbar: false,
  churchOffice: '144 Allentown Rd, Souderton, PA 18964',
  showChurchOffice: true,
  meetingLocation: 'Dock Mennonite Academy\n144 Allentown Rd, Souderton, PA 18964',
  showMeetingLocation: true,
  phone: '215-799-2212',
  email: '',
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
    ogImage: '',
    ogType: 'website',
    twitterCard: 'summary_large_image',
    author: 'Grace Community Church',
    robots: 'index, follow',
  },
  footerNavigation: [
    { label: 'Home', href: '/' },
    { label: 'Beliefs', href: '/beliefs' },
    { label: 'Leadership', href: '/leadership' },
    { label: 'How to Connect', href: '/how-to-connect' },
    { label: 'Plan a Visit', href: '/visit' }
  ],
  footerResources: [
    { label: 'Give', href: 'https://gcchurchpa.churchcenter.com/giving' },
    { label: 'Calendar', href: 'https://gcchurchpa.churchcenter.com/calendar?view=list' },
    { label: 'Church Center', href: 'https://gcchurchpa.churchcenter.com/home' }
  ],
  contactFormUrl: 'https://gcchurchpa.churchcenter.com/people/forms/1092103',
  sermonsUrl: 'https://gcchurchpa.churchcenter.com/channels/5927',
};

export const homepage = {
  heroHeader: 'Welcome to Grace Community Church',
  heroText: 'Whether you\'re a believer seeking a gospel-centered church or exploring faith, we\'re glad you\'re here.',
  heroImages: [],
};

export const pages: Record<string, { title: string; blocks: any[] }> = {
  about: {
    title: 'About Us',
    blocks: [
      {
        type: 'text',
        id: 'intro',
        content: '<p>Welcome to our church community. We are dedicated to serving God and our community.</p><p>At Grace Community Church, we believe in making and maturing disciples of Jesus Christ through authentic worship, meaningful relationships, and faithful service.</p>'
      },
      {
        type: 'text',
        id: 'mission',
        content: '<h2>Our Mission</h2><p>To make and mature disciples of Jesus Christ who love God and love others.</p>'
      }
    ]
  },
  beliefs: {
    title: 'Our Beliefs',
    blocks: [
      {
        type: 'text',
        id: 'intro',
        content: '<p>At Grace Community Church, we hold to the core beliefs of the Christian faith as revealed in Scripture.</p>'
      },
      {
        type: 'list',
        id: 'core-beliefs',
        title: 'Core Beliefs',
        items: [
          'The Trinity - one God in three persons: Father, Son, and Holy Spirit',
          'The inspiration and authority of Scripture',
          'The deity of Christ, His virgin birth, sinless life, atoning death, bodily resurrection, and His return',
          'Salvation by grace through faith in Jesus Christ',
          'The church as the body of Christ'
        ]
      }
    ]
  },
  'how-to-connect': {
    title: 'How to Connect',
    blocks: [
      {
        type: 'text',
        id: 'intro',
        content: '<p>There are many ways to get involved and connect with our church community.</p>'
      }
    ]
  },
  visit: {
    title: 'Plan Your Visit',
    blocks: [
      {
        type: 'text',
        id: 'welcome',
        content: '<p>We welcome visitors! Come as you are - you\'ll find a warm, friendly community ready to greet you.</p>'
      }
    ]
  },
  leadership: {
    title: 'Leadership',
    blocks: [
      {
        type: 'text',
        id: 'intro',
        content: '<p>Our leadership team is dedicated to serving our congregation and community with wisdom, integrity, and love.</p>'
      }
    ]
  },
  sermons: {
    title: 'Sermons',
    blocks: [
      {
        type: 'text',
        id: 'intro',
        content: '<p>Browse our library of sermons and teachings.</p>'
      }
    ]
  },
  contact: { 
    title: 'Contact', 
    blocks: [
      {
        type: 'text',
        id: 'intro',
        content: '<p>We\'d love to hear from you. Reach out to us with any questions or to learn more about our church.</p>'
      }
    ]
  },
  events: { 
    title: 'Events', 
    blocks: [
      {
        type: 'text',
        id: 'intro',
        content: '<p>Check out our upcoming events and activities.</p>'
      }
    ]
  },
  give: { 
    title: 'Give', 
    blocks: [
      {
        type: 'text',
        id: 'intro',
        content: '<p>Thank you for your generous support of our ministry.</p>'
      }
    ]
  },
  groups: { 
    title: 'Small Groups', 
    blocks: [
      {
        type: 'text',
        id: 'intro',
        content: '<p>Join one of our small groups to connect with others and grow in faith together.</p>'
      }
    ]
  },
  ministries: { 
    title: 'Ministries', 
    blocks: [
      {
        type: 'text',
        id: 'intro',
        content: '<p>Discover the various ministries and ways to serve at our church.</p>'
      }
    ]
  },
  privacy: { 
    title: 'Privacy Policy', 
    blocks: [
      {
        type: 'text',
        id: 'intro',
        content: '<p>Your privacy is important to us. This policy explains how we collect and use your information.</p>'
      }
    ]
  }
};

export const leaders: Array<{ name: string; role: string; bio: string; photo: string }> = [];

