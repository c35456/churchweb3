import { readJsonFile } from './content';

export interface HomepageData {
  heroHeader: string;
  heroText: string;
  heroImages: string[];
}

export async function getHomepage(): Promise<HomepageData> {
  try {
    return readJsonFile<HomepageData>('homepage/index.json');
  } catch (error) {
    console.error('Error reading homepage:', error);
    // Fallback to default
    return {
      heroHeader: 'Welcome',
      heroText: 'Welcome to our church.',
      heroImages: [],
    };
  }
}



