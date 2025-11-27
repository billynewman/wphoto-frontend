import { Container } from "@/components/ui/Container";
import { AUTHORS } from "@/lib/blog-data";
import { generateBlogPosts } from "@/lib/blog-data";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";

const ALL_POSTS = generateBlogPosts(20);

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
    const author = AUTHORS.find(a => a.id === params.id);
    return {
        title: author ? `${author.name} | wphoto` : 'Author | wphoto',
        description: author?.bio || 'Photography author profile',
    };
}

export default function AuthorPage({ params }: { params: { id: string } }) {
    const author = AUTHORS.find(a => a.id === params.id);

    if (!author) {
        return (
            <main className="min-h-screen bg-[#1a1b26] py-20">
                <Container>
                    <div className="text-center">
                        <h1 className="text-3xl font-bold text-[#c0caf5] mb-4">Author not found</h1>
                        <Link href="/blog" className="text-[#7aa2f7] hover:text-[#7dcfff]">
                            ← Back to Blog
                        </Link>
                    </div>
                </Container>
            </main>
        );
    }

    const authorPosts = ALL_POSTS.filter(post => post.author.id === author.id);

    return (
        <main className="min-h-screen bg-[#1a1b26] py-20">
            <Container>
                {/* Author Header */}
                <div className="max-w-3xl mx-auto mb-16">
                    <Link href="/blog" className="inline-flex items-center text-[#7aa2f7] hover:text-[#7dcfff] mb-8 transition-colors">
                        ← Back to Blog
                    </Link>

                    <div className="flex flex-col md:flex-row gap-8 items-start">
                        <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-[#414868] flex-shrink-0">
                            <Image
                                src={author.avatar}
                                alt={author.name}
                                fill
                                className="object-cover"
                            />
                        </div>

                        <div className="flex-1">
                            <h1 className="text-4xl md:text-5xl font-bold text-[#c0caf5] mb-2">
                                {author.name}
                            </h1>
                            <p className="text-[#7aa2f7] text-lg font-medium mb-4">
                                {author.role}
                            </p>
                            <p className="text-[#9aa5ce] text-lg leading-relaxed mb-6">
                                {author.bio}
                            </p>

                            {author.social && (
                                <div className="flex gap-4">
                                    {author.social.instagram && (
                                        <a
                                            href={`https://instagram.com/${author.social.instagram.replace('@', '')}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-[#9aa5ce] hover:text-[#7aa2f7] transition-colors"
                                        >
                                            Instagram
                                        </a>
                                    )}
                                    {author.social.website && (
                                        <a
                                            href={author.social.website}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-[#9aa5ce] hover:text-[#7aa2f7] transition-colors"
                                        >
                                            Website
                                        </a>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Author's Posts */}
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-[#c0caf5] mb-6">
                        Posts by {author.name} ({authorPosts.length})
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {authorPosts.map((post) => (
                        <Link
                            key={post.id}
                            href={`/blog/${post.slug}`}
                            className="group bg-[#24283b] border border-[#414868] rounded-lg overflow-hidden hover:border-[#7aa2f7] transition-all"
                        >
                            <div className="relative aspect-[16/10]">
                                <Image
                                    src={post.featuredImage}
                                    alt={post.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6">
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="text-xs px-2 py-1 bg-[#7aa2f7]/10 text-[#7aa2f7] rounded">
                                        {post.category}
                                    </span>
                                    <span className="text-xs text-[#565f89]">{post.readTime} min</span>
                                </div>
                                <h3 className="text-xl font-bold text-[#c0caf5] mb-2 group-hover:text-[#7aa2f7] transition-colors">
                                    {post.title}
                                </h3>
                                <p className="text-[#9aa5ce] text-sm mb-4 line-clamp-2">
                                    {post.excerpt}
                                </p>
                                <div className="text-xs text-[#565f89]">
                                    {new Date(post.publishedAt).toLocaleDateString()}
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {authorPosts.length === 0 && (
                    <div className="text-center py-20 text-[#9aa5ce]">
                        No posts yet from this author.
                    </div>
                )}
            </Container>
        </main>
    );
}
