// @ts-nocheck -- original site code, kept exactly as provided (written for looser TS settings)
import React, { useState, useEffect } from 'react';
import { pub } from '../publicAssets';
import { IMAGES } from '../data';

interface HoverItem {
  text: string;
  image: string;
  category: 'skincare' | 'bodycare' | 'sets' | 'sale' | 'all';
}

const ITEMS: HoverItem[] = [
  { text: 'Skincare', image: pub('/skincare image.png'), category: 'skincare' },
  { text: 'Bodycare', image: pub('/bodycare image.png'), category: 'bodycare' },
  { text: 'Sets', image: pub('/sets image.png'), category: 'sets' },
  { text: 'Sale', image: pub('/sale image.png'), category: 'sale' },
  { text: 'Best Sellers', image: pub('/bestseller image.png'), category: 'all' },
  { text: 'Shop All', image: pub('/shop all image.png'), category: 'all' }
];

interface InteractiveHoverTextProps {
  onSelectCategory: (category: 'skincare' | 'bodycare' | 'sets' | 'sale' | 'all') => void;
}

export default function InteractiveHoverText({ onSelectCategory }: InteractiveHoverTextProps) {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState<number>(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [lastIndex, setLastIndex] = useState<number>(0);

  // Preload all category images immediately so tap & hover switching is 100% instant and zero-lag
  useEffect(() => {
    ITEMS.forEach((item) => {
      const img = new Image();
      img.src = item.image;
    });
  }, []);

  const displayIndex = hoveredIndex !== null ? hoveredIndex : activeCategoryIndex;

  useEffect(() => {
    if (displayIndex !== lastIndex) {
      const timer = setTimeout(() => {
        setLastIndex(displayIndex);
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [displayIndex, lastIndex]);

  return (
    <section
      id="categories"
      className="pt-2 sm:pt-3 md:pt-4 pb-4 px-6 sm:px-8 md:px-12 bg-white dark:bg-white border-b border-zinc-200/50 dark:border-zinc-200/50 overflow-hidden relative transition-colors duration-300 select-none"
    >
      <div className="w-full max-w-[1680px] mx-auto relative pb-[310px] sm:pb-[360px] md:pb-[420px] lg:pb-[450px]">
        
        {/* Tiny Left-Aligned Top Label */}
        <span className="text-[14px] sm:text-[15px] text-zinc-400 font-sans tracking-wide block font-normal mb-6 sm:mb-8 md:mb-12">
          Categories
        </span>

        {/* Big Continuous Text Paragraph */}
        <div className="relative z-10 max-w-[1400px]">
          <p className="font-sans font-light text-[44px] xs:text-[48px] sm:text-[60px] md:text-[76px] lg:text-[90px] xl:text-[96px] tracking-tight leading-[1.08] sm:leading-[1.1] text-zinc-900">
            {ITEMS.map((item, index) => {
              const isActive = displayIndex === index;

              return (
                <span
                  key={index}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onTouchStart={() => {
                    setHoveredIndex(index);
                    setActiveCategoryIndex(index);
                  }}
                  onClick={() => {
                    setActiveCategoryIndex(index);
                    onSelectCategory(item.category);
                  }}
                  className={`inline-block cursor-pointer transition-all duration-200 mr-3 xs:mr-4 sm:mr-6 md:mr-8 lg:mr-10 ${
                    isActive
                      ? 'text-zinc-950 scale-[1.01] z-30 relative font-normal'
                      : 'text-zinc-400/50 z-10 relative hover:text-zinc-950 font-light'
                  }`}
                >
                  {item.text}{index < ITEMS.length - 1 ? ',' : ''}
                </span>
              );
            })}
          </p>
        </div>

        {/* Absolute Centered 3:4 Image Overlay at the Bottom - Seamless lag-free cross-fade with solid background */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[220px] h-[293px] sm:w-[260px] sm:h-[346px] md:w-[300px] md:h-[400px] lg:w-[320px] lg:h-[426px] overflow-hidden shadow-xl bg-zinc-900 border border-zinc-100/50 z-20">
          {ITEMS.map((item, index) => {
            const isCurrent = displayIndex === index;
            const isPrevious = lastIndex === index;

            let zIndex = 'z-0';
            let opacity = 'opacity-0';

            if (isCurrent) {
              zIndex = 'z-10';
              opacity = 'opacity-100';
            } else if (isPrevious) {
              zIndex = 'z-5';
              opacity = 'opacity-100';
            }

            return (
              <img
                key={index}
                src={item.image}
                alt={item.text}
                loading="eager"
                referrerPolicy="no-referrer"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-150 ease-out ${zIndex} ${opacity} ${
                  isCurrent ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
              />
            );
          })}
        </div>

      </div>
    </section>
  );
}
