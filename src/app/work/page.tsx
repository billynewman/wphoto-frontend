"use client";

import { Container } from "@/components/ui/Container";
import { MasonryGallery } from "@/components/gallery/MasonryGallery";
import { Lightbox } from "@/components/gallery/Lightbox";
import { FilterBar } from "@/components/gallery/FilterBar";
import { generatePhotos, Category } from "@/lib/data";
import { useState, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";

// Generate a stable set of photos
const ALL_PHOTOS = generatePhotos(50);

export default function WorkPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Get category from URL or default to 'all'
  const currentCategory = (searchParams.get('category') as Category | 'all') || 'all';

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  // Filter photos based on current category
  const filteredPhotos = useMemo(() => {
    if (currentCategory === 'all') return ALL_PHOTOS;
    return ALL_PHOTOS.filter(photo => photo.category === currentCategory);
  }, [currentCategory]);

  const handleCategoryChange = (category: Category | 'all') => {
    // Update URL without full reload
    const params = new URLSearchParams(searchParams);
    if (category === 'all') {
      params.delete('category');
    } else {
      params.set('category', category);
    }
    router.push(`/work?${params.toString()}`, { scroll: false });
  };

  const openLightbox = (photoId: string) => {
    const index = filteredPhotos.findIndex(p => p.id === photoId);
    if (index !== -1) {
      setCurrentPhotoIndex(index);
      setLightboxOpen(true);
    }
  };

  return (
    <main className="min-h-screen bg-[#1a1b26] py-20">
      <Container>
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#c0caf5] mb-4">
            Selected Work
          </h1>
          <p className="text-[#9aa5ce] text-lg max-w-2xl mx-auto mb-8">
            Explore our portfolio by category. From intimate portraits to grand landscapes.
          </p>

          <FilterBar
            activeCategory={currentCategory}
            onCategoryChange={handleCategoryChange}
            className="mb-12"
          />
        </header>

        {/* Gallery Grid */}
        <div className="min-h-[400px]">
          <MasonryGallery photos={filteredPhotos} />
        </div>

        {/* Empty State */}
        {filteredPhotos.length === 0 && (
          <div className="text-center py-20 text-[#9aa5ce]">
            No photos found in this category.
          </div>
        )}
      </Container>

      {/* Lightbox */}
      {filteredPhotos.length > 0 && (
        <Lightbox
          photo={filteredPhotos[currentPhotoIndex]}
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          onNext={() => setCurrentPhotoIndex((prev) => (prev + 1) % filteredPhotos.length)}
          onPrev={() => setCurrentPhotoIndex((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length)}
        />
      )}
    </main>
  );
}
