// lib/mdx.ts
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import type { PostFrontmatter, TravelFrontmatter } from './types';

export const CONTENT_PATH = path.join(process.cwd(), 'content');

function readMDXDir(dir: string) {
    const full = path.join(CONTENT_PATH, dir);
    return fs
        .readdirSync(full)
        .filter((f) => f.endsWith('.mdx'))
        .map((f) => path.join(full, f));
}

export function getAllPosts(): (PostFrontmatter & { filepath: string })[] {
    const files = readMDXDir('posts');
    const posts = files
        .map((fp) => {
            const raw = fs.readFileSync(fp, 'utf-8');
            const { data } = matter(raw);
            const fm = data as any;

            // ✅ normalize missing or bad tags to []
            const tags = Array.isArray(fm.tags) ? fm.tags : [];

            return { ...(fm as PostFrontmatter), tags, filepath: fp };
        })
        .filter((p) => !p.draft)
        .sort((a, b) => (a.date < b.date ? 1 : -1));
    return posts;
}


export function getPostBySlug(slug: string) {
    const file = path.join(CONTENT_PATH, 'posts', `${slug}.mdx`);
    if (!fs.existsSync(file)) return null;
    const raw = fs.readFileSync(file, 'utf-8');
    const { data, content } = matter(raw);
    return { frontmatter: data as PostFrontmatter, content };
}

export function getAllTravel(): (TravelFrontmatter & { filepath: string })[] {
    const files = readMDXDir('travel');
    return files
        .map((fp) => {
            const raw = fs.readFileSync(fp, 'utf-8');
            const { data } = matter(raw);
            return { ...(data as TravelFrontmatter), filepath: fp };
        })
        .sort((a, b) => (a.title > b.title ? 1 : -1));
}

export function getPage(name: 'about' | 'now' | 'uses') {
    const file = path.join(CONTENT_PATH, 'pages', `${name}.mdx`);
    if (!fs.existsSync(file)) return null;
    return fs.readFileSync(file, 'utf-8');
}
