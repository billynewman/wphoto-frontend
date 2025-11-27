import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
    // In a real app, fetch posts from GraphQL to generate dynamic entries
    return [
        {
            url: 'https://wphoto.co',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 1,
        },
        {
            url: 'https://wphoto.co/search',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        // Dynamic blog posts would be added here
        {
            url: 'https://wphoto.co/blog/sample-post',
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.7,
        },
    ]
}
