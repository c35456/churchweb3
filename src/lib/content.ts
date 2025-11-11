import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const contentDirectory = path.join(process.cwd(), 'content');

// Read JSON file
export function readJsonFile<T>(filePath: string): T {
  const fullPath = path.join(contentDirectory, filePath);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  return JSON.parse(fileContents);
}

// Read markdown file with frontmatter
export function readMarkdownFile<T = Record<string, any>>(filePath: string): T & { content: string } {
  const fullPath = path.join(contentDirectory, filePath);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  
  return {
    ...(data as T),
    content,
  };
}

// Get all markdown files from a directory
export function getAllMarkdownFiles<T = Record<string, any>>(directory: string): Array<T & { content: string }> {
  const fullPath = path.join(contentDirectory, directory);
  
  if (!fs.existsSync(fullPath)) {
    return [];
  }
  
  const files = fs.readdirSync(fullPath);
  return files
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const filePath = path.join(directory, file);
      return readMarkdownFile<T>(filePath);
    });
}


