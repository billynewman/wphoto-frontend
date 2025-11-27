"use client";

import React from 'react';
import Image from 'next/image';

interface Photo {
    id: string;
    title: string;
    imageUrl: string;
    thumbnail?: string;
}

interface GalleryProps {
    photos: Photo[];
    layout: 'grid' | 'masonry' | 'carousel';
    columns?: number;
}

export const PhotoGallery: React.FC<GalleryProps> = ({ photos, layout, columns = 3 }) => {
    if (layout === 'grid') {
        return (
            <div className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-${columns} gap-4`}>
                {photos.map((photo) => (
                    <div key={photo.id} className="relative aspect-square overflow-hidden rounded-lg bg-gray-100">
                        <Image
                            src={photo.imageUrl}
                            alt={photo.title}
                            fill
                            className="object-cover hover:scale-105 transition-transform duration-300"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                    </div>
                ))}
            </div>
        );
    }

    // Placeholder for other layouts
    return <div>Layout {layout} not implemented yet</div>;
};
