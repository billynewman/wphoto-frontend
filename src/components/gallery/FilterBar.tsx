"use client";

import React from 'react';
import { CATEGORIES, Category } from '@/lib/data';

interface FilterBarProps {
  activeCategory: Category | 'all';
  onCategoryChange: (category: Category | 'all') => void;
  className?: string;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  activeCategory,
  onCategoryChange,
  className = ''
}) => {
  return (
    <div className={`flex flex-wrap gap-2 justify-center ${className}`}>
      <button
        onClick={() => onCategoryChange('all')}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${activeCategory === 'all'
            ? 'bg-[#7aa2f7] text-white shadow-lg shadow-blue-500/20'
            : 'bg-[#24283b] text-[#9aa5ce] hover:bg-[#414868] hover:text-[#c0caf5]'
          }`}
      >
        All Work
      </button>

      {CATEGORIES.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onCategoryChange(cat.id)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${activeCategory === cat.id
              ? 'bg-[#7aa2f7] text-white shadow-lg shadow-blue-500/20'
              : 'bg-[#24283b] text-[#9aa5ce] hover:bg-[#414868] hover:text-[#c0caf5]'
            }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
};
