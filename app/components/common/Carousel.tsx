'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

// Mock data - replace these paths with your actual public images or remote URLs
const images = [
  { id: 1, src: '/logo/images/capy_1.jpeg', alt: 'Sports car on track' },
  { id: 2, src: '/logo/images/capy_2.avif', alt: 'Classic vintage car' },
  { id: 3, src: '/logo/images/capy_3.webp', alt: 'Modern electric SUV' },
  { id: 4, src: 'https://daydreamy-belkis-pietistical.ngrok-free.dev/public/images/capy_4.jpg', alt: 'Classic vintage car' },
  { id: 5, src: '/logo/images/capy_5.jpg', alt: 'Modern electric SUV' },
];

export default function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false); // 2. State to track hover

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  // 3. Setup the Auto-Rotate Interval
  useEffect(() => {
    // If the user is hovering over the carousel, don't rotate
    if (isHovered) return;

    const interval = setInterval(() => {
      handleNext();
    }, 3000); // 3000ms = 3 seconds

    // Crucial: Clean up the interval when the component unmounts or restarts
    return () => clearInterval(interval);
  }, [isHovered, currentIndex]); // Dependencies keep the timer fresh

  return (
    <div className="relative w-full max-w-4xl h-[450px] mx-auto overflow-hidden rounded-2xl bg-gray-900 shadow-xl">
      {/* Image Slider */}
      <div className="relative w-full h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className="relative w-full h-full"
          >
            <Image
              src={images[currentIndex].src}
              alt={images[currentIndex].alt}
              fill
              priority={currentIndex === 0} // Preload the first image for performance
              sizes="(max-w-768px) 100vw, (max-w-1200px) 80vw, 1200px"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/75 text-white p-3 rounded-full transition-colors z-10"
        aria-label="Previous Slide"
      >
        &#10094;
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/75 text-white p-3 rounded-full transition-colors z-10"
        aria-label="Next Slide"
      >
        &#10095;
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentIndex ? 'bg-white scale-125' : 'bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}