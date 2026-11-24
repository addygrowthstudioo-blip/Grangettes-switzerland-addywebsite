// @ts-nocheck -- original site code, kept exactly as provided (written for looser TS settings)
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { pub } from '../publicAssets';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Truck,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Share2,
  Check,
  Facebook,
  Twitter,
  Instagram,
  Cloud,
  RotateCcw,
  Lock,
  Plus,
  Minus,
  X,
  ShoppingBag,
  Star,
  MessageSquare,
  Camera,
  Video,
  Upload,
  Info,
  HelpCircle,
  CheckCircle2,
  ThumbsUp,
  Download
} from 'lucide-react';
import { Product } from '../types';
import { IMAGES } from '../data';
import RollingText from './RollingText';
import { useCatalog } from '../CatalogContext';

interface ProductDetailPageProps {
  product: Product;
  onBackToHome: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, size: string, quantity: number) => void;
  showToast: (msg: string) => void;
}

function InteractiveGallery({ photos }: { photos: { url: string; caption: string }[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeHover, setActiveHover] = useState<{
    index: number | null;
    side: 'prev' | 'next';
    x: number;
    y: number;
  }>({ index: null, side: 'next', x: 0, y: 0 });

  // Mouse dragging state for smooth manual dragging
  const isMouseDown = useRef(false);
  const startX = useRef(0);
  const startScrollLeft = useRef(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const LOOPED_PHOTOS = [...photos, ...photos, ...photos];

  // Smooth continuous requestAnimationFrame auto-scroll
  const scrollPosRef = useRef(0);

  useEffect(() => {
    let animId: number;
    let lastTime = performance.now();

    if (scrollRef.current) {
      scrollPosRef.current = scrollRef.current.scrollLeft;
    }

    const step = (time: number) => {
      const delta = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;

      if (scrollRef.current && !isMouseDown.current) {
        // Continuous, buttery-smooth horizontal auto scroll (~42px / sec)
        scrollPosRef.current += 42 * delta;
        const singleSetWidth = scrollRef.current.scrollWidth / 3;

        if (singleSetWidth > 0) {
          if (scrollPosRef.current >= singleSetWidth * 2) {
            scrollPosRef.current -= singleSetWidth;
          } else if (scrollPosRef.current <= 0) {
            scrollPosRef.current += singleSetWidth;
          }
        }
        scrollRef.current.scrollLeft = scrollPosRef.current;
      } else if (scrollRef.current && isMouseDown.current) {
        scrollPosRef.current = scrollRef.current.scrollLeft;
      }
      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, []);

  const scrollByAmount = (amount: number) => {
    if (scrollRef.current) {
      scrollRef.current.style.scrollBehavior = 'smooth';
      scrollRef.current.scrollBy({ left: amount });
      scrollPosRef.current += amount;
      setTimeout(() => {
        if (scrollRef.current) {
          scrollRef.current.style.scrollBehavior = 'auto';
        }
      }, 500);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    isMouseDown.current = true;
    startX.current = e.pageX - (scrollRef.current?.offsetLeft || 0);
    startScrollLeft.current = scrollRef.current?.scrollLeft || 0;
  };

  const handleMouseLeaveContainer = () => {
    isMouseDown.current = false;
    setIsDragging(false);
    setIsHovered(false);
    setActiveHover((prev) => ({ ...prev, index: null }));
  };

  const handleMouseUp = () => {
    isMouseDown.current = false;
    setIsHovered(false);
    setTimeout(() => setIsDragging(false), 50);
  };

  const handleMouseMoveContainer = (e: React.MouseEvent) => {
    if (!isMouseDown.current || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    if (Math.abs(walk) > 5) {
      setIsDragging(true);
    }
    scrollRef.current.scrollLeft = startScrollLeft.current - walk;
  };

  const handleCardMouseMove = (index: number, e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging) {
      setActiveHover((prev) => ({ ...prev, index: null }));
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const side = x < rect.width / 2 ? 'prev' : 'next';
    setActiveHover({ index, side, x, y });
  };

  const handleCardClick = (index: number, e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const cardWidth = rect.width;
    const clickX = e.clientX - rect.left;
    const scrollStep = cardWidth + 24; // width + gap
    if (clickX < cardWidth / 2) {
      scrollByAmount(-scrollStep);
    } else {
      scrollByAmount(scrollStep);
    }
  };

  return (
    <div className="w-full">
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-sans font-light text-zinc-900">
          Gallery
        </h2>
      </div>

      {/* Manual smooth scroll container */}
      <div
        ref={scrollRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeaveContainer}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMoveContainer}
        onTouchStart={() => setIsHovered(true)}
        onTouchEnd={() => setIsHovered(false)}
        className="flex gap-4 sm:gap-6 overflow-x-auto py-2 cursor-grab active:cursor-grabbing select-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      >
        {LOOPED_PHOTOS.map((item, idx) => (
          <div
            key={`${item.caption}-${idx}`}
            onMouseMove={(e) => handleCardMouseMove(idx, e)}
            onMouseLeave={() => setActiveHover((prev) => ({ ...prev, index: null }))}
            onClick={(e) => handleCardClick(idx, e)}
            className="flex-shrink-0 w-[280px] sm:w-[340px] lg:w-[380px] aspect-[3/4] relative group rounded-none overflow-hidden bg-zinc-100 cursor-pointer"
          >
            <img
              src={item.url}
              alt={item.caption}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103 pointer-events-none"
            />
            {/* PREV / NEXT floating cursor badge matching real website */}
            {activeHover.index === idx && !isDragging && (
              <div
                className="pointer-events-none absolute z-30 bg-black text-white text-[10px] font-mono tracking-widest px-3 py-1 uppercase shadow-lg border border-white/10"
                style={{
                  left: `${activeHover.x}px`,
                  top: `${activeHover.y}px`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                {activeHover.side === 'prev' ? 'PREV' : 'NEXT'}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function BeforeAfterComparison({
  beforeImage = "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1600",
  afterImage = "https://images.unsplash.com/photo-1512290900676-26c2a48f4131?auto=format&fit=crop&q=80&w=1600",
}: {
  beforeImage?: string;
  afterImage?: string;
}) {
  const [sliderPos, setSliderPos] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [hasAnimated, setHasAnimated] = useState<boolean>(false);
  const isDraggingRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    isDraggingRef.current = isDragging;
  }, [isDragging]);

  useEffect(() => {
    if (!containerRef.current || hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          let start = performance.now();
          const duration = 1200; // 1.2s for a quick left-right preview

          const animate = (time: number) => {
            if (isDraggingRef.current) return; // Abort if user interacts

            let elapsed = time - start;
            let progress = Math.min(elapsed / duration, 1);

            // Sine wave for smooth left-right-center motion
            // sin(progress * Math.PI * 2) goes 0 -> 1 -> 0 -> -1 -> 0
            // We want it to go left first (so -15% from 50%)
            const newPos = 50 + Math.sin(progress * Math.PI * 2) * -15;
            setSliderPos(newPos);

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setSliderPos(50);
            }
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.6 } // Trigger when 60% of the section is visible
    );

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, [hasAnimated]);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pos = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(pos);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    handleMove(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  return (
    <section className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 md:px-12 py-8 sm:py-12 border-t border-zinc-200/80">
      <div className="relative w-full max-w-[1280px] mx-auto">
        {/* 16:9 Frame Container */}
        <div
          ref={containerRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={(e) => {
            setIsDragging(true);
            if (e.touches.length > 0) handleMove(e.touches[0].clientX);
          }}
          onTouchMove={handleTouchMove}
          onTouchEnd={() => setIsDragging(false)}
          className="relative w-full aspect-[16/9] rounded-none overflow-hidden select-none cursor-ew-resize shadow-xl border border-zinc-200/80 bg-[#EFECE6]"
        >
          {/* AFTER IMAGE (Underneath / Full Width) */}
          <img
            src={afterImage}
            alt="After skin treatment"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />

          {/* BEFORE IMAGE (Clipped overlay on the left) */}
          <div
            className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
            style={{
              clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
            }}
          >
            <img
              src={beforeImage}
              alt="Before skin treatment"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* VERTICAL DIVIDER LINE */}
          <div
            className="absolute top-0 bottom-0 w-[2px] bg-white z-10 shadow-[0_0_8px_rgba(0,0,0,0.4)] pointer-events-none"
            style={{ left: `${sliderPos}%` }}
          />

          {/* CENTER CIRCULAR HANDLE BUTTON WITH '||' */}
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white text-zinc-900 flex items-center justify-center shadow-2xl z-20 cursor-ew-resize border border-zinc-200/80 active:scale-95 transition-transform"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="flex items-center gap-1">
              <div className="w-0.5 h-3.5 sm:h-4 bg-zinc-800 rounded-full" />
              <div className="w-0.5 h-3.5 sm:h-4 bg-zinc-800 rounded-full" />
            </div>
          </div>

          {/* BEFORE BADGE (Bottom Left) */}
          <div className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 z-20 bg-[#2C2C2C]/85 backdrop-blur-md text-white text-[9px] sm:text-[11px] font-sans font-medium tracking-widest uppercase px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-md shadow-md select-none pointer-events-none">
            BEFORE
          </div>

          {/* AFTER BADGE (Bottom Right) */}
          <div className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 z-20 bg-[#2C2C2C]/85 backdrop-blur-md text-white text-[9px] sm:text-[11px] font-sans font-medium tracking-widest uppercase px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-md shadow-md select-none pointer-events-none">
            AFTER
          </div>
        </div>
      </div>
    </section>
  );
}

function NourishSkinSection({ product }: { product: Product }) {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const getVideoSrc = () => {
    const name = product.name.toLowerCase();
    if (name === 'anti-ageing face cream') return pub('/anti-ageing face cream video.mp4');
    if (name === 'eye contour gel') return pub('/eye contour gel video.mp4');
    if (name === 'soothing face cream') return pub('/soothing face cream video.mp4');
    if (name === 'purifying face gel') return pub('/purifying face gel video.mp4');
    if (name === 'regenerating body milk') return pub('/regenerating body milk video.mp4');
    if (name === 'make-up cleansing face lotion') return pub('/make-up cleansing face lotion video.mp4');
    return 'https://assets.mixkit.co/videos/preview/mixkit-woman-holding-a-skincare-bottle-42792-large.mp4';
  };

  const getSectionContent = () => {
    const name = product.name.toLowerCase();
    switch (name) {
      case 'anti-ageing face cream':
        return {
          tag: 'Timeless Beauty',
          heading: (
            <>
              Formulated to <em className="italic font-sans font-light">rejuvenate</em> your complexion, smooth fine lines, and restore your youthful glow.
            </>
          ),
        };
      case 'eye contour gel':
        return {
          tag: 'Awaken Your Eyes',
          heading: (
            <>
              Designed to <em className="italic font-sans font-light">refresh</em> delicate skin, reduce puffiness, and brighten your look instantly.
            </>
          ),
        };
      case 'soothing face cream':
        return {
          tag: 'Calm & Hydrate',
          heading: (
            <>
              Crafted to <em className="italic font-sans font-light">comfort</em> sensitive skin, providing deep hydration and lasting relief from redness.
            </>
          ),
        };
      case 'purifying face gel':
        return {
          tag: 'Clear & Balanced',
          heading: (
            <>
              Created to <em className="italic font-sans font-light">purify</em> your pores, control excess oil, and leave your skin feeling completely refreshed.
            </>
          ),
        };
      case 'regenerating body milk':
        return {
          tag: 'Deep Nourishment',
          heading: (
            <>
              Enriched to <em className="italic font-sans font-light">restore</em> your skin's elasticity, deeply moisturize, and envelop your body in softness.
            </>
          ),
        };
      case 'make-up cleansing face lotion':
        return {
          tag: 'Pure & Gentle',
          heading: (
            <>
              Effortlessly <em className="italic font-sans font-light">dissolve</em> makeup and impurities while keeping your skin beautifully balanced and hydrated.
            </>
          ),
        };
      default:
        return {
          tag: 'Gentle & Effective',
          heading: (
            <>
              Curated to <em className="italic font-sans font-light">nourish</em> your skin, pamper your body, and elevate your natural beauty, from inside.
            </>
          ),
        };
    }
  };

  const content = getSectionContent();

  return (
    <section className="w-full bg-[#FAF8F5] py-12 sm:py-16 md:py-20 my-4 sm:my-8 border-t border-zinc-200/80">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 lg:gap-16 items-center">
        {/* Left Column Text Content */}
        <div className="lg:col-span-6 flex flex-col justify-center space-y-3 sm:space-y-4">
          <span className="text-zinc-500 font-sans font-normal text-sm sm:text-base tracking-normal">
            {content.tag}
          </span>
          <h2 className="font-sans font-light text-3xl sm:text-4xl md:text-5xl lg:text-[54px] text-zinc-900 leading-[1.14] tracking-tight">
            {content.heading}
          </h2>
        </div>
        {/* Right Column Video Frame */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[640px] aspect-[1.22/1] rounded-none overflow-hidden bg-zinc-200 shadow-lg border border-zinc-200/80 group">
            <video
              ref={videoRef}
              src={getVideoSrc()}
              poster="https://images.unsplash.com/photo-1512290900676-26c2a48f4131?auto=format&fit=crop&q=80&w=1200"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />

            {/* Bottom-Left Control Dot/Pause Button */}
            <button
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause video" : "Play video"}
              className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/40 hover:bg-white/60 backdrop-blur-md flex items-center justify-center transition-all cursor-pointer shadow-md group-hover:scale-105"
            >
              {isPlaying ? (
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-zinc-900" />
              ) : (
                <svg className="w-3.5 h-3.5 fill-zinc-900 ml-0.5" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function AnimatedPercent({ value, isVisible }: { value: number; isVisible: boolean }) {
  const [current, setCurrent] = useState<number>(0);

  useEffect(() => {
    if (!isVisible) {
      setCurrent(0);
      return;
    }
    const duration = 1200; // 1.2s animation
    const startTime = performance.now();

    const updateCount = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(easedProgress * value));
      if (progress < 1) {
        requestAnimationFrame(updateCount);
      }
    };

    requestAnimationFrame(updateCount);
  }, [value, isVisible]);

  return <span>{current}%</span>;
}

interface ReviewItem {
  id: string;
  name: string;
  rating: number;
  date: string;
  isVerified: boolean;
  content: string;
  media?: string[];
  helpfulCount: number;
  hasLiked?: boolean;
}

function generate20ReviewsForProduct(product: Product): ReviewItem[] {
  const pName = product.name;

  const baseReviews = [
    {
      name: 'Sophia Chen',
      date: '3 hours ago',
      rating: 5,
      helpfulCount: 14,
      isVerified: true,
      content: `This ${pName} completely saved my skin barrier! I over-exfoliated and my skin was burning and peeling. After just two days of using this, the redness vanished and my skin felt soothed, plump, and deeply nourished.`,
    },
    {
      name: 'Katherine Pierce',
      date: '1 day ago',
      rating: 5,
      helpfulCount: 9,
      isVerified: true,
      content: `It's like silk in a jar. It has a beautiful velvet-smooth, non-greasy texture that melts effortlessly into the skin. It locks in moisture overnight, and I wake up with the most gorgeous healthy radiance.`,
    },
    {
      name: 'Elena Gilbert',
      date: '3 days ago',
      rating: 5,
      helpfulCount: 6,
      isVerified: true,
      content: `Obsessed with how lightweight yet deeply hydrating this formula is! My skin usually reacts to new products, but ${pName} felt so gentle and restored my glow within a week.`,
    },
    {
      name: 'Sarah Jenkins',
      date: '4 days ago',
      rating: 4,
      helpfulCount: 11,
      isVerified: true,
      content: `An absolute lifesaver for winter dryness! It heals flakiness instantly and calms down all redness. However, it feels a bit rich for humid summer days, so I keep it as a night repair formula.`,
    },
    {
      name: 'Emily Watson',
      date: '1 week ago',
      rating: 4,
      helpfulCount: 8,
      isVerified: true,
      content: `Hands down a very solid barrier product. The actives make my skin feel so resilient and firm. It's completely scent-free, non-comedogenic, and hasn't clogged my pores at all.`,
    },
    {
      name: 'Marcus Vance',
      date: '1 week ago',
      rating: 5,
      helpfulCount: 7,
      isVerified: true,
      content: `I have combination skin and was hesitant at first, but this absorbed in seconds without leaving any sticky residue. My skin texture has visibly smoothed out after 10 days of daily use!`,
    },
    {
      name: 'Isabelle Moreau',
      date: '2 weeks ago',
      rating: 5,
      helpfulCount: 12,
      isVerified: true,
      content: `The best addition to my skincare ritual this year. The texture feels incredibly luxurious and high-end. A tiny pea-sized amount covers my face and neck completely.`,
    },
    {
      name: 'Jessica Alba-Lin',
      date: '2 weeks ago',
      rating: 5,
      helpfulCount: 15,
      isVerified: true,
      content: `My dermatologist recommended looking for these active ingredients, and ${pName} delivered beyond my expectations. The fine lines around my cheeks look softer and my skin feels plump.`,
    },
    {
      name: 'David Miller',
      date: '3 weeks ago',
      rating: 4,
      helpfulCount: 5,
      isVerified: true,
      content: `Noticeable difference in skin moisture retention within 48 hours. I love how it calms my reactive skin after long flights and exposure to harsh cold winds.`,
    },
    {
      name: 'Hannah Abbott',
      date: '3 weeks ago',
      rating: 5,
      helpfulCount: 18,
      isVerified: true,
      content: `Beautiful minimalist packaging and even better performance inside! Gives that enviable glass-skin dewiness without looking greasy or causing breakouts.`,
    },
    {
      name: 'Chloe Bennett',
      date: '1 month ago',
      rating: 5,
      helpfulCount: 10,
      isVerified: true,
      content: `Repurchasing for the 3rd time! This formula is worth every single penny. My skin barrier feels stronger and much less prone to seasonal dryness and redness.`,
    },
    {
      name: 'Olivia Wilde',
      date: '1 month ago',
      rating: 5,
      helpfulCount: 4,
      isVerified: true,
      content: `Feels like a high-end spa treatment in a bottle. Very soothing, absorbs rapidly, and leaves skin touchably soft until morning. Will keep this in my permanent rotation.`,
    },
    {
      name: 'Rachel Green',
      date: '1 month ago',
      rating: 4,
      helpfulCount: 6,
      isVerified: true,
      content: `Subtle, non-irritating, and works so well under sunscreen and makeup. My foundation no longer clings to dry patches around my nose!`,
    },
    {
      name: 'Amelia Thorne',
      date: '2 months ago',
      rating: 5,
      helpfulCount: 19,
      isVerified: true,
      content: `I am 42 and started noticing loss of firmness. After 3 weeks of consistent use of ${pName}, my skin feels noticeably bouncier, smoother, and refreshed.`,
    },
    {
      name: 'Lucas Scott',
      date: '2 months ago',
      rating: 5,
      helpfulCount: 9,
      isVerified: true,
      content: `Gentle enough for my sensitive, eczema-prone skin. No stinging, no redness, just pure, long-lasting hydration and relief.`,
    },
    {
      name: 'Nina Dobrev',
      date: '2 months ago',
      rating: 5,
      helpfulCount: 13,
      isVerified: true,
      content: `Leaves my skin feeling deeply calm and hydrated. I love applying this right after my evening shower when my skin is still slightly damp.`,
    },
    {
      name: 'Julian Casablancas',
      date: '3 months ago',
      rating: 5,
      helpfulCount: 5,
      isVerified: true,
      content: `The formulation is top tier. You can tell they used premium grade actives. Doesn't pill under other serum layers or sunscreen at all.`,
    },
    {
      name: 'Victoria Beckham',
      date: '3 months ago',
      rating: 5,
      helpfulCount: 22,
      isVerified: true,
      content: `A true holy grail product. Plumps expression lines and creates a protective moisture veil that lasts all day long.`,
    },
    {
      name: 'Claire Redfield',
      date: '3 months ago',
      rating: 4,
      helpfulCount: 7,
      isVerified: true,
      content: `Super fast absorption and zero greasy film. My dry skin drinks this right up! The packaging is also sleek and sturdy for travel.`,
    },
    {
      name: 'Maya Lin',
      date: '4 months ago',
      rating: 5,
      helpfulCount: 16,
      isVerified: true,
      content: `My skin has never felt this smooth and balanced. I was skeptical due to the price point, but it's worth every cent and I will definitely reorder!`,
    },
  ];

  return baseReviews.map((item, idx) => ({
    id: `${product.id}-rev-${idx + 1}`,
    ...item,
  }));
}

function ProductReviewsSection({ product }: { product: Product }) {
  const [reviews, setReviews] = useState<ReviewItem[]>(() => generate20ReviewsForProduct(product));
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [showAllPage1, setShowAllPage1] = useState<boolean>(false);

  // Update reviews when product changes
  useEffect(() => {
    setReviews(generate20ReviewsForProduct(product));
    setCurrentPage(1);
    setShowAllPage1(false);
  }, [product.id]);

  const reviewsPerPage = 5;
  const totalPages = Math.ceil(reviews.length / reviewsPerPage);

  const displayedReviews = useMemo(() => {
    if (currentPage === 1 && !showAllPage1) {
      return reviews.slice(0, 5);
    }
    if (currentPage === 1 && showAllPage1) {
      return reviews;
    }
    const start = (currentPage - 1) * reviewsPerPage;
    return reviews.slice(start, start + reviewsPerPage);
  }, [reviews, currentPage, showAllPage1]);

  const [isWriteModalOpen, setIsWriteModalOpen] = useState<boolean>(false);
  const [showCalcInfo, setShowCalcInfo] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Write Review Modal Form State
  const [formName, setFormName] = useState<string>('');
  const [formRating, setFormRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [formReview, setFormReview] = useState<string>('');
  const [formMedia, setFormMedia] = useState<string[]>([]);
  const [submitSuccess, setSubmitSuccess] = useState<boolean>(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.12 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const ratingBreakdown = [
    { stars: 5, percentage: 78 },
    { stars: 4, percentage: 15 },
    { stars: 3, percentage: 4 },
    { stars: 2, percentage: 1 },
    { stars: 1, percentage: 2 },
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArr = Array.from(e.target.files);
      const newUrls = filesArr.map((f) => URL.createObjectURL(f as Blob));
      setFormMedia((prev) => [...prev, ...newUrls]);
    }
  };

  const handleRemoveMedia = (index: number) => {
    setFormMedia((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formReview.trim()) return;

    const newRev: ReviewItem = {
      id: Date.now().toString(),
      name: formName.trim(),
      rating: formRating,
      date: 'Just now',
      isVerified: true,
      helpfulCount: 1,
      content: formReview.trim(),
      media: formMedia.length > 0 ? formMedia : undefined,
    };

    setReviews([newRev, ...reviews]);
    setSubmitSuccess(true);
    setTimeout(() => {
      setSubmitSuccess(false);
      setIsWriteModalOpen(false);
      setFormName('');
      setFormRating(5);
      setFormReview('');
      setFormMedia([]);
    }, 1200);
  };

  const toggleLikeReview = (id: string) => {
    setReviews((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          const hasLiked = !r.hasLiked;
          return {
            ...r,
            hasLiked,
            helpfulCount: hasLiked ? r.helpfulCount + 1 : r.helpfulCount - 1,
          };
        }
        return r;
      })
    );
  };

  const handlePageChange = (pNum: number) => {
    if (pNum < 1 || pNum > totalPages) return;
    setCurrentPage(pNum);
    setShowAllPage1(false);
    const el = document.getElementById('product-reviews-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="product-reviews-section"
      ref={sectionRef}
      className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 md:px-12 py-10 sm:py-14 border-t border-zinc-200/80 bg-white"
    >
      {/* TOP HEADER & RATING BREAKDOWN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
        {/* Left Editorial Header */}
        <div className="lg:col-span-6 space-y-3 sm:space-y-4 pr-0 lg:pr-6">
          <span className="text-zinc-500 font-sans font-normal text-xs sm:text-sm tracking-normal uppercase">
            AUTHENTIC FEEDBACK
          </span>
          <h2 className="font-sans font-light text-2xl sm:text-3xl md:text-4xl lg:text-[42px] text-zinc-900 leading-[1.15] tracking-tight">
            Reviews &amp; ratings
          </h2>
          <p className="font-sans font-normal text-xs sm:text-sm text-zinc-600 leading-relaxed max-w-xl">
            Unfiltered, real reviews from our verified buyers. Read how the {product.name} has elevated daily routines.
          </p>
        </div>

        {/* Right Rating Summary Card */}
        <div className="lg:col-span-6 flex justify-start lg:justify-end">
          <div className="w-full max-w-md bg-[#FAF8F5] border border-zinc-200/90 rounded-none p-5 sm:p-6 shadow-2xs space-y-4">
            <h4 className="text-xs font-sans font-medium text-zinc-800 uppercase tracking-wide">
              Customer reviews
            </h4>

            {/* Score & Stars Row */}
            <div className="flex items-center justify-between pb-2 border-b border-zinc-200/60">
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl sm:text-4xl font-sans font-semibold text-zinc-900">
                    {product.rating.toFixed(1)}
                  </span>
                  <span className="text-xs font-sans text-zinc-500">out of 5</span>
                </div>
                {/* 5 Black Stars */}
                <div className="flex items-center gap-1 mt-1 text-zinc-900">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-zinc-900 text-zinc-900" />
                  ))}
                </div>
                <p className="text-[11px] font-sans text-zinc-500 mt-1">
                  {product.reviewsCount} global ratings
                </p>
              </div>
            </div>

            {/* Star Breakdown Bars with Animated Width & % Numbers */}
            <div className="space-y-2 py-1">
              {ratingBreakdown.map((bar) => (
                <div key={bar.stars} className="flex items-center gap-2 text-xs font-sans text-zinc-600">
                  <span className="w-10 text-[11px] text-zinc-600 font-medium">{bar.stars} star</span>
                  {/* Bar Track */}
                  <div className="flex-1 h-2 bg-zinc-200/80 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-zinc-900 rounded-full"
                      style={{
                        width: isVisible ? `${bar.percentage}%` : '0%',
                        transition: 'width 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    />
                  </div>
                  {/* Animated Percentage Number */}
                  <span className="w-9 text-right text-[11px] font-mono text-zinc-600">
                    <AnimatedPercent value={bar.percentage} isVisible={isVisible} />
                  </span>
                </div>
              ))}
            </div>

            {/* Calculation note & Write review button */}
            <div className="pt-2 flex items-center justify-between gap-3 border-t border-zinc-200/60">
              <button
                onClick={() => setShowCalcInfo(!showCalcInfo)}
                className="text-[11px] font-sans text-zinc-600 hover:text-zinc-900 flex items-center gap-1 transition-colors cursor-pointer"
              >
                <span>How are ratings calculated?</span>
                <ChevronDown className={`w-3 h-3 transition-transform ${showCalcInfo ? 'rotate-180' : ''}`} />
              </button>

              <button
                onClick={() => setIsWriteModalOpen(true)}
                className="bg-[#242424] hover:bg-black text-white px-3.5 py-2 text-[11px] font-mono font-medium uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
              >
                <MessageSquare className="w-3 h-3 text-white/80" />
                <span>WRITE A REVIEW</span>
              </button>
            </div>

            {showCalcInfo && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="text-[11px] font-sans text-zinc-500 bg-white p-3 border border-zinc-200 leading-relaxed"
              >
                Ratings are calculated from verified purchaser submissions using a weighted average algorithm to reflect real customer experiences.
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* CENTERED DOT DIVIDER */}
      <div className="flex items-center justify-center my-8 sm:my-10">
        <div className="w-6 h-6 rounded-full bg-[#FAF8F5] border border-zinc-200 flex items-center justify-center text-zinc-800 text-xs font-bold shadow-2xs">
          •
        </div>
      </div>

      {/* REVIEWS LIST SECTION (Compact spacing, small size text typography) */}
      <div className="space-y-3 sm:space-y-4 max-w-5xl mx-auto">
        {displayedReviews.map((item) => (
          <div
            key={item.id}
            className="bg-[#FAF8F5] border border-zinc-200/80 p-4 sm:p-5 transition-shadow hover:shadow-2xs"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              {/* Reviewer Info */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-zinc-200 border border-zinc-300 font-sans font-semibold text-xs sm:text-sm text-zinc-800 flex items-center justify-center flex-shrink-0">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-xs sm:text-sm text-zinc-900 leading-tight">
                    {item.name}
                  </h4>
                  {item.isVerified && (
                    <div className="flex items-center gap-1 text-[10px] font-mono text-zinc-900 font-bold tracking-wider uppercase mt-0.5">
                      <CheckCircle2 className="w-3 h-3 text-zinc-900" />
                      <span>VERIFIED BUYER</span>
                    </div>
                  )}
                  <p className="text-[11px] font-sans text-zinc-400 mt-0.5">{item.date}</p>
                </div>
              </div>

              {/* Star Rating - Black Stars */}
              <div className="flex items-center gap-0.5 text-zinc-900">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < item.rating ? 'fill-zinc-900 text-zinc-900' : 'text-zinc-300 fill-none stroke-current'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Review Content */}
            <p className="font-sans font-normal text-xs sm:text-sm text-zinc-700 leading-relaxed mt-3">
              {item.content}
            </p>

            {/* Attached Media Thumbnails if present */}
            {item.media && item.media.length > 0 && (
              <div className="flex items-center gap-2 mt-3 overflow-x-auto pb-1">
                {item.media.map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt="Customer review photo"
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 object-cover border border-zinc-200 bg-zinc-100 flex-shrink-0"
                  />
                ))}
              </div>
            )}

            {/* Review Action Footer (Helpful button) */}
            <div className="mt-3 pt-2 border-t border-zinc-200/50 flex items-center justify-between text-[11px] font-sans text-zinc-500">
              <button
                onClick={() => toggleLikeReview(item.id)}
                className={`flex items-center gap-1 px-2 py-1 rounded transition-colors cursor-pointer ${
                  item.hasLiked ? 'text-zinc-900 font-semibold' : 'hover:text-zinc-900'
                }`}
              >
                <ThumbsUp className="w-3 h-3" />
                <span>Helpful ({item.helpfulCount})</span>
              </button>
            </div>
          </div>
        ))}

        {/* SHOW MORE REVIEWS + BUTTON (Page 1) */}
        {currentPage === 1 && !showAllPage1 && reviews.length > 5 && (
          <div className="flex items-center justify-center gap-3 pt-6 pb-2">
            <button
              onClick={() => setShowAllPage1(true)}
              className="bg-white border border-zinc-900 text-zinc-900 hover:bg-zinc-900 hover:text-white px-6 py-2.5 text-xs font-mono font-medium uppercase tracking-wider transition-colors cursor-pointer shadow-2xs flex items-center gap-2"
            >
              <span>SHOW MORE REVIEWS</span>
              <span className="text-sm font-bold">+</span>
            </button>
            <div className="w-6 h-6 rounded-full bg-[#FAF8F5] border border-zinc-200 flex items-center justify-center text-zinc-800 text-xs font-bold shadow-2xs">
              •
            </div>
          </div>
        )}

        {/* PAGE NUMBER PAGINATION CONTROLS */}
        <div className="flex items-center justify-center gap-2 pt-6">
          <button
            disabled={currentPage === 1}
            onClick={() => handlePageChange(currentPage - 1)}
            className="w-8 h-8 flex items-center justify-center border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100 disabled:opacity-30 disabled:hover:bg-white transition-colors cursor-pointer text-xs font-mono"
            title="Previous page"
          >
            &lt;
          </button>

          {Array.from({ length: totalPages }).map((_, idx) => {
            const pNum = idx + 1;
            const isActive = currentPage === pNum;
            return (
              <button
                key={pNum}
                onClick={() => handlePageChange(pNum)}
                className={`w-8 h-8 flex items-center justify-center text-xs font-mono font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-zinc-900 text-white border border-zinc-900 shadow-2xs'
                    : 'bg-white border border-zinc-200 text-zinc-800 hover:bg-zinc-100'
                }`}
              >
                {pNum}
              </button>
            );
          })}

          <button
            disabled={currentPage === totalPages}
            onClick={() => handlePageChange(currentPage + 1)}
            className="w-8 h-8 flex items-center justify-center border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100 disabled:opacity-30 disabled:hover:bg-white transition-colors cursor-pointer text-xs font-mono"
            title="Next page"
          >
            &gt;
          </button>
        </div>
      </div>

      {/* WRITE A REVIEW POPUP MODAL */}
      <AnimatePresence>
        {isWriteModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
            onClick={() => setIsWriteModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-white border border-zinc-300 shadow-2xl p-5 sm:p-8 my-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-zinc-200 mb-6">
                <h3 className="font-sans font-light text-base sm:text-lg text-zinc-900 uppercase font-semibold tracking-wide">
                  SHARE YOUR HONEST REVIEW
                </h3>
                <button
                  onClick={() => setIsWriteModalOpen(false)}
                  className="p-1 text-zinc-400 hover:text-zinc-900 transition-colors cursor-pointer"
                  title="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {submitSuccess ? (
                <div className="py-12 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-zinc-900/10 text-zinc-900 mx-auto flex items-center justify-center">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-sans font-medium text-base text-zinc-900">Thank you for your review!</h4>
                  <p className="text-xs text-zinc-500 font-sans">Your feedback has been added successfully.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmitReview} className="space-y-5">
                  {/* Row 1: Full Name & Star Rating */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-start">
                    {/* YOUR FULL NAME */}
                    <div>
                      <label className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest mb-1.5 block">
                        YOUR FULL NAME
                      </label>
                      <input
                        type="text"
                        required
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        placeholder="e.g. Eleanor Vance"
                        className="w-full bg-[#FAF8F5] border border-zinc-200 px-3.5 py-2.5 text-xs font-sans text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-500 transition-colors"
                      />
                    </div>

                    {/* PRODUCT RATING */}
                    <div>
                      <label className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest mb-1.5 block">
                        PRODUCT RATING
                      </label>
                      <div className="flex items-center gap-3 pt-1">
                        <div className="flex items-center gap-1 text-zinc-900">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setFormRating(star)}
                              onMouseEnter={() => setHoverRating(star)}
                              onMouseLeave={() => setHoverRating(0)}
                              className="p-0.5 cursor-pointer transition-transform hover:scale-110"
                            >
                              <Star
                                className={`w-5 h-5 ${
                                  star <= (hoverRating || formRating)
                                    ? 'fill-zinc-900 text-zinc-900'
                                    : 'text-zinc-300 fill-none stroke-current'
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                        <span className="text-xs font-mono font-bold text-zinc-700">
                          {formRating} / 5 Stars
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Row 2: YOUR REVIEW */}
                  <div>
                    <label className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest mb-1.5 block">
                      YOUR REVIEW
                    </label>
                    <textarea
                      required
                      value={formReview}
                      onChange={(e) => setFormReview(e.target.value)}
                      rows={4}
                      placeholder="Describe your authentic experience with the product. Mention what you loved about its texture, absorption, results, and how it feels on your skin..."
                      className="w-full bg-white border border-zinc-200 p-3.5 text-xs font-sans text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-500 transition-colors resize-y min-h-[110px]"
                    />
                  </div>

                  {/* Row 3: UPLOAD PHOTOS OR VIDEOS (OPTIONAL) */}
                  <div>
                    <label className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest mb-1.5 block">
                      UPLOAD PHOTOS OR VIDEOS (OPTIONAL)
                    </label>

                    {/* Dot Graphic */}
                    <div className="flex justify-center -mb-3 relative z-10">
                      <div className="w-5 h-5 rounded-full bg-white border border-zinc-300 text-[10px] flex items-center justify-center text-zinc-800 font-bold shadow-2xs">
                        •
                      </div>
                    </div>

                    {/* Drag & Drop Container */}
                    <div className="border border-dashed border-zinc-300 bg-[#FAF8F5]/60 p-5 text-center flex flex-col items-center justify-center gap-2 relative">
                      <div className="flex items-center gap-2 text-zinc-400">
                        <Camera className="w-5 h-5 stroke-[1.5]" />
                        <Video className="w-5 h-5 stroke-[1.5]" />
                      </div>

                      <p className="text-xs font-sans text-zinc-600">
                        Drag &amp; drop files here, or{' '}
                        <label className="text-zinc-900 font-medium underline cursor-pointer hover:text-black">
                          browse files
                          <input
                            type="file"
                            multiple
                            accept="image/*,video/*"
                            onChange={handleFileUpload}
                            className="hidden"
                          />
                        </label>
                      </p>
                      <p className="text-[10px] font-mono text-zinc-400">
                        Supports PNG, JPG, MP4 files. Max 10MB limit.
                      </p>

                      {/* Action buttons */}
                      <div className="flex items-center gap-2.5 mt-2">
                        <label className="px-3 py-1.5 border border-zinc-300 bg-white text-[11px] font-mono font-medium text-zinc-700 hover:bg-zinc-100 flex items-center gap-1.5 uppercase transition-colors cursor-pointer shadow-2xs">
                          <Camera className="w-3.5 h-3.5 text-zinc-500" />
                          <span>ADD PHOTO</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileUpload}
                            className="hidden"
                          />
                        </label>
                        <label className="px-3 py-1.5 border border-zinc-300 bg-white text-[11px] font-mono font-medium text-zinc-700 hover:bg-zinc-100 flex items-center gap-1.5 uppercase transition-colors cursor-pointer shadow-2xs">
                          <Video className="w-3.5 h-3.5 text-zinc-500" />
                          <span>ADD VIDEO</span>
                          <input
                            type="file"
                            accept="video/*"
                            onChange={handleFileUpload}
                            className="hidden"
                          />
                        </label>
                      </div>

                      {/* Previews if uploaded */}
                      {formMedia.length > 0 && (
                        <div className="flex items-center gap-2 mt-3 flex-wrap justify-center">
                          {formMedia.map((src, i) => (
                            <div key={i} className="relative w-12 h-12 border border-zinc-300 group">
                              <img src={src} alt="Upload preview" className="w-full h-full object-cover" />
                              <button
                                type="button"
                                onClick={() => handleRemoveMedia(i)}
                                className="absolute -top-1.5 -right-1.5 bg-black text-white w-4 h-4 rounded-full flex items-center justify-center text-[10px]"
                              >
                                &times;
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Footer Buttons */}
                  <div className="pt-3 border-t border-zinc-200 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setIsWriteModalOpen(false)}
                      className="px-5 py-2.5 border border-zinc-300 text-xs font-mono font-medium text-zinc-700 hover:bg-zinc-100 uppercase transition-colors cursor-pointer"
                    >
                      CANCEL
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-zinc-900 hover:bg-black text-white text-xs font-mono font-medium uppercase tracking-wider transition-colors cursor-pointer shadow-2xs"
                    >
                      SUBMIT VERIFIED REVIEW
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default function ProductDetailPage({
  product,
  onBackToHome,
  onSelectProduct,
  onAddToCart,
  showToast
}: ProductDetailPageProps) {
  const PRODUCTS = useCatalog();
  // State for selected size, quantity, expanded accordions
  const defaultSize = product.sizes && product.sizes.length > 0 ? product.sizes[0] : '50ml';
  const availableSizes = product.sizes && product.sizes.length > 0 ? product.sizes : ['50ml', '100ml', '150ml'];

  const [selectedSize, setSelectedSize] = useState<string>(defaultSize);
  const [quantity, setQuantity] = useState<number>(1);
  const [isAdded, setIsAdded] = useState<boolean>(false);

  // Expanded accordion states
  const [openAccordion, setOpenAccordion] = useState<'specs' | 'measurements' | 'shipping' | null>(null);

  // Gallery slider index
  const [galleryIndex, setGalleryIndex] = useState<number>(0);

  // Recommendation carousel ref & index
  const recCarouselRef = useRef<HTMLDivElement>(null);
  const [recIndex, setRecIndex] = useState<number>(0);

  // Sticky Add to Cart bar visibility state on scroll
  const [showStickyBar, setShowStickyBar] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 260) {
        setShowStickyBar(true);
      } else {
        setShowStickyBar(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDownloadProductGuide = () => {
    const content = `GRANGETTES SWITZERLAND - PRODUCT SPECIFICATION & ROUTINE GUIDE
===================================================================

PRODUCT: ${product.name}
CATEGORY: ${product.category.toUpperCase()}
PRICE: $${product.price}

DESCRIPTION:
${product.description || 'Clean, non-toxic Swiss formulated skincare.'}

KEY BENEFITS:
${product.benefits ? product.benefits.map((b) => `- ${b}`).join('\n') : '- Dermatologically tested\n- Swiss formulated'}

INGREDIENTS:
${product.ingredients ? product.ingredients.join(', ') : 'Water (Aqua), Glycerin, Organic Botanical Extracts'}

USAGE INSTRUCTIONS:
Apply as directed daily for maximum efficacy and cellular restoration.

Formulated and tested in Geneva, Switzerland.
100% Non-Toxic & Vegan Certified.
`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${product.name.replace(/\s+/g, '_')}_Spec_Guide.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Product guide downloaded successfully!');
  };
  const [activeRoutineVideo, setActiveRoutineVideo] = useState<{
    id: number;
    title: string;
    videoUrl: string;
    poster: string;
  } | null>(null);

  const routineVideos = [
    {
      id: 1,
      title: 'Morning Glow Application',
      poster: IMAGES.pocketModel,
      videoUrl: pub('/PART OF THE ROUTINE VIDEO 1.mp4'),
    },
    {
      id: 2,
      title: 'Serums & Emulsions Routine',
      poster: IMAGES.serumModel,
      videoUrl: pub('/PART OF THE ROUTINE VIDEO 2.mp4'),
    },
    {
      id: 3,
      title: 'Barrier Defense Method',
      poster: IMAGES.essentialFormula,
      videoUrl: pub('/PART OF THE ROUTINE VIDEO 3.mp4'),
    },
    {
      id: 4,
      title: 'Evening Hydration Ritual',
      poster: IMAGES.softpressBodyEmulsion,
      videoUrl: pub('/PART OF THE ROUTINE VIDEO 4.mp4'),
    },
    {
      id: 5,
      title: 'Daily Radiance Treatment',
      poster: IMAGES.goldelixirFaceOil,
      videoUrl: pub('/PART OF THE ROUTINE VIDEO 5.mp4'),
    },
  ];

  const handleAddToCartClick = () => {
    onAddToCart(product, selectedSize, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  // Gallery photos
  const galleryPhotos = [
    {
      url: pub('/Gallery image 1.png'),
      caption: 'Application close-up'
    },
    {
      url: pub('/Gallery image 2.png'),
      caption: 'Product view'
    },
    {
      url: pub('/Gallery image 3.png'),
      caption: 'Set collection'
    },
    {
      url: pub('/Gallery image 4.png'),
      caption: 'On-the-go portability'
    },
    {
      url: pub('/Gallery image 5.png'),
      caption: 'Formulation trial'
    },
    {
      url: pub('/Gallery image 6.png'),
      caption: 'Emulsion bottle'
    },
    {
      url: pub('/Gallery image 7.png'),
      caption: 'Silkform tube'
    },
    {
      url: pub('/Gallery image 8.png'),
      caption: 'Texture swatch'
    }
  ];

  // Gallery slider controls
  const prevGallery = () => {
    setGalleryIndex((prev) => (prev === 0 ? galleryPhotos.length - 1 : prev - 1));
  };
  const nextGallery = () => {
    setGalleryIndex((prev) => (prev === galleryPhotos.length - 1 ? 0 : prev + 1));
  };

  // 4 Gallery images for left stack on hero
  const heroImages = [
    product.image,
    product.hoverImage || IMAGES.creamTexture,
    IMAGES.essentialFormula,
    IMAGES.beautyInBalance
  ];

  // Recommended products (excluding current)
  const recProducts = PRODUCTS.filter((p) => p.id !== product.id);

  // About product images matching logic
  const aboutImages = useMemo(() => {
    const norm = (product?.name || '').trim().toLowerCase();
    
    const map: Record<string, { left: string; right: string }> = {
      'anti-ageing face cream': {
        left: pub('/anti-ageing face cream about product image left.png'),
        right: pub('/anti-ageing face cream about product image right.png'),
      },
      'eye contour gel': {
        left: pub('/eye contour gel about product image left.png'),
        right: pub('/eye contour gel about product image right.png'),
      },
      'soothing face cream': {
        left: pub('/soothing face cream about product left image.png'),
        right: pub('/soothing face cream about product right image.png'),
      },
      'purifying face gel': {
        left: pub('/purifying face gel about product left image.png'),
        right: pub('/purifying face gel about product right image.png'),
      },
      'regenerating body milk': {
        left: pub('/regenerating body milk about product image left.png'),
        right: pub('/regenerating body milk about product image right.png'),
      },
      'make-up cleansing face lotion': {
        left: pub('/make-up cleansing face lotion about product image left.png'),
        right: pub('/Make-up cleansing face lotion about product image right.png'),
      },
      'silkform lifting gel': {
        left: pub('/purifying face gel about product left image.png'),
        right: pub('/purifying face gel about product right image.png'),
      },
      'glowtone radiance cream': {
        left: pub('/soothing face cream about product left image.png'),
        right: pub('/soothing face cream about product right image.png'),
      },
      'softpress body emulsion': {
        left: pub('/regenerating body milk about product image left.png'),
        right: pub('/regenerating body milk about product image right.png'),
      },
      'velvetsheild body balm': {
        left: pub('/regenerating body milk about product image left.png'),
        right: pub('/regenerating body milk about product image right.png'),
      },
      'aquaveil micellar toner': {
        left: pub('/make-up cleansing face lotion about product image left.png'),
        right: pub('/Make-up cleansing face lotion about product image right.png'),
      },
      'goldelixir face oil': {
        left: pub('/soothing face cream about product left image.png'),
        right: pub('/soothing face cream about product right image.png'),
      },
      'everyday glow set': {
        left: pub('/purifying face gel about product left image.png'),
        right: pub('/purifying face gel about product right image.png'),
      },
      'daily reset set': {
        left: pub('/soothing face cream about product left image.png'),
        right: pub('/soothing face cream about product right image.png'),
      },
      'day glow set': {
        left: pub('/make-up cleansing face lotion about product image left.png'),
        right: pub('/Make-up cleansing face lotion about product image right.png'),
      },
    };

    let found = map[norm];
    if (!found) {
      if (norm.includes('soothing')) {
        found = map['soothing face cream'];
      } else if (norm.includes('purifying')) {
        found = map['purifying face gel'];
      } else if (norm.includes('cleansing') || norm.includes('lotion') || norm.includes('make-up') || norm.includes('makeup')) {
        found = map['make-up cleansing face lotion'];
      } else if (norm.includes('eye') || norm.includes('contour')) {
        found = map['eye contour gel'];
      } else if (norm.includes('anti-ageing') || norm.includes('anti-aging') || norm.includes('anti-âge')) {
        found = map['anti-ageing face cream'];
      } else if (norm.includes('regenerating') || norm.includes('body milk')) {
        found = map['regenerating body milk'];
      } else {
        for (const key of Object.keys(map)) {
          if (norm.includes(key) || key.includes(norm)) {
            found = map[key];
            break;
          }
        }
      }
    }

    if (found) {
      return {
        left: found.left,
        right: found.right,
      };
    }

    return {
      left: pub(`/${product?.name || 'product'} about product image left.png`),
      right: pub(`/${product?.name || 'product'} about product image right.png`),
    };
  }, [product?.name]);

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans pt-[100px]">
      {/* Main Product Hero Section - 0px top/left margin gap, sits flush under top navbar */}
      <main className="w-full px-0 mx-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-start">
          {/* LEFT 2-COLUMN TALL IMAGE GRID (lg:col-span-7, 58.3% width) */}
          <div className="lg:col-span-7 xl:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-[3px] sm:gap-[4px] bg-white border-r border-zinc-200/80">
            {/* Panel 1: Main Product Image + Top-Left Breadcrumbs */}
            <div className="relative w-full aspect-[1/1.25] sm:aspect-[1/1.32] bg-[#EFECE6] flex flex-col justify-between p-6 sm:p-8 overflow-hidden group">
              {/* Breadcrumb Navigation inside Panel 1 top left */}
              <div className="flex items-center gap-1.5 text-xs font-sans text-zinc-500 z-10">
                <button
                  onClick={onBackToHome}
                  className="hover:text-zinc-900 transition-colors cursor-pointer"
                >
                  Home
                </button>
                <span>&gt;</span>
                <span className="capitalize">{product.category || 'Bodycare'}</span>
                <span>&gt;</span>
                <span className="text-zinc-800 font-medium">{product.name}</span>
              </div>

              {/* Product Bottle Image */}
              <div className="my-auto w-full h-[85%] flex items-center justify-center p-2">
                <img
                  src={product.images?.[0] || product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="max-h-[480px] sm:max-h-[540px] w-auto h-auto object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
            </div>

            {/* Panel 2: Cream Texture Close-up Macro Panel */}
            <div className="relative w-full aspect-[1/1.25] sm:aspect-[1/1.32] bg-[#EFECE6] overflow-hidden group">
              <img
                src={product.images?.[1] || product.hoverImage || IMAGES.creamTexture}
                alt={`${product.name} alternate view`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </div>

            {/* Panel 3: Model Application Close-up */}
            <div className="relative w-full aspect-[1/1.25] sm:aspect-[1/1.32] bg-[#EFECE6] overflow-hidden group">
              <img
                src={product.images?.[2] || IMAGES.essentialFormula}
                alt="Product third view"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </div>

            {/* Panel 4: Lifestyle Showcase */}
            <div className="relative w-full aspect-[1/1.25] sm:aspect-[1/1.32] bg-[#EFECE6] overflow-hidden group">
              <img
                src={product.images?.[3] || IMAGES.beautyInBalance}
                alt="Product collection lifestyle"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* RIGHT STICKY SIDEBAR: Details Sidebar (lg:col-span-5) */}
          <div className="lg:col-span-5 xl:col-span-5 lg:sticky lg:top-[100px] space-y-3 sm:space-y-3.5 px-6 sm:px-10 lg:px-12 xl:px-14 py-4 lg:py-6 bg-white">
            <div>
              <span className="text-[12px] font-sans text-zinc-500 block mb-0.5 font-normal tracking-tight">
                Shift Sketch
              </span>
              <h1 className="text-2xl sm:text-[30px] font-sans font-light tracking-tight text-zinc-900 leading-[1.15] mb-1">
                {product.name}
              </h1>

              {/* Rating & Review Link Snippet directly under Product Name */}
              <div
                onClick={() => {
                  const el = document.getElementById('product-reviews-section');
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="flex items-center gap-2 mb-2 cursor-pointer group w-fit"
                title="Click to view customer reviews"
              >
                <span className="font-sans font-semibold text-xs sm:text-sm text-zinc-900">
                  {product.rating.toFixed(1)}
                </span>
                <div className="flex items-center gap-0.5 text-zinc-900">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-zinc-900 text-zinc-900" />
                  ))}
                </div>
                <span className="text-xs font-sans text-zinc-500 group-hover:text-zinc-900 group-hover:underline underline-offset-2 transition-colors">
                  ({product.reviewsCount} reviews)
                </span>
              </div>

              <div className="text-lg sm:text-xl font-sans font-normal text-zinc-900 mb-1.5">
                ${product.price.toFixed(2)}
              </div>

              {/* Stock Status */}
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-sans text-emerald-700 font-normal">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"></span>
                  In Stock
                </span>
                {product.isNew && (
                  <span className="bg-zinc-900 text-white text-[9px] font-mono tracking-widest uppercase px-2 py-0.5 rounded-none">
                    New
                  </span>
                )}
              </div>
            </div>

            {/* Size Selector */}
            {availableSizes && availableSizes.length > 0 && (
              <div>
                <label className="block text-[11px] font-sans text-zinc-500 font-normal mb-1.5">
                  Size
                </label>
                <div className="flex flex-wrap gap-2">
                  {availableSizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-3.5 py-1.5 text-xs font-sans rounded-none transition-all cursor-pointer ${
                        selectedSize === sz
                          ? 'bg-[#242424] text-white font-medium shadow-2xs'
                          : 'bg-[#F6F4EF] hover:bg-[#EAE7E1] text-zinc-900 font-normal'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Counter & Add to Cart */}
            <div className="flex items-center gap-2.5 pt-0.5">
              {/* Quantity Box */}
              <div className="flex items-center bg-[#F6F4EF] rounded-none h-[42px] px-3 gap-2.5">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-1 text-zinc-600 hover:text-zinc-900 transition-colors cursor-pointer"
                  disabled={quantity <= 1}
                  title="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-4 text-center text-xs font-sans font-medium text-zinc-900">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="p-1 text-zinc-600 hover:text-zinc-900 transition-colors cursor-pointer"
                  title="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCartClick}
                className="group flex-1 bg-[#242424] hover:bg-black text-white h-[42px] rounded-none font-sans font-medium text-xs tracking-normal flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-2xs animate-shine-pass"
              >
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" /> Added to Cart
                  </>
                ) : (
                  <RollingText text="Add to Cart" />
                )}
              </button>
            </div>

            {/* Delivery Timeline Notice */}
            <div className="flex items-center gap-2 text-[11px] sm:text-xs font-sans text-zinc-600 pt-0.5 pb-0.5">
              <Truck className="w-3.5 h-3.5 text-zinc-700 stroke-[1.5] flex-shrink-0" />
              <span>
                Buy now and receive it in approximately <strong className="text-zinc-900 font-medium">8 - 9 weeks</strong>
              </span>
            </div>

            {/* PAYMENT GATEWAYS ROW (Matching 1st Screenshot) */}
            <div className="pt-1 pb-1 border-t border-zinc-200/80">
              <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-1">
                {/* Visa */}
                <div className="bg-[#1434CB] text-white px-2.5 py-1 rounded-none flex items-center justify-center font-sans italic font-black text-[11px] tracking-tight shadow-2xs h-[24px] min-w-[46px] select-none">
                  VISA
                </div>
                {/* Mastercard */}
                <div className="bg-[#1A1A1A] px-2 py-1 rounded-none flex items-center justify-center shadow-2xs h-[24px] min-w-[46px] select-none">
                  <div className="flex items-center -space-x-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#EB001B]" />
                    <div className="w-3 h-3 rounded-full bg-[#F79E1B] opacity-90" />
                  </div>
                </div>
                {/* Amex */}
                <div className="bg-[#006FCF] text-white px-2 py-1 rounded-none flex items-center justify-center font-sans font-bold text-[9px] tracking-tighter shadow-2xs h-[24px] min-w-[46px] select-none">
                  AMEX
                </div>
                {/* PayPal */}
                <div className="bg-white border border-zinc-200 text-[#003087] px-2 py-1 rounded-none flex items-center justify-center font-sans italic font-bold text-xs shadow-2xs h-[24px] min-w-[46px] select-none">
                  <span className="text-[#003087]">P</span><span className="text-[#0079C1] -ml-0.5">P</span>
                </div>
                {/* Diners Club / Split Ellipse */}
                <div className="bg-white border border-zinc-200 px-2 py-1 rounded-none flex items-center justify-center shadow-2xs h-[24px] min-w-[46px] select-none">
                  <div className="w-3.5 h-3 border-2 border-[#0079C1] rounded-full flex items-center justify-center">
                    <div className="w-0.5 h-full bg-[#0079C1]" />
                  </div>
                </div>
                {/* Discover */}
                <div className="bg-white border border-zinc-200 text-zinc-900 px-2 py-1 rounded-none flex items-center justify-center font-sans font-extrabold text-[8px] tracking-tight shadow-2xs h-[24px] min-w-[50px] select-none">
                  DISC<span className="w-1.5 h-1.5 rounded-full bg-[#F9A01B] inline-block mx-0.5" />VER
                </div>
              </div>
            </div>

            {/* PART OF THE ROUTINE - 5 Circle Video Frames with larger size & minimal gap */}
            <div className="pt-2.5 pb-2 border-t border-zinc-200/80 my-1">
              <h3 className="text-xs sm:text-[13px] font-sans font-bold tracking-wider text-zinc-900 uppercase mb-2">
                PART OF THE ROUTINE
              </h3>
              <div className="grid grid-cols-5 gap-1 sm:gap-1.5 py-0.5 items-center justify-items-center">
                {routineVideos.map((vid) => (
                  <div
                    key={vid.id}
                    onClick={() => setActiveRoutineVideo(vid)}
                    className="group flex flex-col items-center cursor-pointer select-none w-full"
                    title={vid.title}
                  >
                    <div className="relative w-full aspect-square max-w-[68px] sm:max-w-[76px] rounded-full overflow-hidden bg-zinc-200 shadow-sm transition-transform duration-300 group-hover:scale-105 border border-white/80 mx-auto">
                      <video
                        src={vid.videoUrl}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108 pointer-events-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Separator Line */}
            <hr className="border-zinc-200/80 my-2" />

            {/* Product Description */}
            <p className="text-xs font-sans leading-relaxed text-zinc-600 font-normal">
              {product.description ||
                'A reliable, everyday-use product designed to support planning, note-taking, and creative work. It features a clean layout and sturdy build, making it suitable for personal, academic, or professional tasks.'}
            </p>

            {/* Accordion Specification Links */}
            <div className="space-y-1.5 pt-2 border-t border-zinc-200/80">
              {/* Specifications Accordion */}
              <div className="border-b border-zinc-200/60 pb-2">
                <button
                  onClick={() => setOpenAccordion(openAccordion === 'specs' ? null : 'specs')}
                  className="w-full flex items-center justify-between text-xs font-sans text-zinc-800 font-normal py-1 group cursor-pointer text-left"
                >
                  <span className="inline-flex items-center gap-2 py-0.5">
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-800 stroke-[1.5] transition-transform duration-300 group-hover:translate-x-1" />
                    <span className={`train-underline ${openAccordion === 'specs' ? 'is-open' : ''}`}>
                      Specifications
                    </span>
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-zinc-500 transition-transform duration-300 ${
                      openAccordion === 'specs' ? 'rotate-180 text-zinc-900' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {openAccordion === 'specs' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-1.5 text-xs text-zinc-600 leading-relaxed pl-5 pb-1">
                        <ul className="list-disc space-y-1">
                          {product.ingredients?.map((ing) => (
                            <li key={ing}>{ing}</li>
                          )) || <li>Dermatologist-tested hypoallergenic formula</li>}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Measurements Accordion */}
              <div className="border-b border-zinc-200/60 pb-2">
                <button
                  onClick={() => setOpenAccordion(openAccordion === 'measurements' ? null : 'measurements')}
                  className="w-full flex items-center justify-between text-xs font-sans text-zinc-800 font-normal py-1 group cursor-pointer text-left"
                >
                  <span className="inline-flex items-center gap-2 py-0.5">
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-800 stroke-[1.5] transition-transform duration-300 group-hover:translate-x-1" />
                    <span className={`train-underline ${openAccordion === 'measurements' ? 'is-open' : ''}`}>
                      Measurements
                    </span>
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-zinc-500 transition-transform duration-300 ${
                      openAccordion === 'measurements' ? 'rotate-180 text-zinc-900' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {openAccordion === 'measurements' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-1.5 text-xs text-zinc-600 leading-relaxed pl-5 pb-1 space-y-1">
                        <p>Volume: {product.size}</p>
                        <p>Packaging: Eco-certified recyclable aluminum tube / pump glass bottle.</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Shipping & Returns Accordion */}
              <div className="border-b border-zinc-200/60 pb-2">
                <button
                  onClick={() => setOpenAccordion(openAccordion === 'shipping' ? null : 'shipping')}
                  className="w-full flex items-center justify-between text-xs font-sans text-zinc-800 font-normal py-1 group cursor-pointer text-left"
                >
                  <span className="inline-flex items-center gap-2 py-0.5">
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-800 stroke-[1.5] transition-transform duration-300 group-hover:translate-x-1" />
                    <span className={`train-underline ${openAccordion === 'shipping' ? 'is-open' : ''}`}>
                      Shipping &amp; Returns
                    </span>
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-zinc-500 transition-transform duration-300 ${
                      openAccordion === 'shipping' ? 'rotate-180 text-zinc-900' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {openAccordion === 'shipping' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-1.5 text-xs text-zinc-600 leading-relaxed pl-5 pb-1 space-y-1">
                        <p>Complimentary carbon-neutral express shipping on orders over $50.</p>
                        <p>Hassle-free 30-day money back return policy.</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Separator Line */}
            <hr className="border-zinc-200/80 my-2" />

            {/* Social Share */}
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] font-sans text-zinc-400 block mb-1 font-normal">Share</span>
                <div className="flex items-center gap-3.5 text-zinc-800">
                  <button
                    onClick={() => showToast('Shared to Facebook!')}
                    className="hover:text-zinc-500 transition-colors cursor-pointer p-0.5"
                    title="Share on Facebook"
                  >
                    <Facebook className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => showToast('Shared to X!')}
                    className="hover:text-zinc-500 transition-colors cursor-pointer p-0.5"
                    title="Share on Twitter"
                  >
                    <Twitter className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => showToast('Shared to Pinterest!')}
                    className="hover:text-zinc-500 transition-colors cursor-pointer p-0.5"
                    title="Share on Pinterest"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Separator Line */}
            <hr className="border-zinc-200/80 my-2.5" />

            {/* TRUST FEATURES - Easy Returns, Fast & Free Delivery, Style Support */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 py-0.5 text-center">
              {/* Easy Returns */}
              <div className="flex flex-col items-center space-y-1 px-0.5">
                <div className="w-9 h-9 flex items-center justify-center text-zinc-900 mb-0.5">
                  <svg className="w-8 h-8 stroke-current text-zinc-900" viewBox="0 0 24 24" fill="none" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3l7 4v8l-7 4-7-4V7l7-4z" />
                    <path d="M12 3v16" />
                    <path d="M19 7l-7 4-7-4" />
                    <circle cx="7" cy="16" r="3" fill="white" stroke="currentColor" strokeWidth="1.2" />
                    <path d="M8 16a1 1 0 1 0-1-1v1" />
                    <path d="M5.8 15L7 16" />
                  </svg>
                </div>
                <h4 className="text-[12px] sm:text-xs font-medium text-[#8C7355] tracking-tight">
                  Easy Returns
                </h4>
                <p className="text-[10px] sm:text-[11px] font-sans text-zinc-500 leading-tight">
                  Hassle-free returns within 14 days for your convenience.
                </p>
              </div>

              {/* Fast & Free Delivery */}
              <div className="flex flex-col items-center space-y-1 px-0.5">
                <div className="w-9 h-9 flex items-center justify-center text-zinc-900 mb-0.5">
                  <svg className="w-8 h-8 stroke-current text-zinc-900" viewBox="0 0 24 24" fill="none" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3l7 4v8l-7 4-7-4V7l7-4z" />
                    <path d="M12 3v16" />
                    <path d="M19 7l-7 4-7-4" />
                    <path d="M3 6h3" />
                    <path d="M2 10h4" />
                    <path d="M4 14h2" />
                  </svg>
                </div>
                <h4 className="text-[12px] sm:text-xs font-medium text-[#8C7355] tracking-tight">
                  Fast &amp; Free Delivery
                </h4>
                <p className="text-[10px] sm:text-[11px] font-sans text-zinc-500 leading-tight">
                  Free shipping on all orders above $75, no hidden fees.
                </p>
              </div>

              {/* Style Support */}
              <div className="flex flex-col items-center space-y-1 px-0.5">
                <div className="w-9 h-9 flex items-center justify-center text-zinc-900 mb-0.5">
                  <svg className="w-8 h-8 stroke-current text-zinc-900" viewBox="0 0 24 24" fill="none" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 14a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" />
                    <path d="M12 14v2" />
                    <path d="M8.5 10.5a4 4 0 0 1 7 0" />
                    <rect x="7.5" y="10" width="1.5" height="3" rx="0.75" fill="currentColor" />
                    <rect x="15" y="10" width="1.5" height="3" rx="0.75" fill="currentColor" />
                    <path d="M15.5 12.5a2.5 2.5 0 0 1-2.5 2.5h-1" />
                    <path d="M6 20a6 6 0 0 1 12 0" />
                  </svg>
                </div>
                <h4 className="text-[12px] sm:text-xs font-medium text-[#8C7355] tracking-tight">
                  Style Support
                </h4>
                <p className="text-[10px] sm:text-[11px] font-sans text-zinc-500 leading-tight">
                  Get personalized help with sizes, fits, and outfit ideas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* ABOUT PRODUCT SECTION */}
      <section className="w-full max-w-[1600px] mx-auto px-6 md:px-12 py-16 border-t border-zinc-200/80 mt-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.05, ease: 'easeOut' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12"
        >
          <div className="lg:col-span-4">
            <h2 className="text-2xl sm:text-3xl font-sans font-light text-zinc-900">
              About product
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-sm sm:text-base font-sans leading-relaxed text-zinc-700 max-w-2xl">
              Made with carefully selected ingredients, each formula combines real results with gentle care, supporting skin health and a steady routine. Suited for daily use, it adapts to your skin's needs whether you are at home, traveling, or simply taking a moment for yourself.
            </p>
          </div>
        </motion.div>

        {/* 2-Column Visual Grid - Left small 3:4 frame (4 cols), Wide Gap, Right big 3:4 frame (8 cols, offset lower) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-20 xl:gap-32 items-start">
          {/* Left Column: Smooth top-to-bottom reveal when in view */}
          <div className="lg:col-span-4 space-y-3 max-w-[380px] lg:max-w-none">
            {/* 3:4 Aspect Container controlling animation variants */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="w-full aspect-[3/4] overflow-hidden rounded-none relative shadow-xs bg-zinc-100/50"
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
              <motion.img
                variants={{
                  hidden: { clipPath: 'inset(0% 0% 100% 0%)' },
                  visible: {
                    clipPath: 'inset(0% 0% 0% 0%)',
                    transition: { duration: 0.7, delay: 0.65, ease: [0.25, 1, 0.5, 1] },
                  },
                }}
                src={aboutImages.left}
                onError={(e) => {
                  const target = e.currentTarget;
                  target.onerror = null;
                  target.src = product.image || IMAGES.essentialFormula;
                }}
                alt={`${product.name} application`}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover z-10"
              />
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 1.3, ease: 'easeOut' }}
              className="text-xs sm:text-sm font-sans text-zinc-600 leading-relaxed max-w-md pt-1"
            >
              Built with proven ingredients and attention to detail, each formula combines comfort, performance, and lasting results.
            </motion.p>
          </div>

          {/* Right Column: Smooth top-to-bottom reveal when user scrolls past 50% of the right image frame */}
          <div className="lg:col-span-8 lg:pt-16 xl:pt-24">
            {/* 3:4 Aspect Container controlling animation variants */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.55 }}
              className="w-full aspect-[3/4] overflow-hidden rounded-none relative shadow-xs bg-zinc-100/50"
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
              <motion.img
                variants={{
                  hidden: { clipPath: 'inset(0% 0% 100% 0%)' },
                  visible: {
                    clipPath: 'inset(0% 0% 0% 0%)',
                    transition: { duration: 0.7, delay: 0.65, ease: [0.25, 1, 0.5, 1] },
                  },
                }}
                src={aboutImages.right}
                onError={(e) => {
                  const target = e.currentTarget;
                  target.onerror = null;
                  target.src = product.hoverImage || product.image || IMAGES.beautyInBalance;
                }}
                alt={`${product.name} collection aesthetics`}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover z-10"
              />
            </motion.div>
          </div>
        </div>
      </section>


      {/* 9:16 Vertical Full Video Modal */}
      <AnimatePresence>
        {activeRoutineVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
            onClick={() => setActiveRoutineVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-[9/16] bg-black rounded-none overflow-hidden shadow-2xl border border-zinc-800 flex flex-col justify-between"
            >
              {/* Close Button Top Right */}
              <button
                onClick={() => setActiveRoutineVideo(null)}
                className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center backdrop-blur-sm transition-transform cursor-pointer hover:scale-110"
                title="Close video"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Video Player Frame 9:16 */}
              <video
                src={activeRoutineVideo.videoUrl}
                poster={activeRoutineVideo.poster}
                autoPlay
                loop
                playsInline
                controls
                className="w-full h-full object-cover"
              />

              {/* Video Info Banner */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4 pointer-events-none text-white">
                <p className="text-[10px] font-mono uppercase tracking-widest text-white/70">GRANGETTES ROUTINE</p>
                <h4 className="text-sm font-sans font-medium text-white">{activeRoutineVideo.title}</h4>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* GENTLE & EFFECTIVE / NOURISH SKIN SECTION */}
      <NourishSkinSection product={product} />

      {/* BEFORE & AFTER COMPARISON SECTION */}
      <BeforeAfterComparison 
        beforeImage={
          product.name.toLowerCase() === 'anti-ageing face cream' 
            ? pub('/Anti-ageing face cream before image.png') 
            : product.name.toLowerCase() === 'eye contour gel'
            ? pub('/Eye contour gel before image.png')
            : product.name.toLowerCase() === 'soothing face cream'
            ? pub('/Soothing face cream before image.png')
            : product.name.toLowerCase() === 'purifying face gel'
            ? pub('/purifying face gel before image.png')
            : product.name.toLowerCase() === 'regenerating body milk'
            ? pub('/Regenerating body milk before image.png')
            : product.name.toLowerCase() === 'make-up cleansing face lotion'
            ? pub('/Make-up cleansing face lotion before image.png')
            : undefined
        }
        afterImage={
          product.name.toLowerCase() === 'anti-ageing face cream' 
            ? pub('/Anti-ageing face cream after image.png') 
            : product.name.toLowerCase() === 'eye contour gel'
            ? pub('/Eye contour gel after image.png')
            : product.name.toLowerCase() === 'soothing face cream'
            ? pub('/Soothing face cream after image.png')
            : product.name.toLowerCase() === 'purifying face gel'
            ? pub('/purifying face gel after image.png')
            : product.name.toLowerCase() === 'regenerating body milk'
            ? pub('/Regenerating body milk after image.png')
            : product.name.toLowerCase() === 'make-up cleansing face lotion'
            ? pub('/Make-up cleansing face lotion after image.png')
            : undefined
        }
      />

      {/* GALLERY CAROUSEL SECTION */}
      <section className="w-full max-w-[1600px] mx-auto px-6 md:px-12 py-12 border-t border-zinc-200/80">
        <InteractiveGallery photos={galleryPhotos} />
      </section>

      {/* VALUE PROPS BAR */}
      <section className="w-full bg-[#FAF9F6] border-y border-zinc-200/80 py-8 my-8">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-zinc-200">
          <div className="flex items-center justify-center gap-3 py-2">
            <Cloud className="w-5 h-5 text-zinc-700 stroke-[1.5]" />
            <span className="text-xs sm:text-sm font-sans font-normal text-zinc-800">Natural materials</span>
          </div>
          <div className="flex items-center justify-center gap-3 py-2">
            <RotateCcw className="w-5 h-5 text-zinc-700 stroke-[1.5]" />
            <span className="text-xs sm:text-sm font-sans font-normal text-zinc-800">30-Days Free Returns</span>
          </div>
          <div className="flex items-center justify-center gap-3 py-2">
            <Lock className="w-5 h-5 text-zinc-700 stroke-[1.5]" />
            <span className="text-xs sm:text-sm font-sans font-normal text-zinc-800">Secure Payment</span>
          </div>
        </div>
      </section>

      {/* YOU MIGHT BE INTERESTED SECTION - Horizontal single-row carousel on all devices */}
      <section className="w-full max-w-[1600px] mx-auto px-6 md:px-12 py-12 border-t border-zinc-200/80">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl sm:text-3xl font-sans font-light text-zinc-900 tracking-tight">
            You might be interested
          </h2>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                if (recCarouselRef.current) {
                  const scrollAmount = recCarouselRef.current.clientWidth * 0.75;
                  recCarouselRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
                }
              }}
              className="p-2.5 border border-zinc-300 rounded-full hover:bg-zinc-200/60 transition-colors cursor-pointer"
              aria-label="Previous recommendation"
            >
              <ChevronLeft className="w-4 h-4 text-zinc-800" />
            </button>
            <button
              onClick={() => {
                if (recCarouselRef.current) {
                  const scrollAmount = recCarouselRef.current.clientWidth * 0.75;
                  recCarouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
                }
              }}
              className="p-2.5 border border-zinc-300 rounded-full hover:bg-zinc-200/60 transition-colors cursor-pointer"
              aria-label="Next recommendation"
            >
              <ChevronRight className="w-4 h-4 text-zinc-800" />
            </button>
          </div>
        </div>

        {/* Single Row Horizontal Carousel Container across mobile, tablet, and laptop/desktop */}
        <div
          ref={recCarouselRef}
          className="flex overflow-x-auto snap-x snap-mandatory gap-4 sm:gap-6 no-scrollbar scroll-smooth pb-4"
        >
          {recProducts.map((recP) => (
            <div
              key={recP.id}
              onClick={() => {
                onSelectProduct(recP);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex-none w-[70vw] min-w-[220px] sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] snap-start group cursor-pointer space-y-3"
            >
              <div className="relative aspect-[3/4] bg-[#F1EDE7] overflow-hidden rounded-none">
                {recP.isNew && (
                  <span className="absolute top-3 left-3 bg-zinc-900 text-white text-[9px] font-mono tracking-widest uppercase px-2 py-0.5 rounded-none z-10">
                    New
                  </span>
                )}
                {/* Image Track Container with Smooth Horizontal Sliding on Hover */}
                <div className="w-full h-full flex transition-transform duration-500 ease-in-out group-hover:-translate-x-full">
                  <img
                    src={recP.image}
                    alt={recP.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover shrink-0"
                  />
                  <img
                    src={recP.hoverImage || IMAGES.creamTexture}
                    alt={`${recP.name} hover`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover shrink-0"
                  />
                </div>
              </div>
              <div>
                <h4 className="text-sm font-sans font-normal text-zinc-900 group-hover:text-zinc-600 transition-colors">
                  {recP.name}
                </h4>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-xs font-sans text-zinc-800">${recP.price.toFixed(2)}</span>
                  {recP.originalPrice && (
                    <span className="text-xs font-sans text-zinc-400 line-through">
                      ${recP.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* REVIEWS & RATINGS SECTION */}
      <ProductReviewsSection product={product} />

      {/* STICKY BOTTOM ADD TO CART BAR ON SCROLL */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-zinc-200/90 shadow-2xl py-2 px-3 sm:py-2.5 sm:px-6"
          >
            <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-2.5 sm:gap-4">
              {/* Product Thumbnail & Info */}
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 sm:w-11 sm:h-11 rounded-none object-cover bg-zinc-100 flex-shrink-0 border border-zinc-200"
                />
                <div className="min-w-0 flex flex-col justify-center">
                  <h4 className="text-xs sm:text-sm font-sans font-medium text-zinc-900 truncate">
                    {product.name}
                  </h4>
                  <div className="flex items-center gap-2 text-[11px] sm:text-xs font-sans text-zinc-600">
                    <span className="font-semibold text-zinc-900">${product.price.toFixed(2)}</span>
                    {selectedSize && (
                      <span className="text-zinc-500 hidden sm:inline">| Size: {selectedSize}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Quantity Counter (Desktop) & Compact Add to Cart Button */}
              <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
                {/* Desktop Quantity Counter */}
                <div className="hidden md:flex items-center bg-[#F6F4EF] rounded-none h-9 px-2.5 gap-2">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-1 text-zinc-600 hover:text-zinc-900 transition-colors cursor-pointer"
                    disabled={quantity <= 1}
                    title="Decrease quantity"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-4 text-center text-xs font-sans font-medium text-zinc-900">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-1 text-zinc-600 hover:text-zinc-900 transition-colors cursor-pointer"
                    title="Increase quantity"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>

                {/* Compact Sticky Add to Cart Button with Shine Animation */}
                <button
                  onClick={handleAddToCartClick}
                  className="group bg-[#242424] hover:bg-black text-white h-9 sm:h-10 px-3.5 sm:px-6 rounded-none font-sans font-medium text-xs tracking-normal flex items-center justify-center gap-1.5 sm:gap-2 transition-colors cursor-pointer shadow-2xs animate-shine-pass whitespace-nowrap"
                >
                  {isAdded ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-xs">Added</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-3.5 h-3.5 text-white/80 group-hover:text-white transition-colors" />
                      <span className="text-xs font-medium">Add to Cart</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
