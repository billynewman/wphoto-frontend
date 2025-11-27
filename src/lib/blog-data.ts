export type BlogCategory = 'tutorials' | 'behind-the-scenes' | 'gear-reviews' | 'client-stories' | 'tips-tricks';

export interface Author {
    id: string;
    name: string;
    role: string;
    bio: string;
    avatar: string;
    social?: {
        twitter?: string;
        instagram?: string;
        website?: string;
    };
}

export interface BlogPost {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    featuredImage: string;
    category: BlogCategory;
    tags: string[];
    author: Author;
    publishedAt: string;
    readTime: number; // minutes
}

export const BLOG_CATEGORIES: { id: BlogCategory; label: string; description: string }[] = [
    { id: 'tutorials', label: 'Tutorials', description: 'Step-by-step photography guides' },
    { id: 'behind-the-scenes', label: 'Behind the Scenes', description: 'Stories from our shoots' },
    { id: 'gear-reviews', label: 'Gear Reviews', description: 'Camera and lens reviews' },
    { id: 'client-stories', label: 'Client Stories', description: 'Featured client work' },
    { id: 'tips-tricks', label: 'Tips & Tricks', description: 'Quick photography tips' },
];

export const AUTHORS: Author[] = [
    {
        id: '1',
        name: 'Alex Morgan',
        role: 'Lead Photographer',
        bio: '15+ years capturing moments that tell stories',
        avatar: 'https://picsum.photos/seed/alex/200/200',
        social: {
            instagram: '@alexmorgan',
            website: 'https://alexmorgan.photo'
        }
    },
    {
        id: '2',
        name: 'Jordan Lee',
        role: 'Portrait Specialist',
        bio: 'Expert in natural light and candid photography',
        avatar: 'https://picsum.photos/seed/jordan/200/200',
        social: {
            instagram: '@jordanlee_photo'
        }
    }
];

// Mock blog posts generator
export const generateBlogPosts = (count: number): BlogPost[] => {
    const categories: BlogCategory[] = ['tutorials', 'behind-the-scenes', 'gear-reviews', 'client-stories', 'tips-tricks'];
    const tags = ['lighting', 'composition', 'editing', 'portrait', 'landscape', 'wedding', 'commercial'];

    return Array.from({ length: count }).map((_, i) => {
        const category = categories[i % categories.length];
        const author = AUTHORS[i % AUTHORS.length];

        return {
            id: `post-${i}`,
            slug: `${category}-guide-${i + 1}`,
            title: `${category.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')} Guide ${i + 1}`,
            excerpt: `Learn essential ${category.replace('-', ' ')} techniques to elevate your photography. Discover pro tips and practical advice.`,
            content: `<p>This is a comprehensive guide about ${category}.</p><p>In this post, we'll cover the essential techniques and best practices.</p>`,
            featuredImage: `https://picsum.photos/seed/blog${i}/1200/600`,
            category,
            tags: tags.slice(0, Math.floor(Math.random() * 3) + 2),
            author,
            publishedAt: new Date(Date.now() - Math.floor(Math.random() * 90) * 24 * 60 * 60 * 1000).toISOString(),
            readTime: Math.floor(Math.random() * 10) + 3
        };
    });
};
