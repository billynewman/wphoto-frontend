"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

interface Photo {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  title?: string;
}

interface MasonryGalleryProps {
  photos: Photo[];
  columns?: number;
  gap?: number;
}

export const MasonryGallery: React.FC<MasonryGalleryProps> = ({ 
  photos, 
  columns = 3, 
  gap = 24 
}) => {
  const [columnCount, setColumnCount] = useState(columns);
  
  // Responsive column adjustment
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setColumnCount(1);
      else if (window.innerWidth < 1024) setColumnCount(2);
      else setColumnCount(columns);
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [columns]);

  // Distribute photos into columns
  const photoColumns = Array.from({ length: columnCount }, () => [] as Photo[]);
  photos.forEach((photo, index) => {
    photoColumns[index % columnCount].push(photo);
  });

  return (
    <div 
      className="flex gap-6 w-full"
      style={{ gap: `${gap}px` }}
    >
      {photoColumns.map((col, colIndex) => (
        <div 
          key={colIndex} 
          className="flex flex-col gap-6 flex-1"
          style={{ gap: `${gap}px` }}
        >
          {col.map((photo) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="relative group rounded-lg overflow-hidden bg-[#24283b] border border-[#414868]"
            >
              <div 
                className="relative w-full"
                style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <h3 className="text-white font-bold text-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    {photo.title || 'Untitled'}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ))}
    </div>
  );
};
