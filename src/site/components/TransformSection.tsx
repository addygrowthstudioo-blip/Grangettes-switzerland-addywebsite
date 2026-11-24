// @ts-nocheck -- original site code, kept exactly as provided (written for looser TS settings)
import React, { useEffect, useRef, useState } from 'react';
import { INTENTION_CARDS } from '../data';
import RollingText from './RollingText';

export default function TransformSection() {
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
      id="about-transform"
      ref={containerRef}
      className="py-20 md:py-28 px-4 sm:px-6 md:px-8 lg:px-12 bg-[#f8f8f9] dark:bg-[#f8f8f9] border-b border-zinc-200/60 transition-colors duration-300"
    >
      <div className="w-full max-w-[1600px] mx-auto space-y-12">
        {/* Section Header */}
        <div className="space-y-4 sm:space-y-6">
          <p className="text-base sm:text-lg text-zinc-500 font-sans font-normal tracking-normal">
            Our standards
          </p>

          <h2 className="text-4xl sm:text-5xl md:text-[52px] lg:text-[60px] font-sans font-normal tracking-tight text-zinc-900 leading-[1.12] max-w-5xl">
            Formulated with intention
          </h2>

          <div>
            <button
              onClick={() => {
                document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group inline-flex items-center gap-2.5 bg-[#1e1e20] hover:bg-black text-white text-[12px] font-sans tracking-widest uppercase font-medium px-5 py-3 rounded-sm transition-all duration-200 cursor-pointer shadow-xs hover:shadow-md"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white flex-shrink-0" />
              <RollingText text="READ ABOUT US" />
            </button>
          </div>
        </div>

        {/* 3 Column Product Concept Cards Grid - Animated Left-to-Right Drop Down Image Reveal when scrolled into view */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 pt-4">
          {INTENTION_CARDS.map((card, idx) => {
            const creamDelay = 100 + idx * 350;
            const imageDelay = 500 + idx * 350;
            const pillDelay = 900 + idx * 350;

            return (
              <div
                key={card.id}
                className="relative flex flex-col justify-start h-[460px] sm:h-[500px] lg:h-[540px] group cursor-pointer select-none"
              >
                {/* Single-layer Image Frame - Contracts/slides up smoothly on hover */}
                <div className="relative w-full h-full group-hover:h-[calc(100%-86px)] rounded-none overflow-hidden bg-transparent border border-zinc-200/50 shadow-2xs transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]">
                  {/* Floating Top Pill Tag */}
                  <span
                    className={`absolute top-4 left-4 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-none text-xs sm:text-[13px] font-sans text-zinc-900 font-medium shadow-xs z-20 tracking-wider uppercase transition-opacity duration-500 ${
                      isRevealed ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{ transitionDelay: `${pillDelay}ms` }}
                  >
                    {card.pill}
                  </span>

                  {/* Curtain 1: Light Cream Box Drop Down (Top to Bottom) */}
                  <div
                    className="absolute top-0 left-0 w-full h-full bg-[#eae8e3] z-10"
                    style={{
                      clipPath: isRevealed
                        ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%)'
                        : 'polygon(0 0, 100% 0, 100% 0%, 0 0%)',
                      transition: 'clip-path 600ms cubic-bezier(0.25, 1, 0.5, 1)',
                      transitionDelay: `${creamDelay}ms`,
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
                      transitionDelay: `${imageDelay}ms`,
                    }}
                  >
                    <img
                      src={card.image}
                      alt={card.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                </div>

                {/* Smooth Slide-up Description Area beneath the image */}
                <div className="w-full h-0 opacity-0 group-hover:h-[86px] group-hover:opacity-100 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden">
                  <div className="pt-3.5 flex items-start gap-3.5 px-0.5">
                    <span className="text-xs font-sans text-zinc-500 border border-zinc-300/80 bg-white rounded-none w-5 h-5 flex items-center justify-center font-medium flex-shrink-0 mt-0.5 shadow-2xs">
                      {card.number}
                    </span>
                    <p className="text-xs sm:text-[13px] text-zinc-700 font-sans leading-relaxed tracking-tight">
                      {card.text}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
