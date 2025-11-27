"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface Photo {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  title?: string;
}

interface JustifiedGalleryProps {
  photos: Photo[];
  targetRowHeight?: number;
  gap?: number;
}

export const JustifiedGallery: React.FC<JustifiedGalleryProps> = ({
  photos,
  targetRowHeight = 300,
  gap = 16
}) => {
  // Simple justified layout algorithm
  // In a real app, we might use a library like flickr-justified-layout
  // This is a simplified implementation for demonstration
  
  return (
    <div className="flex flex-wrap" style={{ gap: `${gap}px` }}>
      {photos.map((photo, index) => {
        const aspectRatio = photo.width / photo.height;
        const width = targetRowHeight * aspectRatio;
        
        return (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="relative flex-grow rounded-lg overflow-hidden bg-[#24283b] border border-[#414868] group"
            style={{ 
              width: `${width}px`, 
              height: `${targetRowHeight}px`,
              minWidth: '200px',
              maxWidth: '100%'
            }}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes={`${width}px`}
            />
             <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300" />
          </motion.div>
        );
      })}
    </div>
  );
};
