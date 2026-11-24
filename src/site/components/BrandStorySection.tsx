// @ts-nocheck -- original site code, kept exactly as provided (written for looser TS settings)
import React, { useEffect, useRef, useState } from 'react';
import { pub } from '../publicAssets';
import CircularText from './CircularText';
import { Plus } from 'lucide-react';
import { IMAGES } from '../data';

interface BrandStorySectionProps {
  onShowProducts: () => void;
}

export default function BrandStorySection({ onShowProducts }: BrandStorySectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
        }
      },
      { threshold: 0.35, rootMargin: '0px 0px -60px 0px' }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={containerRef}
      className="py-16 md:py-24 px-4 sm:px-6 md:px-8 lg:px-12 bg-[#f2f2f4] dark:bg-[#f2f2f4] border-b border-zinc-200/60 transition-colors duration-300 overflow-hidden relative"
    >
      <div className="w-full max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Side: Brand Narrative */}
        <div className="md:col-span-6 flex flex-col justify-between py-2 md:pr-4 h-full">
          <div>
            <span className="text-[13px] text-zinc-500 font-sans tracking-tight block mb-4 md:mb-6">
              Who we are
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-[40px] lg:text-[46px] font-sans font-normal tracking-tight text-zinc-900 leading-[1.12] mb-12 lg:mb-20">
              We didn't know where it would go. We just knew it had to exist.
            </h2>
          </div>
          <p className="text-[13px] sm:text-[14px] text-zinc-600 font-sans leading-relaxed max-w-xl">
            Ideas rarely arrive fully formed — ours didn't either. We didn't set out to build a line. We set out to solve something, and the products came from that process. We had no idea what shape it would take. We just made sure we had what we needed to find out.
          </p>
        </div>

        {/* Right Side: Animated Image Container */}
        <div className="md:col-span-6 relative">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-transparent">
            {/* Curtain 1: Light Cream Box Drop Down (Top to Bottom) */}
            <div
              className="absolute top-0 left-0 w-full h-full bg-[#eae8e3] z-10"
              style={{
                clipPath: isRevealed
                  ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%)'
                  : 'polygon(0 0, 100% 0, 100% 0%, 0 0%)',
                transition: 'clip-path 600ms cubic-bezier(0.25, 1, 0.5, 1)',
                transitionDelay: '100ms',
              }}
            />

            {/* Curtain 2: Image Drop Down Overlay on top of Cream Box (Top to Bottom) */}
            <div
              className="absolute top-0 left-0 w-full h-full z-15"
              style={{
                clipPath: isRevealed
                  ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%)'
                  : 'polygon(0 0, 100% 0, 100% 0%, 0 0%)',
                transition: 'clip-path 700ms cubic-bezier(0.25, 1, 0.5, 1)',
                transitionDelay: '700ms',
              }}
            >
              <img
                src={pub('/WHO WE ARE SECTION IMAGE.png')}
                alt="Who we are"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Seamless Rotating Circular Badge centered on the left edge */}
            <div
              className={`absolute -left-14 sm:-left-16 top-1/2 -translate-y-1/2 z-20 pointer-events-none transition-opacity duration-500 ${
                isRevealed ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ transitionDelay: '1300ms' }}
            >
              <CircularText size={128} />
            </div>

            {/* + View products overlay button at bottom right */}
            <button
              onClick={onShowProducts}
              className={`absolute bottom-0 right-0 z-20 bg-[#1e1e20] hover:bg-black text-white text-[13px] font-sans font-medium px-5 py-3 tracking-normal flex items-center gap-2 cursor-pointer transition-all duration-500 ${
                isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
              }`}
              style={{ transitionDelay: '1300ms' }}
            >
              <Plus className="w-4 h-4 stroke-[2]" />
              View products
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
