// @ts-nocheck -- original site code, kept exactly as provided (written for looser TS settings)
import React, { useState, useEffect } from 'react';
import { pub } from '../publicAssets';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { IMAGES } from '../data';
import { Product } from '../types';
import { useCatalog } from '../CatalogContext';

interface SeasonSaleSectionProps {
  onQuickView?: (product: Product) => void;
}

const INITIAL_SALE_ITEMS = [
  {
    id: 'makeup-cleansing-face-lotion',
    badge: '41%',
    title: 'Make-up cleansing face lotion',
    price: '$35.00',
    originalPrice: '$45.00',
    image: pub('/make-up cleansing face lotion about product image left.png'),
  },
  {
    id: 'soothing-face-cream',
    badge: '30%',
    title: 'Soothing face cream',
    price: '$42.00',
    originalPrice: '$60.00',
    image: pub('/soothing face cream about product left image.png'),
  },
  {
    id: 'purifying-face-gel',
    badge: '26%',
    title: 'Purifying face gel',
    price: '$28.00',
    originalPrice: '$38.00',
    image: pub('/purifying face gel about product left image.png'),
  },
];

export default function SeasonSaleSection({ onQuickView }: SeasonSaleSectionProps) {
  const PRODUCTS = useCatalog();
  
  const [saleItems, setSaleItems] = useState<any[]>([]);

  useEffect(() => {
    if (PRODUCTS.length > 0) {
      setSaleItems([
        { ...INITIAL_SALE_ITEMS[0], productRef: PRODUCTS.find(p => p.name.toLowerCase().includes('lotion') || p.name.toLowerCase().includes('cleansing')) || PRODUCTS[0] },
        { ...INITIAL_SALE_ITEMS[1], productRef: PRODUCTS.find(p => p.name.toLowerCase().includes('soothing')) || PRODUCTS[1] || PRODUCTS[0] },
        { ...INITIAL_SALE_ITEMS[2], productRef: PRODUCTS.find(p => p.name.toLowerCase().includes('purifying')) || PRODUCTS[2] || PRODUCTS[0] },
      ]);
    }
  }, [PRODUCTS]);

  // Live Timer State (Counts down live)
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 2,
    minutes: 59,
    seconds: 49,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        } else {
          return { days: 3, hours: 2, minutes: 59, seconds: 59 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Active Product Index for "Never Seen Better" Carousel
  const [activeIndex, setActiveIndex] = useState(0);

  // Automatic slideshow every 4 seconds
  useEffect(() => {
    if (saleItems.length === 0) return;
    const autoSlide = setInterval(() => {
      setActiveIndex((prev) => (prev >= saleItems.length - 1 ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(autoSlide);
  }, [saleItems.length]);

  const handlePrev = () => {
    if (saleItems.length === 0) return;
    setActiveIndex((prev) => (prev === 0 ? saleItems.length - 1 : prev - 1));
  };

  const handleNext = () => {
    if (saleItems.length === 0) return;
    setActiveIndex((prev) => (prev === saleItems.length - 1 ? 0 : prev + 1));
  };

  if (saleItems.length === 0) return null;

  const currentItem = saleItems[activeIndex];

  return (
    <section className="w-full bg-white dark:bg-white text-zinc-900 mt-6 sm:mt-10 mb-0 py-0 border-y border-zinc-200/80 overflow-hidden select-none">
      <div className="grid grid-cols-1 lg:grid-cols-2 w-full min-h-[600px] lg:min-h-[700px]">
        {/* LEFT COLUMN: Season Sale Banner + Live Countdown in Center + Marquee at Bottom */}
        <div className="relative w-full h-full min-h-[540px] lg:min-h-[700px] flex flex-col justify-between bg-zinc-900 text-white overflow-hidden">
          {/* Background Beauty Image Layer with Smooth Drop-Down Animation */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="absolute inset-0 pointer-events-none overflow-hidden"
          >
            {/* Cream Box Layer (Smooth top-to-bottom drop down first) */}
            <motion.div
              variants={{
                hidden: { clipPath: 'inset(0% 0% 100% 0%)' },
                visible: {
                  clipPath: 'inset(0% 0% 0% 0%)',
                  transition: { duration: 0.7, ease: [0.25, 1, 0.5, 1] },
                },
              }}
              className="absolute inset-0 bg-[#EFECE6] z-0"
            />

            {/* Real Image Layer (Smooth top-to-bottom drop down second, over cream box) */}
            <motion.div
              variants={{
                hidden: { clipPath: 'inset(0% 0% 100% 0%)' },
                visible: {
                  clipPath: 'inset(0% 0% 0% 0%)',
                  transition: { duration: 0.7, delay: 0.65, ease: [0.25, 1, 0.5, 1] },
                },
              }}
              className="absolute inset-0 z-10"
            >
              {/* Desktop Image */}
              <img
                src={pub("/70%25 off laptop version image left side.png")}
                alt="Season Sale Skincare Model Desktop"
                className="hidden md:block w-full h-full object-cover object-center"
              />
              {/* Mobile Image */}
              <img
                src={pub("/70%25 off mobile version image left side.png")}
                alt="Season Sale Skincare Model Mobile"
                className="block md:hidden w-full h-full object-cover object-center"
              />
              {/* Soft Dark Vignette Gradient */}
              <div className="absolute inset-0 bg-black/25" />
            </motion.div>
          </motion.div>

          {/* TOP SCROLLING MARQUEE BAR OVER THE IMAGE */}
          <div className="relative z-10 w-full overflow-hidden bg-black/25 backdrop-blur-xs py-3 border-b border-white/10">
            <div className="flex whitespace-nowrap animate-marquee">
              {[...Array(8)].map((_, i) => (
                <span key={`top-${i}`} className="text-xs sm:text-[13px] font-sans tracking-widest uppercase text-white/90 font-light mx-4 flex items-center gap-4">
                  <span>Meet Season Sale</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white/70 inline-block" />
                </span>
              ))}
              {[...Array(8)].map((_, i) => (
                <span key={`top-dup-${i}`} className="text-xs sm:text-[13px] font-sans tracking-widest uppercase text-white/90 font-light mx-4 flex items-center gap-4">
                  <span>Meet Season Sale</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white/70 inline-block" />
                </span>
              ))}
            </div>
          </div>

          {/* CENTER BANNER CONTENT WITH COUNTDOWN TIMER */}
          <div className="relative z-10 my-auto text-center px-6 py-8 max-w-xl mx-auto flex flex-col items-center">
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-sans font-normal tracking-tight text-white mb-3"
            >
              Up to 70% off
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-sm sm:text-base font-sans font-light text-white/90 tracking-wide mb-8"
            >
              Give the gift of total skin confidence.
            </motion.p>

            {/* Live Countdown Timer Grid (Centered in Banner) */}
            <div className="w-full max-w-md grid grid-cols-4 divide-x divide-white/25 text-center py-2">
              {/* Days */}
              <div className="flex flex-col items-center px-2">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-sans font-normal text-white leading-none mb-1.5">
                  {String(timeLeft.days).padStart(2, '0')}
                </span>
                <span className="text-[11px] sm:text-xs font-sans text-white/80 lowercase tracking-wider font-light">
                  days
                </span>
              </div>

              {/* Hours */}
              <div className="flex flex-col items-center px-2">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-sans font-normal text-white leading-none mb-1.5">
                  {String(timeLeft.hours).padStart(2, '0')}
                </span>
                <span className="text-[11px] sm:text-xs font-sans text-white/80 lowercase tracking-wider font-light">
                  hours
                </span>
              </div>

              {/* Minutes */}
              <div className="flex flex-col items-center px-2">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-sans font-normal text-white leading-none mb-1.5">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </span>
                <span className="text-[11px] sm:text-xs font-sans text-white/80 lowercase tracking-wider font-light">
                  minutes
                </span>
              </div>

              {/* Seconds */}
              <div className="flex flex-col items-center px-2">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-sans font-normal text-white leading-none mb-1.5 tabular-nums">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </span>
                <span className="text-[11px] sm:text-xs font-sans text-white/80 lowercase tracking-wider font-light">
                  seconds
                </span>
              </div>
            </div>
          </div>

          {/* BOTTOM SCROLLING MARQUEE BAR OVER THE IMAGE */}
          <div className="relative z-10 w-full overflow-hidden bg-black/25 backdrop-blur-xs py-3 border-t border-white/10">
            <div className="flex whitespace-nowrap animate-marquee">
              {[...Array(8)].map((_, i) => (
                <span key={i} className="text-xs sm:text-[13px] font-sans tracking-widest uppercase text-white/90 font-light mx-4 flex items-center gap-4">
                  <span>Meet Season Sale</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white/70 inline-block" />
                </span>
              ))}
              {[...Array(8)].map((_, i) => (
                <span key={`dup-${i}`} className="text-xs sm:text-[13px] font-sans tracking-widest uppercase text-white/90 font-light mx-4 flex items-center gap-4">
                  <span>Meet Season Sale</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white/70 inline-block" />
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: "Never Seen Better" Interactive Product Carousel (3:4 Ratio + Smooth Slide) */}
        <div className="relative w-full h-full bg-[#F4F4F2] dark:bg-[#F4F4F2] text-zinc-900 flex flex-col justify-between p-6 sm:p-10 lg:p-12">
          {/* Header */}
          <div className="text-center pt-2 sm:pt-4 mb-4">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-normal text-zinc-900 tracking-tight">
              Never Seen Better
            </h2>
          </div>

          {/* Interactive Product Showcase Box */}
          <div className="relative max-w-[400px] mx-auto w-full flex-1 flex flex-col justify-center my-auto">
            {/* Image Container Frame (3:4 Tall Aspect Ratio) */}
            <div className="relative w-full aspect-[3/4] bg-[#E8E7E2] rounded-3xs overflow-hidden group shadow-2xs flex items-center justify-center p-6">
              {/* Discount Badge in Top Right */}
              <div className="absolute top-5 right-6 text-right z-10 pointer-events-none">
                <span className="block text-2xl sm:text-3xl font-sans font-normal text-zinc-800 leading-none">
                  {currentItem.badge}
                </span>
                <span className="block text-[10px] uppercase tracking-widest text-zinc-500 font-sans font-medium mt-0.5">
                  SALE
                </span>
              </div>

              {/* Smooth Hardware-Accelerated Right-to-Left Slide Track */}
              <div className="relative w-full h-full overflow-hidden rounded-3xs">
                <motion.div
                  className="flex w-[300%] h-full"
                  animate={{ x: `-${activeIndex * 33.333333}%` }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  {saleItems.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => onQuickView && onQuickView(item.productRef)}
                      className="w-[33.333333%] h-full flex items-center justify-center p-6 cursor-pointer"
                    >
                      <img
                        src={item.productRef?.image || item.image}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="max-h-[85%] max-w-[85%] object-contain object-center drop-shadow-md select-none transition-transform duration-300 hover:scale-105"
                      />
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Left Arrow Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 p-2 text-zinc-700 hover:text-zinc-950 transition-colors cursor-pointer z-20"
                aria-label="Previous product"
              >
                <ChevronLeft className="w-6 h-6 stroke-[1.2]" />
              </button>

              {/* Right Arrow Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 text-zinc-700 hover:text-zinc-950 transition-colors cursor-pointer z-20"
                aria-label="Next product"
              >
                <ChevronRight className="w-6 h-6 stroke-[1.2]" />
              </button>
            </div>

            {/* Product Title and Price Row */}
            <div className="w-full flex items-center justify-between pt-4 pb-1 text-xs sm:text-sm font-sans text-zinc-900">
              <span
                onClick={() => onQuickView && onQuickView(currentItem.productRef)}
                className="font-normal hover:underline cursor-pointer text-zinc-900 tracking-wide"
              >
                {currentItem.productRef?.name || currentItem.title}
              </span>
              <div className="flex items-center gap-2">
                <span className="font-medium text-zinc-900">From ${currentItem.productRef?.price?.toFixed(2) || currentItem.price}</span>
                {currentItem.productRef?.originalPrice ? (
                  <span className="text-zinc-400 line-through text-xs">${currentItem.productRef.originalPrice.toFixed(2)}</span>
                ) : currentItem.originalPrice ? (
                  <span className="text-zinc-400 line-through text-xs">{currentItem.originalPrice}</span>
                ) : null}
              </div>
            </div>

            {/* Pagination Indicator Dots */}
            <div className="flex items-center justify-center gap-2.5 pt-4">
              {saleItems.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`transition-all cursor-pointer rounded-full ${
                    activeIndex === idx
                      ? 'w-2.5 h-2.5 bg-zinc-900 ring-2 ring-zinc-400 ring-offset-2 ring-offset-[#F4F4F2]'
                      : 'w-2 h-2 bg-zinc-400/80 hover:bg-zinc-700'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


