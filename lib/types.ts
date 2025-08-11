// lib/types.ts
export type PostFrontmatter = {
    title: string;
    slug: string;
    date: string;
    tags: string[];
    summary: string;
    cover?: string;
    draft?: boolean;
};

export type TravelFrontmatter = {
    title: string;
    slug: string;
    country: string;
    city: string;
    dates: string;
    summary: string;
    sections?: { title: string; content: string }[];
};
