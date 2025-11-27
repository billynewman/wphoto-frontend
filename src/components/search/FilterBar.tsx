"use client";

import { useState } from 'react';

interface FilterOption {
    label: string;
    value: string;
}

interface FilterBarProps {
    options: FilterOption[];
    onFilterChange: (selected: string[]) => void;
    label?: string;
}

export function FilterBar({ options, onFilterChange, label = "Filter by:" }: FilterBarProps) {
    const [selected, setSelected] = useState<string[]>([]);

    const toggleFilter = (value: string) => {
        const newSelected = selected.includes(value)
            ? selected.filter(v => v !== value)
            : [...selected, value];

        setSelected(newSelected);
        onFilterChange(newSelected);
    };

    return (
        <div className="flex flex-wrap gap-2 items-center">
            <span className="text-sm font-medium text-[#9aa5ce]">{label}</span>
            {options.map(option => (
                <button
                    key={option.value}
                    onClick={() => toggleFilter(option.value)}
                    className={`px-3 py-1 rounded-full text-sm transition-all duration-200 ${selected.includes(option.value)
                            ? 'bg-[#7aa2f7] text-white'
                            : 'bg-[#414868] text-[#9aa5ce] hover:bg-[#565f89] hover:text-[#c0caf5]'
                        }`}
                >
                    {option.label}
                </button>
            ))}
            {selected.length > 0 && (
                <button
                    onClick={() => {
                        setSelected([]);
                        onFilterChange([]);
                    }}
                    className="text-sm text-[#7aa2f7] hover:text-[#7dcfff] underline transition-colors"
                >
                    Clear all
                </button>
            )}
        </div>
    );
}
