// @ts-nocheck -- original site code, kept exactly as provided (written for looser TS settings)
import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { IMAGES } from '../data';
import { Product } from '../types';
import RollingText from './RollingText';
import { useCatalog } from '../CatalogContext';

interface MostLovedSectionProps {
  onQuickView: (product: Product) => void;
  id?: string;
}

interface MostLovedCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

const MostLovedCard: React.FC<MostLovedCardProps> = ({ product, onQuickView }) => {
  const [imgIndex, setImgIndex] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Array of gallery images for each product
  const gallery = [
    product.image,
    product.hoverImage || IMAGES.creamTexture
  ];

  const displayName = product.name === 'Velvetsheild Body Balm' 
    ? 'Velvetshield Body Balm' 
    : product.name;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setHasInteracted(true);
    setImgIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setHasInteracted(true);
    setImgIndex((prev) => (prev + 1) % gallery.length);
  };

  const handleMouseEnter = () => {
    if (!hasInteracted && gallery.length > 1) {
      setImgIndex(1);
    }
  };

  const handleMouseLeave = () => {
    setHasInteracted(false);
    setImgIndex(0);
  };

  return (
    <div
      onClick={() => onQuickView(product)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="w-[calc(50%-6px)] sm:w-[calc(50%-8px)] md:w-[calc(33.333%-14px)] lg:w-[calc(25%-18px)] shrink-0 snap-start group relative flex flex-col cursor-pointer select-none"
    >
      {/* Image Wrapper Container */}
      <div className="aspect-[0.82/1] sm:aspect-[3/4] bg-[#f0f0f2] overflow-hidden relative border border-zinc-100/40">
        {/* Image Track Container with Smooth Horizontal Sliding */}
        <div
          className="w-full h-full flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${imgIndex * 100}%)` }}
        >
          {gallery.map((imgSrc, idx) => (
            <img
              key={idx}
              src={imgSrc}
              alt={`${displayName} ${idx + 1}`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center shrink-0 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          ))}
        </div>

        {/* "New" Badge - Top Left */}
        {product.isNew && (
          <span className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 bg-black text-white font-sans text-[10px] sm:text-[11px] font-medium tracking-tight px-2.5 py-0.5 z-10">
            New
          </span>
        )}

        {/* Desktop Image Navigation Arrows (< and > inside card image on hover) */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous image"
          className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/80 hover:bg-white text-zinc-900 items-center justify-center shadow-xs z-20 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 stroke-[2]" />
        </button>
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next image"
          className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/80 hover:bg-white text-zinc-900 items-center justify-center shadow-xs z-20 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
        >
          <ChevronRight className="w-4 h-4 stroke-[2]" />
        </button>

        {/* Desktop Quick View Full-Width Bottom Bar Button (Matches Screenshot 1 with gap above line) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="hidden md:block absolute bottom-3.5 left-0 w-full bg-[#262626] hover:bg-black text-white font-sans text-xs font-medium tracking-wide py-2.5 text-center transition-all opacity-0 group-hover:opacity-100 cursor-pointer z-20 shadow-xs group/btn"
        >
          <RollingText text="Quick view" />
        </button>

        {/* Mobile Quick View Eye Icon Button - Bottom Right (Matches Video 00:40 - 00:58) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          aria-label={`Quick view ${displayName}`}
          className="md:hidden absolute bottom-2.5 right-2.5 bg-[#262626] hover:bg-black text-white p-2 shadow-xs z-20 transition-transform active:scale-95 cursor-pointer"
        >
          <Eye className="w-4 h-4 stroke-[1.75]" />
        </button>

        {/* Segmented Image Indicator Bar at bottom edge */}
        <div className="absolute bottom-0 left-0 w-full h-[3px] bg-[#d9d8d6]/80 flex z-10">
          {gallery.map((_, idx) => (
            <div
              key={idx}
              className={`h-full flex-1 transition-all duration-300 ${
                idx === imgIndex ? 'bg-zinc-900' : 'bg-transparent'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Product Text Details */}
      <div className="mt-3 space-y-0.5 sm:space-y-1">
        <h3 className="text-[14px] sm:text-[15px] font-sans font-normal text-zinc-900 tracking-tight leading-snug line-clamp-2">
          {displayName}
        </h3>
        <p className="text-[13px] sm:text-[14px] font-sans tracking-tight text-zinc-900 flex items-center gap-2">
          <span>${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="text-zinc-400 line-through text-[12px] sm:text-[13px] font-normal">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </p>
      </div>
    </div>
  );
}

export default function MostLovedSection({ onQuickView, id = "most-loved" }: MostLovedSectionProps) {
  const PRODUCTS = useCatalog();
  const scrollRef = useRef<HTMLDivElement>(null);

  // Featured order matching real website video
  const targetIds = [
    'everyday-glow-set',
    'silkform-lifting-gel',
    'softpress-body-emulsion',
    'velvetsheild-body-balm',
    'goldelixir-face-oil',
    'aquaveil-micellar-toner',
    'daily-reset-set',
    'glowtone-radiance-cream'
  ];

  let lovedProducts = targetIds
    .map(id => PRODUCTS.find(p => p.id === id))
    .filter((p): p is Product => !!p);

  if (lovedProducts.length === 0) {
    lovedProducts = PRODUCTS.slice(0, 8);
  }

  const handleScrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -scrollRef.current.clientWidth, behavior: 'smooth' });
    }
  };

  const handleScrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: scrollRef.current.clientWidth, behavior: 'smooth' });
    }
  };

  return (
    <section 
      id={id} 
      className="py-10 sm:py-14 md:py-16 px-4 sm:px-6 md:px-8 lg:px-12 bg-white dark:bg-white border-b border-zinc-200/60 transition-colors duration-300 relative"
    >
      <div id="catalog" className="absolute -top-20 left-0 pointer-events-none" />
      <div className="w-full max-w-[1600px] mx-auto">
        
        {/* Section Header with Navigation Arrows matching Screenshot 2 & Video */}
        <div className="w-full border-b border-zinc-200/90 pb-3.5 mb-6 sm:mb-8 flex items-end justify-between">
          <div>
            <span className="text-[13px] text-zinc-400 font-sans tracking-tight block mb-1">
              Products
            </span>
            <h2 className="text-3xl sm:text-[38px] lg:text-[40px] font-sans font-normal tracking-tight text-zinc-900 leading-none">
              Most Loved
            </h2>
          </div>

          {/* Navigation Arrows < and > */}
          <div className="flex items-center gap-2.5 text-zinc-800">
            <button
              type="button"
              onClick={handleScrollLeft}
              aria-label="Previous products"
              className="p-1 hover:text-black cursor-pointer transition-transform active:scale-90"
            >
              <ChevronLeft className="w-6 h-6 stroke-[1.25]" />
            </button>
            <button
              type="button"
              onClick={handleScrollRight}
              aria-label="Next products"
              className="p-1 hover:text-black cursor-pointer transition-transform active:scale-90"
            >
              <ChevronRight className="w-6 h-6 stroke-[1.25]" />
            </button>
          </div>
        </div>

        {/* Horizontal Scrolling Products Row */}
        <div
          ref={scrollRef}
          className="flex items-start gap-3 sm:gap-4 md:gap-6 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-3 w-full"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {lovedProducts.map((product) => (
            <MostLovedCard
              key={product.id}
              product={product}
              onQuickView={onQuickView}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
