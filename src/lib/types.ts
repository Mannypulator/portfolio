export interface Project {
    id: string;
    created_at: string;
    title: string;
    slug: string;
    description: string | null;
    content: string | null;
    stack: string[] | null;
    cover_image: string | null;
    gallery: string[] | null;
    live_link: string | null;
    github_link: string | null;
    featured: boolean;
}

export interface Profile {
    id: string;
    updated_at: string;
    name: string;
    logo_url: string | null;
    hero_text: string;
    hero_subtext: string;
    skills: string[];
    email: string | null;
    github_url: string | null;
    linkedin_url: string | null;
    about_title: string | null;
    about_text: string | null;
}

