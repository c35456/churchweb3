import { readMarkdownFile, getAllMarkdownFiles } from './content';
import fs from 'fs';
import path from 'path';

const contentDirectory = path.join(process.cwd(), 'content');

export type PageContent = {
  title: string;
  slug: string;
  blocks?: any[];
  content?: string;
  heroImage?: string;
  beliefsContent?: any;
  connectContent?: any;
  visitContent?: any;
  sermonsContent?: any;
};

export type PagesContent = {
  [slug: string]: PageContent;
};

export async function getPageContent(pageSlug: string): Promise<PageContent | null> {
  try {
    // Try to find the markdown file
    const pagesPath = path.join(contentDirectory, 'pages');
    const files = fs.readdirSync(pagesPath);
    const file = files.find((f) => {
      if (f.endsWith('.md')) {
        const fileData = readMarkdownFile(`pages/${f}`);
        return fileData.slug === pageSlug;
      }
      return false;
    });

    if (file) {
      const pageData = readMarkdownFile(`pages/${file}`);
      
      // Convert markdown content to HTML blocks if needed
      let blocks = pageData.blocks || [];
      if (pageData.content && blocks.length === 0) {
        blocks = [
          {
            type: 'text',
            id: 'content',
            content: pageData.content,
          },
        ];
      }

      return {
        title: pageData.title || pageSlug.charAt(0).toUpperCase() + pageSlug.slice(1).replace(/-/g, ' '),
        slug: pageData.slug || pageSlug,
        blocks,
        heroImage: '',
        beliefsContent: null,
        connectContent: null,
        visitContent: null,
        sermonsContent: null,
      };
    }

    // Fallback if file not found
    return {
      title: pageSlug.charAt(0).toUpperCase() + pageSlug.slice(1).replace(/-/g, ' '),
      slug: pageSlug,
      blocks: [],
    };
  } catch (error) {
    console.error(`Error reading page ${pageSlug}:`, error);
    return {
      title: pageSlug.charAt(0).toUpperCase() + pageSlug.slice(1).replace(/-/g, ' '),
      slug: pageSlug,
      blocks: [],
    };
  }
}

export async function getAllPagesContent(): Promise<PagesContent> {
  try {
    const pages = getAllMarkdownFiles('pages');
    const result: PagesContent = {};

    pages.forEach((page) => {
      const slug = page.slug || 'unknown';
      let blocks = page.blocks || [];
      
      if (page.content && blocks.length === 0) {
        blocks = [
          {
            type: 'text',
            id: 'content',
            content: page.content,
          },
        ];
      }

      result[slug] = {
        title: page.title || slug,
        slug,
        blocks,
        heroImage: '',
        beliefsContent: null,
        connectContent: null,
        visitContent: null,
        sermonsContent: null,
      };
    });

    return result;
  } catch (error) {
    console.error('Error reading all pages:', error);
    return {};
  }
}

export const revalidate = 60;


