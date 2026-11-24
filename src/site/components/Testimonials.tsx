// @ts-nocheck -- original site code, kept exactly as provided (written for looser TS settings)
import React, { useState, useEffect, useRef } from 'react';
import { pub } from '../publicAssets';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ShoppingBag } from 'lucide-react';
import { TESTIMONIALS } from '../data';
import { useCatalog } from '../CatalogContext';

interface TestimonialsProps {
  onQuickView: (productId: string) => void;
}

const AUTOPLAY_DURATION = 6000; // 6 seconds per slide

export default function Testimonials({ onQuickView }: TestimonialsProps) {
  const PRODUCTS = useCatalog();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 for forward, -1 for backward
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  // Map testimonials dynamically to real products fetched from Shopify store
  const testimonialsList = TESTIMONIALS.map((item, index) => {
    const realProduct = PRODUCTS.length > 0 ? PRODUCTS[index % PRODUCTS.length] : null;
    return {
      ...item,
      product: realProduct,
      productName: realProduct ? realProduct.name : item.productName,
      productPrice: realProduct ? realProduct.price : item.productPrice,
      productImage: realProduct ? realProduct.image : item.productImage,
      productId: realProduct ? realProduct.id : item.productName.toLowerCase().replace(/\s+/g, '-'),
    };
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
        }
      },
      { threshold: 0.35, rootMargin: '0px 0px -60px 0px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Auto-play timer that advances to the next review after duration
  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % testimonialsList.length);
    }, AUTOPLAY_DURATION);

    return () => clearInterval(timer);
  }, [activeIndex, testimonialsList.length]);

  const handleSelectTab = (newIndex: number) => {
    if (newIndex === activeIndex) return;
    setDirection(newIndex > activeIndex ? 1 : -1);
    setActiveIndex(newIndex);
  };

  const current = testimonialsList[activeIndex] || testimonialsList[0];

  // Helper function to split quote into distinct sentences for line-by-line baseline animation
  const getLines = (text: string) => {
    const matches = text.match(/[^.!?]+[.!?]+["']?/g);
    if (matches && matches.length > 0) {
      return matches.map((s) => s.trim());
    }
    return [text];
  };

  const quoteLines = getLines(current.text);

  // Horizontal slide animation variants for right-side container
  const textContainerVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 90 : -90,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -90 : 90,
      opacity: 0,
    }),
  };

  return (
    <section ref={sectionRef} className="py-12 md:py-20 px-3 sm:px-6 lg:px-10 bg-white text-zinc-900 border-b border-zinc-200/60 transition-colors duration-300 overflow-hidden">
      <div className="max-w-[1400px] mx-auto space-y-8">
        {/* Section Header */}
        <div className="text-left px-1 sm:px-2">
          <h2 className="text-2xl sm:text-3xl font-sans font-light text-zinc-900 tracking-tight">
            customers say it best
          </h2>
        </div>

        {/* Split Section Layout: Big 1:1 Image Frame Left, Center-Aligned Review Right */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
          
          {/* Left Column: Big 1:1 Square Frame with Minimal Gaps */}
          <div className="md:col-span-6 flex justify-center w-full">
            <div className="relative w-full aspect-square overflow-hidden bg-transparent flex items-center justify-center shadow-xs">
              {/* Curtain 1: Light Cream Box Drop Down (Top to Bottom) */}
              <div
                className="absolute top-0 left-0 w-full h-full bg-[#eae8e3] z-5"
                style={{
                  clipPath: isRevealed
                    ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%)'
                    : 'polygon(0 0, 100% 0, 100% 0%, 0 0%)',
                  transition: 'clip-path 600ms cubic-bezier(0.25, 1, 0.5, 1)',
                  transitionDelay: '100ms',
                }}
              />

              {/* Curtain 2: Gel Texture Image Drop Down Overlay on top of Cream Box (Top to Bottom) */}
              <div
                className="absolute top-0 left-0 w-full h-full z-10 overflow-hidden"
                style={{
                  clipPath: isRevealed
                    ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%)'
                    : 'polygon(0 0, 100% 0, 100% 0%, 0 0%)',
                  transition: 'clip-path 700ms cubic-bezier(0.25, 1, 0.5, 1)',
                  transitionDelay: '650ms',
                }}
              >
                <img
                  src={pub("/background image review section.png")}
                  alt="Review section background"
                  className="absolute inset-0 w-full h-full object-cover filter brightness-[0.95] contrast-[1.05] pointer-events-none"
                />
              </div>

              {/* Subtle Bottom Vignette Gradient */}
              <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none z-15" />

              {/* Static 3:4 Floating Product Card Frame (Does not scale or shift) */}
              <div className="my-auto flex justify-center items-center w-full relative z-20">
                <div className="relative w-[58%] max-w-[320px] aspect-[3/4] bg-white overflow-hidden shadow-2xl group">
                  {/* Top-Left 'New' Badge with Fade Dissolve */}
                  <AnimatePresence>
                    {current.id === 'testimonial-1' && (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="absolute top-3 left-3 bg-black text-white text-[10px] font-sans font-medium px-2 py-0.5 z-30 tracking-tight"
                      >
                        New
                      </motion.span>
                    )}
                  </AnimatePresence>

                  {/* Inner Product Image - Instant Smooth Crossfade Dissolve (No White Flash) */}
                  <div className="absolute inset-0 w-full h-full overflow-hidden">
                    <AnimatePresence initial={false}>
                      <motion.img
                        key={current.productImage}
                        src={current.productImage}
                        alt={current.productName}
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          const target = e.currentTarget as HTMLImageElement;
                          target.src = 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=600';
                        }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35, ease: 'easeInOut' }}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </AnimatePresence>
                  </div>

                  {/* Bottom-Right Blue Quick View Button */}
                  <button
                    onClick={() => onQuickView(current.productId)}
                    aria-label="View product"
                    className="absolute bottom-3 right-3 w-8 h-8 sm:w-9 sm:h-9 bg-[#2b62fb] hover:bg-[#1a51ea] active:scale-95 text-white flex items-center justify-center transition-transform shadow-md cursor-pointer z-30"
                  >
                    <ShoppingBag className="w-4 h-4 stroke-[2]" />
                  </button>
                </div>
              </div>

              {/* Bottom-Left White Product Name & Price Overlay with Smooth Dissolve */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id + '-title-overlay'}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute bottom-6 left-6 z-20 text-left"
                >
                  <h4 className="font-sans font-medium text-sm sm:text-base text-white tracking-tight leading-tight drop-shadow-sm">
                    {current.productName}
                  </h4>
                  <span className="text-xs sm:text-sm font-sans text-white/80 font-normal mt-0.5 block drop-shadow-2xs">
                    ${current.productPrice.toFixed(2)}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Review Quote with Immediate Stars/Author & Line-by-Line Baseline Animation */}
          <div className="md:col-span-6 flex flex-col items-center justify-center text-center min-h-[380px] py-4 px-2 sm:px-6">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id + '-review-content'}
                custom={direction}
                variants={textContainerVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center text-center space-y-6 w-full max-w-2xl"
              >
                {/* 1. Rating Stars - Slides in smoothly first with container */}
                <motion.div
                  initial={{ opacity: 0, x: direction > 0 ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center justify-center gap-1.5"
                >
                  <span className="text-xs font-sans text-zinc-500 font-normal mr-1">4/5</span>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < current.rating
                          ? 'fill-zinc-900 text-zinc-900'
                          : 'text-zinc-300 fill-transparent'
                      }`}
                    />
                  ))}
                </motion.div>

                {/* 2. Review Quote Lines - Wide layout matching screenshot 1 with smooth line-by-line baseline animation */}
                <div className="space-y-2 my-1.5 w-full max-w-2xl px-2 sm:px-4 mx-auto">
                  {quoteLines.map((line, idx) => (
                    <div key={idx} className="overflow-hidden py-0.5 block">
                      <motion.span
                        initial={{ y: '100%', opacity: 0 }}
                        animate={{ y: '0%', opacity: 1 }}
                        transition={{
                          duration: 0.8,
                          delay: 0.5 + idx * 0.22,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="block font-sans font-light text-2xl sm:text-3xl md:text-[32px] text-zinc-900 leading-[1.3] tracking-tight text-center"
                      >
                        {line}
                      </motion.span>
                    </div>
                  ))}
                </div>

                {/* 3. Author Avatar & Name - Slides in smoothly alongside stars */}
                <motion.div
                  initial={{ opacity: 0, x: direction > 0 ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center justify-center gap-3.5 pt-1"
                >
                  {/* Avatar Container with SVG Circle Progress */}
                  <div className="relative w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <svg className="absolute inset-0 w-12 h-12 -rotate-90 transform" viewBox="0 0 48 48">
                      {/* Grey Base Track */}
                      <circle
                        cx="24"
                        cy="24"
                        r="21"
                        className="stroke-zinc-200"
                        strokeWidth="2"
                        fill="transparent"
                      />
                      {/* Animated Filling Black Ring */}
                      <motion.circle
                        key={activeIndex + '-progress-ring'}
                        cx="24"
                        cy="24"
                        r="21"
                        className="stroke-zinc-900"
                        strokeWidth="2.5"
                        strokeDasharray="131.95"
                        initial={{ strokeDashoffset: 131.95 }}
                        animate={{ strokeDashoffset: 0 }}
                        transition={{ duration: AUTOPLAY_DURATION / 1000, ease: 'linear' }}
                        strokeLinecap="round"
                        fill="transparent"
                      />
                    </svg>

                    {/* Customer Avatar Image */}
                    <img
                      src={current.avatar}
                      alt={current.author}
                      referrerPolicy="no-referrer"
                      className="w-9 h-9 rounded-full object-cover z-10"
                    />
                  </div>

                  <div className="text-left">
                    <h5 className="font-sans font-semibold text-sm text-zinc-900">{current.author}</h5>
                    <span className="text-xs font-sans text-zinc-500 block font-normal">{current.role}</span>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Interactive Dot Pagination Controls */}
            <div className="flex items-center justify-center gap-3 pt-8">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectTab(idx)}
                  aria-label={`Go to review ${idx + 1}`}
                  className="p-1.5 focus:outline-none cursor-pointer group"
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? 'w-2.5 h-2.5 bg-zinc-900 shadow-2xs'
                        : 'w-2.5 h-2.5 bg-transparent border border-zinc-400 group-hover:border-zinc-800'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}




