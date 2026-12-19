import fs from 'fs';
import path from 'path';

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  keywords: string[];
  category: string;
  cover?: string;
  readingMinutes: number;
  content: string;
}

const BLOG_DIR = path.join(process.cwd(), 'content', 'blog');

function parseFrontmatter(raw: string): { data: Record<string, string>; body: string } {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: raw };
  const data: Record<string, string> = {};
  for (const line of match[1].split('\n')) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    data[key] = value;
  }
  return { data, body: match[2] };
}

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith('.md'))
    .map((file) => {
      const raw = fs.readFileSync(path.join(BLOG_DIR, file), 'utf8');
      const { data, body } = parseFrontmatter(raw);
      const slug = data.slug || file.replace(/\.md$/, '');
      const words = body.split(/\s+/).filter(Boolean).length;
      return {
        slug,
        title: data.title || slug,
        description: data.description || '',
        date: data.date || '2026-01-01',
        updated: data.updated || undefined,
        keywords: (data.keywords || '').split(',').map((k) => k.trim()).filter(Boolean),
        category: data.category || 'Marketing',
        cover: data.cover || undefined,
        readingMinutes: Math.max(1, Math.round(words / 200)),
        content: body
      } as BlogPost;
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function formatDate(date: string): string {
  const d = new Date(date + 'T00:00:00Z');
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

export interface BlogFaq {
  question: string;
  answer: string;
}

function stripMarkdown(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^>\s?/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Extract Q&A pairs from a post's "## Frequently Asked Questions" (or "## FAQ")
 * section, where each question is a "### ..." heading followed by its answer.
 * Used for FAQPage structured data; returns [] when the post has no FAQ section.
 */
export function extractFaqs(content: string): BlogFaq[] {
  const sectionMatch = content.match(/^##\s+(?:Frequently Asked Questions|FAQ)\s*$/im);
  if (!sectionMatch || sectionMatch.index === undefined) return [];
  const rest = content.slice(sectionMatch.index + sectionMatch[0].length);
  const nextSection = rest.search(/^##\s+/m);
  const section = nextSection === -1 ? rest : rest.slice(0, nextSection);

  const faqs: BlogFaq[] = [];
  const parts = section.split(/^###\s+/m).slice(1);
  for (const part of parts) {
    const newline = part.indexOf('\n');
    if (newline === -1) continue;
    const question = stripMarkdown(part.slice(0, newline));
    const answer = stripMarkdown(part.slice(newline + 1));
    if (question && answer) faqs.push({ question, answer });
  }
  return faqs;
}
