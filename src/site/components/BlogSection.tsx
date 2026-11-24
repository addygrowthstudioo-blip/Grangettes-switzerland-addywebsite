// @ts-nocheck -- original site code, kept exactly as provided (written for looser TS settings)
import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../data';

interface BlogSectionProps {
  onArticleClick: (articleTitle: string) => void;
}

export default function BlogSection({ onArticleClick }: BlogSectionProps) {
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
    <section id="journal" ref={containerRef} className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 bg-white dark:bg-white border-b border-zinc-200/60 transition-colors duration-300">
      <div className="w-full max-w-[1600px] mx-auto space-y-10 md:space-y-12">
        {/* Section Header */}
        <div className="flex items-end justify-between border-b border-zinc-200/80 pb-5 md:pb-6">
          <div className="space-y-1">
            <span className="block text-[13px] font-sans text-zinc-400 font-normal tracking-tight">
              Journal
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-[44px] font-sans font-light tracking-tight text-zinc-900 leading-tight">
              The skin editorial
            </h2>
          </div>
          <button
            onClick={() => onArticleClick('All Articles')}
            className="inline-flex items-center gap-1.5 text-sm font-sans font-normal text-zinc-800 hover:text-black transition-colors cursor-pointer group pb-1"
          >
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            <span>Read All</span>
          </button>
        </div>

        {/* Blog Post Grid with Staggered Left-to-Right Drop Down Curtain Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {BLOG_POSTS.map((post, idx) => {
            const creamDelay = 100 + idx * 350;
            const imageDelay = 500 + idx * 350;

            return (
              <div
                key={post.id}
                onClick={() => onArticleClick(post.title)}
                className="flex flex-col group cursor-pointer"
              >
                {/* Image Row with Left Vertical Rotated Date */}
                <div className="flex items-start gap-2.5 sm:gap-3.5 w-full">
                  {/* Vertical Date Text reading bottom to top */}
                  <span className="text-[11px] font-sans text-zinc-600 font-normal tracking-widest pt-1.5 select-none [writing-mode:vertical-rl] rotate-180 shrink-0">
                    {post.date}
                  </span>

                  {/* Sharp Rectangular Image Frame (0px rounded corners) */}
                  <div className="relative w-full aspect-[1.48/1] bg-transparent overflow-hidden">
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
                        src={post.image}
                        alt={post.title}
                        onError={(e) => {
                          const target = e.currentTarget;
                          if (post.fallbackImage && target.src !== post.fallbackImage) {
                            target.src = post.fallbackImage;
                          }
                        }}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                      />

                      {/* Hover Overlay: Centered "Read more" pill button */}
                      <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
                        <span className="bg-[#1e1e20] text-white text-[13px] font-sans font-medium px-4 py-2 rounded-sm shadow-md opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 ease-out">
                          Read more
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Title Description */}
                <h4 className="font-sans font-normal text-[15px] sm:text-[16px] md:text-[17px] text-zinc-900 leading-[1.35] tracking-tight mt-3.5 mb-8 group-hover:text-zinc-600 transition-colors line-clamp-2">
                  {post.title}
                </h4>

                {/* Bottom Metadata Bar with Category, Author & Right Arrow + Left-to-Right Hover Line */}
                <div className="relative mt-auto border-b border-zinc-200/90 pb-3 flex items-end justify-between text-left">
                  {/* Animated Left-to-Right Black Line on Hover */}
                  <div className="absolute bottom-[-1px] left-0 w-full h-[1.5px] bg-zinc-900 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out pointer-events-none" />

                  <div>
                    <span className="block text-[13px] font-sans font-medium text-zinc-800 leading-tight">
                      {post.category}
                    </span>
                    <span className="block text-[12px] font-sans font-normal text-zinc-400 mt-0.5">
                      {post.author}
                    </span>
                  </div>

                  <ArrowRight className="w-4.5 h-4.5 text-zinc-800 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
