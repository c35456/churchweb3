import { readJsonFile } from './content';

export async function getHomepage() {
  try {
    return readJsonFile('homepage/index.json');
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


