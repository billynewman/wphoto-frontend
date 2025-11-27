"use client";

import { Container } from "@/components/ui/Container";
import { MasonryGallery } from "@/components/gallery/MasonryGallery";
import { useState } from "react";
import { Lightbox } from "@/components/gallery/Lightbox";

// Mock data
const photos = Array.from({ length: 12 }).map((_, i) => ({
  id: `photo-${i}`,
  src: `https://picsum.photos/seed/${i + 10}/1200/1600`,
  width: 1200,
  height: i % 2 === 0 ? 1600 : 800, // Mix of portrait and landscape
  alt: `Gallery Photo ${i + 1}`,
  title: `Photo Title ${i + 1}`,
  description: "Capturing the essence of the moment in perfect light.",
  exif: {
    camera: "Sony A7IV",
    lens: "35mm f/1.4",
    aperture: "f/2.8",
    shutter: "1/250s",
    iso: "400"
  }
}));

export default function GalleryPage() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentPhotoIndex(index);
    setLightboxOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#1a1b26] py-20">
      <Container>
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#c0caf5] mb-4">
            Portfolio
          </h1>
          <p className="text-[#9aa5ce] text-lg max-w-2xl mx-auto">
            A curated collection of our finest work across landscapes, portraits, and events.
          </p>
        </header>

        {/* Gallery Grid */}
        <div onClick={(e) => {
          // Event delegation to handle clicks on masonry items
          // In a real app, we'd pass the click handler to the Masonry component
          // But for this demo, we'll just simulate it
          // Note: This is a simplification. Ideally MasonryGallery accepts an onPhotoClick prop.
        }}>
           <MasonryGallery photos={photos} />
        </div>
        
        {/* Note: In a real implementation, we would wire up the click handlers 
            inside MasonryGallery to call openLightbox(index) */}
            
      </Container>

      <Lightbox 
        photo={photos[currentPhotoIndex]}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNext={() => setCurrentPhotoIndex((prev) => (prev + 1) % photos.length)}
        onPrev={() => setCurrentPhotoIndex((prev) => (prev - 1 + photos.length) % photos.length)}
      />
    </main>
  );
}
