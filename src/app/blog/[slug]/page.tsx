import { getClient } from "@/lib/client";
import { GET_POST_BY_SLUG } from "@/lib/queries";
import { Container } from "@/components/ui/Container";
import { generateBlogPosts } from "@/lib/blog-data";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";

const ALL_POSTS = generateBlogPosts(20);

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
    const post = ALL_POSTS.find(p => p.slug === params.slug);
    return {
        title: post ? `${post.title} | wphoto Blog` : `${params.slug} | wphoto`,
        description: post?.excerpt || 'Photography blog post',
    };
}

export default async function PostPage({ params }: { params: { slug: string } }) {
    const post = ALL_POSTS.find(p => p.slug === params.slug);

    if (!post) {
        return (
            <main className="min-h-screen bg-[#1a1b26] py-20">
                <Container>
                    <div className="text-center">
                        <h1 className="text-3xl font-bold text-[#c0caf5] mb-4">Post not found</h1>
                        <p className="text-[#9aa5ce] mb-8">The post you&apos;re looking for doesn&apos;t exist.</p>
                        <Link href="/blog" className="inline-block text-[#7aa2f7] hover:text-[#7dcfff] transition-colors">
                            ← Back to Blog
                        </Link>
                    </div>
                </Container>
            </main>
        );
    }

    // Related posts (same category, different post)
    const relatedPosts = ALL_POSTS
        .filter(p => p.category === post.category && p.id !== post.id)
        .slice(0, 3);

    // JSON-LD structured data
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        datePublished: post.publishedAt,
        image: post.featuredImage,
        author: {
            '@type': 'Person',
            name: post.author.name,
        },
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <article className="min-h-screen bg-[#1a1b26] py-12">
                <Container>
                    <div className="max-w-3xl mx-auto">
                        {/* Back Link */}
                        <Link
                            href="/blog"
                            className="inline-flex items-center text-[#7aa2f7] hover:text-[#7dcfff] mb-8 transition-colors"
                        >
                            ← Back to Blog
                        </Link>

                        {/* Article Header */}
                        <header className="mb-12">
                            <div className="flex items-center gap-2 mb-4">
                                <span className="text-sm px-3 py-1 bg-[#7aa2f7]/10 text-[#7aa2f7] rounded-full">
                                    {post.category}
                                </span>
                                <span className="text-[#565f89]">•</span>
                                <span className="text-[#565f89] text-sm">{post.readTime} min read</span>
                            </div>

                            <h1 className="text-4xl md:text-6xl font-bold text-[#c0caf5] mb-6 leading-tight">
                                {post.title}
                            </h1>

                            {/* Author Byline */}
                            <div className="flex items-center gap-4 mb-6">
                                <Link href={`/author/${post.author.id}`} className="flex items-center gap-3 group">
                                    <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#414868] group-hover:border-[#7aa2f7] transition-colors">
                                        <Image
                                            src={post.author.avatar}
                                            alt={post.author.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div>
                                        <div className="text-[#c0caf5] font-medium group-hover:text-[#7aa2f7] transition-colors">
                                            {post.author.name}
                                        </div>
                                        <div className="text-[#565f89] text-sm">
                                            {new Date(post.publishedAt).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric'
                                            })}
                                        </div>
                                    </div>
                                </Link>
                            </div>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2">
                                {post.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-xs px-2 py-1 bg-[#24283b] text-[#9aa5ce] rounded border border-[#414868]"
                                    >
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </header>

                        {/* Featured Image */}
                        <div className="relative w-full aspect-video mb-12 rounded-lg overflow-hidden border border-[#414868]">
                            <Image
                                src={post.featuredImage}
                                alt={post.title}
                                fill
                                className="object-cover"
                            />
                        </div>

                        {/* Article Content */}
                        <div
                            className="prose prose-invert prose-lg max-w-none
                         prose-headings:text-[#c0caf5] prose-headings:font-bold
                         prose-p:text-[#9aa5ce] prose-p:leading-relaxed
                         prose-li:text-[#9aa5ce]
                         prose-strong:text-[#c0caf5]
                         prose-a:text-[#7aa2f7] hover:prose-a:text-[#7dcfff]"
                            dangerouslySetInnerHTML={{ __html: post.content }}
                        />

                        {/* Author Bio */}
                        <div className="mt-16 pt-8 border-t border-[#414868]">
                            <Link href={`/author/${post.author.id}`} className="flex gap-4 group">
                                <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-[#414868] group-hover:border-[#7aa2f7] transition-colors flex-shrink-0">
                                    <Image
                                        src={post.author.avatar}
                                        alt={post.author.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div>
                                    <div className="text-sm text-[#7aa2f7] mb-1">Written by</div>
                                    <h3 className="text-xl font-bold text-[#c0caf5] mb-1 group-hover:text-[#7aa2f7] transition-colors">
                                        {post.author.name}
                                    </h3>
                                    <p className="text-[#565f89] mb-2">{post.author.role}</p>
                                    <p className="text-[#9aa5ce]">{post.author.bio}</p>
                                </div>
                            </Link>
                        </div>
                    </div>

                    {/* Related Posts */}
                    {relatedPosts.length > 0 && (
                        <div className="mt-16 pt-8 border-t border-[#414868]">
                            <h2 className="text-2xl font-bold text-[#c0caf5] mb-8">Related Posts</h2>
                            <div className="grid md:grid-cols-3 gap-6">
                                {relatedPosts.map((related) => (
                                    <Link
                                        key={related.id}
                                        href={`/blog/${related.slug}`}
                                        className="group bg-[#24283b] border border-[#414868] rounded-lg overflow-hidden hover:border-[#7aa2f7] transition-all"
                                    >
                                        <div className="relative aspect-video">
                                            <Image
                                                src={related.featuredImage}
                                                alt={related.title}
                                                fill
                                                className="object-cover group-hover:scale-105 transition-transform"
                                            />
                                        </div>
                                        <div className="p-4">
                                            <h3 className="text-lg font-bold text-[#c0caf5] mb-2 group-hover:text-[#7aa2f7] transition-colors line-clamp-2">
                                                {related.title}
                                            </h3>
                                            <div className="text-xs text-[#565f89]">
                                                {related.readTime} min read
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </Container>
            </article>
        </>
    );
}
