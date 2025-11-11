import { getAllMarkdownFiles } from './content';

export type Leader = {
  name: string;
  slug: string;
  role: string;
  photo: string;
  bio: string;
};

export async function getLeaders(): Promise<Leader[]> {
  try {
    const leaders = getAllMarkdownFiles('leaders');
    return leaders.map((leader) => ({
      name: leader.name || '',
      slug: leader.slug || '',
      role: leader.role || '',
      photo: leader.photo || '',
      bio: leader.bio || '',
    }));
  } catch (error) {
    console.error('Error reading leaders:', error);
    return [];
  }
}


