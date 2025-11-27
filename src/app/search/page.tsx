"use client";

import { useState, useEffect } from 'react';
import { Container } from "@/components/ui/Container";
import { SearchBar } from "@/components/search/SearchBar";
import { FilterBar } from "@/components/search/FilterBar";
import Link from 'next/link';

interface SearchablePost {
    id: string;
    title: string;
    excerpt?: string;
    slug: string;
    tags?: string[];
    category?: string;
}

// Mock data
const mockPosts: SearchablePost[] = [
    {
        id: '1',
        title: 'Landscape Photography Tips',
        excerpt: 'Learn the fundamentals of capturing stunning landscapes',
        slug: 'sample-post',
        tags: ['photography', 'landscape', 'tips'],
        category: 'Tutorial'
    },
    {
        id: '2',
        title: 'Portrait Lighting Guide',
        excerpt: 'Master studio lighting for professional portraits',
        slug: 'portrait-lighting-guide',
        tags: ['photography', 'portrait', 'lighting'],
        category: 'Guide'
    },
    {
        id: '3',
        title: 'Street Photography Techniques',
        excerpt: 'Capture authentic moments in urban environments',
        slug: 'street-photography-techniques',
        tags: ['photography', 'street', 'urban'],
        category: 'Tutorial'
    },
];

const allTags = Array.from(new Set(mockPosts.flatMap(p => p.tags || [])));
const allCategories = Array.from(new Set(mockPosts.map(p => p.category).filter(Boolean)));

export default function SearchPage() {
    const [results, setResults] = useState<SearchablePost[]>(mockPosts);
    const [filteredResults, setFilteredResults] = useState<SearchablePost[]>(mockPosts);
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

    useEffect(() => {
        let filtered = results;

        if (selectedTags.length > 0) {
            filtered = filtered.filter(post =>
                post.tags?.some(tag => selectedTags.includes(tag))
            );
        }

        if (selectedCategories.length > 0) {
            filtered = filtered.filter(post =>
                post.category && selectedCategories.includes(post.category)
            );
        }

        setFilteredResults(filtered);
    }, [results, selectedTags, selectedCategories]);

    const handleSearchResults = (searchResults: any[]) => {
        setResults(searchResults as SearchablePost[]);
    };

    return (
        <main className="min-h-screen bg-[#1a1b26] py-12">
            <Container>
                {/* Page Header */}
                <header className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-[#c0caf5] mb-4">
                        Search Articles
                    </h1>
                    <p className="text-[#9aa5ce] text-lg">
                        Find photography tutorials, guides, and techniques
                    </p>
                </header>

                {/* Search & Filters */}
                <div className="space-y-6 mb-12">
                    <SearchBar
                        items={mockPosts}
                        onResults={handleSearchResults}
                        placeholder="Search posts, tags, content..."
                    />

                    <div className="space-y-4">
                        <FilterBar
                            label="Tags:"
                            options={allTags.map(tag => ({ label: tag, value: tag }))}
                            onFilterChange={setSelectedTags}
                        />

                        <FilterBar
                            label="Categories:"
                            options={allCategories.map(cat => ({ label: cat!, value: cat! }))}
                            onFilterChange={setSelectedCategories}
                        />
                    </div>
                </div>

                {/* Results Count */}
                <div className="mb-6">
                    <p className="text-[#565f89]">
                        {filteredResults.length} result{filteredResults.length !== 1 ? 's' : ''}
                    </p>
                </div>

                {/* Results Grid */}
                <div className="grid gap-6 md:grid-cols-2">
                    {filteredResults.map(post => (
                        <article
                            key={post.id}
                            className="bg-[#24283b] border border-[#414868] rounded-lg p-8 hover:border-[#7aa2f7] transition-all group"
                        >
                            <Link href={`/blog/${post.slug}`}>
                                <h2 className="text-2xl font-bold mb-3 text-[#c0caf5] group-hover:text-[#7aa2f7] transition-colors">
                                    {post.title}
                                </h2>
                            </Link>
                            {post.excerpt && (
                                <p className="text-[#9aa5ce] mb-4 leading-relaxed">{post.excerpt}</p>
                            )}
                            <div className="flex gap-2 flex-wrap">
                                {post.tags?.map(tag => (
                                    <span key={tag} className="px-3 py-1 bg-[#414868] text-[#9aa5ce] rounded-full text-sm">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </article>
                    ))}

                    {filteredResults.length === 0 && (
                        <div className="col-span-2 py-20 text-center text-[#565f89]">
                            <p className="text-xl font-medium">No results found</p>
                            <p className="mt-2">Try adjusting your search or filters</p>
                        </div>
                    )}
                </div>
            </Container>
        </main>
    );
}
