export type Category = 'weddings' | 'portraits' | 'commercial' | 'events' | 'landscape' | 'editorial';

export interface Photo {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  category: Category;
  tags: string[];
  date: string;
  description?: string;
  exif?: {
    camera?: string;
    lens?: string;
    aperture?: string;
    shutter?: string;
    iso?: string;
  };
}

export const CATEGORIES: { id: Category; label: string; description: string }[] = [
  { id: 'weddings', label: 'Weddings', description: 'Capturing love stories and timeless moments.' },
  { id: 'portraits', label: 'Portraits', description: 'Authentic and expressive character studies.' },
  { id: 'commercial', label: 'Commercial', description: 'High-impact imagery for brands and businesses.' },
  { id: 'events', label: 'Events', description: 'Documenting celebrations and corporate gatherings.' },
  { id: 'landscape', label: 'Landscape', description: 'The beauty of the natural world.' },
  { id: 'editorial', label: 'Editorial', description: 'Visual storytelling for publications.' },
];

// Mock Data Generator
export const generatePhotos = (count: number): Photo[] => {
  const categories: Category[] = ['weddings', 'portraits', 'commercial', 'events', 'landscape', 'editorial'];
  const tags = ['outdoor', 'natural light', 'candid', 'studio', 'golden hour', 'black & white'];

  return Array.from({ length: count }).map((_, i) => {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const isPortrait = i % 3 === 0;

    return {
      id: `photo-${i}`,
      src: `https://picsum.photos/seed/${i + 100}/1200/${isPortrait ? 1600 : 800}`,
      width: 1200,
      height: isPortrait ? 1600 : 800,
      alt: `${category} photo ${i + 1}`,
      title: `${category.charAt(0).toUpperCase() + category.slice(1)} Shot ${i + 1}`,
      category,
      tags: tags.slice(0, Math.floor(Math.random() * 3) + 1),
      date: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toISOString(),
      description: `A beautiful ${category} photograph showcasing exceptional composition.`,
      exif: {
        camera: 'Sony A7IV',
        lens: ['35mm f/1.4', '85mm f/1.8', '24-70mm f/2.8'][Math.floor(Math.random() * 3)],
        aperture: ['f/1.4', 'f/2.0', 'f/2.8'][Math.floor(Math.random() * 3)],
        shutter: '1/250s',
        iso: ['400', '800', '1600'][Math.floor(Math.random() * 3)],
      }
    };
  });
};
