"use client";

import { Container } from "@/components/ui/Container";
import { NewsletterSignup } from "@/components/ui/NewsletterSignup";
import { generateBlogPosts, BLOG_CATEGORIES, BlogCategory } from "@/lib/blog-data";
import Image from "next/image";
import Link from "next/link";
import { useState, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";

const ALL_POSTS = generateBlogPosts(20);

export default function BlogIndexPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const currentCategory = searchParams.get('category') || 'all';

    const filteredPosts = useMemo(() => {
        if (currentCategory === 'all') return ALL_POSTS;
        return ALL_POSTS.filter(post => post.category === currentCategory);
    }, [currentCategory]);

    const handleCategoryChange = (category: BlogCategory | 'all') => {
        const params = new URLSearchParams(searchParams);
        if (category === 'all') {
            params.delete('category');
        } else {
            params.set('category', category);
        }
        router.push(`/blog?${params.toString()}`, { scroll: false });
    };

    // Featured post (most recent)
    const featuredPost = filteredPosts[0];

    return (
        <main className="min-h-screen bg-[#1a1b26] py-20">
            <Container>
                {/* Header */}
                <header className="mb-12 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-[#c0caf5] mb-4">
                        Photography Blog
                    </h1>
                    <p className="text-[#9aa5ce] text-lg max-w-2xl mx-auto mb-8">
                        Tutorials, behind-the-scenes stories, gear reviews, and photography tips
                    </p>

                    {/* Category Filter */}
                    <div className="flex flex-wrap gap-2 justify-center">
                        <button
                            onClick={() => handleCategoryChange('all')}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${currentCategory === 'all'
                                ? 'bg-[#7aa2f7] text-white'
                                : 'bg-[#24283b] text-[#9aa5ce] hover:bg-[#414868]'
                                }`}
                        >
                            All Posts
                        </button>
                        {BLOG_CATEGORIES.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => handleCategoryChange(cat.id)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${currentCategory === cat.id
                                    ? 'bg-[#7aa2f7] text-white'
                                    : 'bg-[#24283b] text-[#9aa5ce] hover:bg-[#414868]'
                                    }`}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </header>

                {/* Featured Post */}
                {featuredPost && (
                    <Link
                        href={`/blog/${featuredPost.slug}`}
                        className="block mb-16 group"
                    >
                        <div className="bg-[#24283b] border border-[#414868] rounded-lg overflow-hidden hover:border-[#7aa2f7] transition-all">
                            <div className="grid md:grid-cols-2 gap-0">
                                <div className="relative aspect-[16/10] md:aspect-auto md:h-full">
                                    <Image
                                        src={featuredPost.featuredImage}
                                        alt={featuredPost.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <div className="p-8 md:p-12 flex flex-col justify-center">
                                    <div className="text-[#7aa2f7] text-sm font-medium mb-2">Featured Post</div>
                                    <h2 className="text-3xl md:text-4xl font-bold text-[#c0caf5] mb-4 group-hover:text-[#7aa2f7] transition-colors">
                                        {featuredPost.title}
                                    </h2>
                                    <p className="text-[#9aa5ce] mb-6 leading-relaxed">
                                        {featuredPost.excerpt}
                                    </p>
                                    <div className="flex items-center gap-4 text-sm text-[#565f89]">
                                        <span>{featuredPost.author.name}</span>
                                        <span>•</span>
                                        <span>{featuredPost.readTime} min read</span>
                                        <span>•</span>
                                        <span>{new Date(featuredPost.publishedAt).toLocaleDateString()}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Link>
                )}

                {/* Posts Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredPosts.slice(1).map((post) => (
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
                                        {BLOG_CATEGORIES.find(c => c.id === post.category)?.label}
                                    </span>
                                    <span className="text-xs text-[#565f89]">{post.readTime} min</span>
                                </div>
                                <h3 className="text-xl font-bold text-[#c0caf5] mb-2 group-hover:text-[#7aa2f7] transition-colors">
                                    {post.title}
                                </h3>
                                <p className="text-[#9aa5ce] text-sm mb-4 line-clamp-2">
                                    {post.excerpt}
                                </p>
                                <div className="flex items-center gap-2 text-xs text-[#565f89]">
                                    <span>{post.author.name}</span>
                                    <span>•</span>
                                    <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {filteredPosts.length === 0 && (
                    <div className="text-center py-20 text-[#9aa5ce]">
                        No posts found in this category.
                    </div>
                )}

                {/* Newsletter Signup */}
                <div className="mt-16">
                    <NewsletterSignup />
                </div>
            </Container>
        </main >
    );
}
