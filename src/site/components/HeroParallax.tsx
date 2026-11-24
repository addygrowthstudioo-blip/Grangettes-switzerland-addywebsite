// @ts-nocheck -- original site code, kept exactly as provided (written for looser TS settings)
import React, { useState, useEffect } from 'react';
import { pub } from '../publicAssets';
import { motion, AnimatePresence } from 'motion/react';
import { Play } from 'lucide-react';
import { IMAGES } from '../data';

interface Slide {
  id: string;
  title: string;
  subtitle: string;
  mobileImage: string;
  desktopImage: string;
  buttonText: string;
  productId: string;
}

const SLIDES: Slide[] = [
  {
    id: 'slide-1',
    title: 'Made for Your Skin',
    subtitle: 'Formulated for the way you actually live.',
    mobileImage: pub('/HERO SECTION IMAGE 1 MOBILE VERSION.png'),
    desktopImage: pub('/HERO SECTION IMAGE 1.png'),
    buttonText: 'SHOP NOW',
    productId: 'silkform-lifting-gel'
  },
  {
    id: 'slide-2',
    title: 'Beauty in Balance',
    subtitle: 'Skincare that feels right.',
    mobileImage: pub('/HERO SECTION IMAGE 2 MOBILE VERSION.png'),
    desktopImage: pub('/HERO SECTION IMAGE 2.png'),
    buttonText: 'SHOP NOW',
    productId: 'daily-reset-set'
  },
  {
    id: 'slide-3',
    title: 'The Essential Formula',
    subtitle: 'Everything your skin needs.',
    mobileImage: pub('/HERO SECTION IMAGE 3 MOBILE VERSION.png'),
    desktopImage: pub('/HERO SECTION IMAGE 3.png'),
    buttonText: 'SHOP NOW',
    productId: 'softpress-body-emulsion'
  }
];

interface HeroParallaxProps {
  onShopClick: (productId: string) => void;
}

export default function HeroParallax({ onShopClick }: HeroParallaxProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const SLIDE_DURATION = 6000; // 6 seconds per slide

  // Autoplay and Progress timer loop
  useEffect(() => {
    if (!isPlaying) return;

    const intervalTime = 30; // Update progress every 30ms for silky smooth bar
    const step = (intervalTime / SLIDE_DURATION) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          return 100;
        }
        return prev + step;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isPlaying, currentSlide]);

  // Handle slide advance when progress reaches 100%
  useEffect(() => {
    if (progress >= 100) {
      setCurrentSlide((current) => (current + 1) % SLIDES.length);
      setProgress(0);
    }
  }, [progress]);

  const goToSlide = (idx: number) => {
    setCurrentSlide(idx);
    setProgress(0);
  };

  const nextSlide = () => {
    goToSlide((currentSlide + 1) % SLIDES.length);
  };

  const prevSlide = () => {
    goToSlide((currentSlide - 1 + SLIDES.length) % SLIDES.length);
  };

  return (
    <div id="hero-slideshow" className="relative h-screen min-h-[600px] w-full overflow-hidden bg-black border-b border-zinc-200/40 transition-colors duration-300">
      
      {/* Background Parallax Slide Layer */}
      <AnimatePresence mode="sync">
        <motion.div
          key={currentSlide}
          initial={{ y: 0, zIndex: 10 }}
          animate={{ y: 0, zIndex: 10 }}
          exit={{ y: "-100%", zIndex: 20 }}
          transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 w-full h-full overflow-hidden bg-black"
        >
          {/* Subtle elegant darker gradient overlay for white typography readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30 z-10" />

          {/* Background Image with smooth transition and elegant zoom-out effect */}
          {/* Mobile Image */}
          <motion.img
            src={SLIDES[currentSlide].mobileImage}
            alt={SLIDES[currentSlide].title}
            referrerPolicy="no-referrer"
            onError={(e) => {
              const target = e.currentTarget;
              target.onerror = null;
              target.src = IMAGES.heroSilkform;
            }}
            initial={{ scale: 1.15 }}
            animate={{ scale: 1.0 }}
            exit={{ scale: 1.0 }}
            transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full object-cover lg:hidden"
          />
          {/* Desktop Image */}
          <motion.img
            src={SLIDES[currentSlide].desktopImage}
            alt={SLIDES[currentSlide].title}
            referrerPolicy="no-referrer"
            onError={(e) => {
              const target = e.currentTarget;
              target.onerror = null;
              target.src = IMAGES.heroSilkform;
            }}
            initial={{ scale: 1.15 }}
            animate={{ scale: 1.0 }}
            exit={{ scale: 1.0 }}
            transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full object-cover hidden lg:block"
          />

          {/* Floating Interactive Product Info */}
          <div className="absolute inset-0 z-20 flex flex-col justify-end p-6 sm:p-12 md:p-16 max-w-7xl mx-auto pointer-events-none pb-28 sm:pb-24">
            <motion.div
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="max-w-3xl space-y-2"
            >
              {/* Heading - Elegant light/normal weight typography (Matches Screenshot 1 & 2) */}
              <h1
                className="text-3xl sm:text-[40px] md:text-7xl lg:text-[80px] font-sans font-light tracking-tight text-white leading-[1.1] md:leading-[1.05] drop-shadow-sm"
                id="hero-title-text"
              >
                {SLIDES[currentSlide].title}
              </h1>

              {/* Subtitle / Description below the title (Matches Screenshot 1) */}
              <p
                className="text-xs sm:text-sm md:text-base text-zinc-100/90 font-sans tracking-wide leading-relaxed max-w-lg mt-2 drop-shadow-sm"
                id="hero-subtitle-text"
              >
                {SLIDES[currentSlide].subtitle}
              </p>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Manual Slide Navigation Controls & Autoplay State (Play/Pause) */}
      <div className="absolute right-6 sm:right-12 md:right-16 bottom-12 z-25 flex items-center gap-4">
        
        {/* Pagination indicators (Matches Screenshot Circular controls) */}
        <div className="flex gap-3 items-center">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              className={`w-3.5 h-3.5 rounded-full border border-white/80 transition-all cursor-pointer flex items-center justify-center ${
                idx === currentSlide ? 'bg-white border-white' : 'bg-transparent'
              }`}
              title={`Go to Slide ${idx + 1}`}
              id={`hero-dot-indicator-${idx}`}
            >
              {idx === currentSlide && (
                <div className="w-1 h-1 rounded-full bg-zinc-950" />
              )}
            </button>
          ))}
        </div>

        {/* Play/Pause Button */}
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-8 h-8 rounded-full border border-white/80 flex items-center justify-center text-white hover:bg-white/15 transition-colors cursor-pointer"
          title={isPlaying ? "Pause Autoplay" : "Play Autoplay"}
          id="hero-play-pause-btn"
        >
          {isPlaying ? (
            <div className="flex gap-0.5 justify-center items-center">
              <div className="w-[2px] h-2.5 bg-white rounded-full" />
              <div className="w-[2px] h-2.5 bg-white rounded-full" />
            </div>
          ) : (
            <Play className="w-2.5 h-2.5 fill-current text-white stroke-[1.5] translate-x-0.5" />
          )}
        </button>
      </div>

      {/* Train Progress Line passing from left-to-right (Matches User Description) */}
      <div className="absolute bottom-0 left-0 w-full h-[4px] bg-white/25 z-30" id="hero-train-track">
        <motion.div
          className="h-full bg-white shadow-sm"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.03, ease: "linear" }}
          id="hero-train-indicator"
        />
      </div>

    </div>
  );
}
