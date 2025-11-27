"use client";

import { useState } from 'react';
import Fuse from 'fuse.js';

interface SearchableItem {
    id: string;
    title: string;
    excerpt?: string;
    tags?: string[];
    slug?: string;
    category?: string;
}

interface SearchBarProps {
    items: SearchableItem[];
    onResults: (results: SearchableItem[]) => void;
    placeholder?: string;
}

export function SearchBar({ items, onResults, placeholder = "Search..." }: SearchBarProps) {
    const [query, setQuery] = useState('');

    const fuse = new Fuse(items, {
        keys: ['title', 'excerpt', 'tags'],
        threshold: 0.3,
        includeScore: true,
    });

    const handleSearch = (searchQuery: string) => {
        setQuery(searchQuery);

        if (!searchQuery.trim()) {
            onResults(items);
            return;
        }

        const results = fuse.search(searchQuery);
        onResults(results.map(result => result.item));
    };

    return (
        <div className="relative w-full max-w-xl">
            <input
                type="text"
                value={query}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder={placeholder}
                className="w-full px-4 py-3 bg-[#24283b] border border-[#414868] rounded-lg text-[#c0caf5] placeholder-[#565f89] focus:outline-none focus:ring-2 focus:ring-[#7aa2f7] focus:border-transparent transition-all"
            />
            {query && (
                <button
                    onClick={() => handleSearch('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#565f89] hover:text-[#9aa5ce] transition-colors"
                >
                    ✕
                </button>
            )}
        </div>
    );
}
