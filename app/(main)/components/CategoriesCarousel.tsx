'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  image_url?: string;
  description?: string;
}

interface CategoriesCarouselProps {
  categories: CategoryItem[];
}

export function CategoriesCarousel({ categories }: CategoriesCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerPage = 4;

  const handlePrev = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? Math.max(0, categories.length - itemsPerPage) : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) => 
      prev >= categories.length - itemsPerPage ? 0 : prev + 1
    );
  };

  const displayedCategories = categories.slice(currentIndex, currentIndex + itemsPerPage);

  return (
    <div className="relative">
      {/* Carousel Container */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        {displayedCategories.map((category) => (
          <Link
            key={category.id}
            href={`/products?category=${category.slug}`}
            className="group"
          >
            <div className="bg-white border border-(--input-border) rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 h-full flex flex-col">
              {/* Category Image */}
              <div className="relative w-full h-48 bg-linear-to-br from-(--soft-pale-moss) to-(--cream-white) flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-300">
                {category.image_url ? (
                  <Image
                    src={category.image_url}
                    alt={category.name}
                    fill
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center">
                    <div className="text-5xl mb-2">🏷️</div>
                  </div>
                )}
              </div>

              {/* Category Info */}
              <div className="p-5 flex-1 flex flex-col justify-center">
                <h3 className="font-bold text-lg text-(--forest-green) text-center line-clamp-2">
                  {category.name}
                </h3>
                {category.description && (
                  <p className="text-xs text-gray-600 text-center mt-2 line-clamp-2">
                    {category.description}
                  </p>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-center gap-4 mt-8">
        <button
          onClick={handlePrev}
          className="flex items-center justify-center w-12 h-12 rounded-full border border-(--sage-green) bg-white text-(--forest-green) hover:bg-(--soft-pale-moss) transition-colors text-xl font-bold"
          aria-label="Previous categories"
        >
          ←
        </button>

        {/* Indicators */}
        <div className="flex items-center gap-2">
          {Array.from({ length: Math.ceil(categories.length / itemsPerPage) }).map(
            (_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index * itemsPerPage)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === Math.floor(currentIndex / itemsPerPage)
                    ? 'bg-(--forest-green) w-6'
                    : 'bg-(--sage-green) bg-opacity-50'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            )
          )}
        </div>

        <button
          onClick={handleNext}
          className="flex items-center justify-center w-12 h-12 rounded-full border border-(--sage-green) bg-white text-(--forest-green) hover:bg-(--soft-pale-moss) transition-colors text-xl font-bold"
          aria-label="Next categories"
        >
          →
        </button>
      </div>
    </div>
  );
}
