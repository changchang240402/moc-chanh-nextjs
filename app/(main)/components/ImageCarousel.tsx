'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

const images = [
  { src: '/image/home/home1.png', alt: 'Sản phẩm 1' },
  { src: '/image/home/home2.jpeg', alt: 'Sản phẩm 2' },
  { src: '/image/home/home3.jpeg', alt: 'Sản phẩm 3' },
  { src: '/image/home/home4.jpeg', alt: 'Sản phẩm 4' },
  { src: '/image/home/home5.jpg', alt: 'Sản phẩm 5' },
];

export function ImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const handleImageClick = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
    setIsAutoPlay(false);
    setTimeout(() => setIsAutoPlay(true), 2000);
  };

  return (
    <div className="relative hidden lg:block w-full min-h-130">
      {/* Floating blur orbs background */}
      <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-linear-to-br from-(--sage-green)/20 to-transparent blur-3xl animate-pulse" />
      <div className="absolute -right-32 -bottom-32 h-80 w-80 rounded-full bg-linear-to-tl from-(--forest-green)/20 to-transparent blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-linear-to-r from-(--soft-pale-moss)/10 to-transparent blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      
      <div 
        className="relative w-full min-h-130 cursor-pointer overflow-hidden rounded-[48px] border-8 border-white shadow-2xl shadow-[#87A878]/40"
        onClick={handleImageClick}
      >
        {images.map((image, index) => (
          <Image
            key={index}
            src={images[index].src}
            alt={images[index].alt}
            fill
            className={`object-cover transition-opacity duration-700 ${
              index === currentIndex ? 'opacity-100' : 'opacity-0'
            }`}
            quality={90}
            priority={index === 0}
            sizes="100vw"
          />
        ))}
      </div>

      <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            className={`h-2 rounded-full transition-all ${
              index === currentIndex
                ? 'w-8 bg-(--forest-green) shadow-lg shadow-[#2D5A27]/50'
                : 'w-2 bg-(--sage-green)/50 hover:bg-(--sage-green)'
            }`}
            onClick={() => {
              setCurrentIndex(index);
              setIsAutoPlay(false);
              setTimeout(() => setIsAutoPlay(true), 2000);
            }}
            aria-label={`Go to image ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
