// @ts-nocheck -- original site code, kept exactly as provided (written for looser TS settings)
import React, { useRef, useState, useEffect } from 'react';
import { pub } from '../publicAssets';
import { motion } from 'motion/react';
import { IMAGES } from '../data';
import RollingText from './RollingText';

interface InstagramPost {
  id: string;
  image: string;
  alt: string;
  link: string;
  likes?: string;
}

const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'insta-1',
    image: pub('/LINK 1 IMAGE.jpg'),
    alt: 'Instagram Post 1',
    link: 'https://www.instagram.com/p/DbPzibWkthd/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
  },
  {
    id: 'insta-2',
    image: pub('/LINK 2 IMAGE.jpg'),
    alt: 'Instagram Post 2',
    link: 'https://www.instagram.com/p/DaA1-w-mUv3/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
  },
  {
    id: 'insta-3',
    image: pub('/LINK 3 IMAGE.jpg'),
    alt: 'Instagram Post 3',
    link: 'https://www.instagram.com/p/DZ1kvP8kpcn/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
  },
  {
    id: 'insta-4',
    image: pub('/LINK 4 IMAGE.jpg'),
    alt: 'Instagram Post 4',
    link: 'https://www.instagram.com/p/DYzdlUZGfFb/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
  },
  {
    id: 'insta-5',
    image: pub('/LINK 5 IMAGE.jpg'),
    alt: 'Instagram Post 5',
    link: 'https://www.instagram.com/p/DX__aKhGTc4/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
  },
  {
    id: 'insta-6',
    image: pub('/LINK 6 IMAGE.jpg'),
    alt: 'Instagram Post 6',
    link: 'https://www.instagram.com/p/DVAzLt-GRFb/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
  },
  {
    id: 'insta-7',
    image: pub('/LINK 7 IMAGE.jpg'),
    alt: 'Instagram Post 7',
    link: 'https://www.instagram.com/p/DOglz0BjPx4/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
  },
  {
    id: 'insta-8',
    image: pub('/LINK 8 IMAGE.jpg'),
    alt: 'Instagram Post 8',
    link: 'https://www.instagram.com/p/DMQVB4pN-1q/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
  },
  {
    id: 'insta-9',
    image: pub('/LINK 9 IMAGE.jpg'),
    alt: 'Instagram Post 9',
    link: 'https://www.instagram.com/p/DKcdJu2vmy-/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
  },
  {
    id: 'insta-10',
    image: pub('/LINK 10 IMAGE.jpg'),
    alt: 'Instagram Post 10',
    link: 'https://www.instagram.com/p/DHWSrzSvC5s/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
  },
];

// Tripled list for infinite seamless loop wrapping
const LOOPED_POSTS = [...INSTAGRAM_POSTS, ...INSTAGRAM_POSTS, ...INSTAGRAM_POSTS];

export default function InstagramSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Smooth continuous requestAnimationFrame auto-scroll
  useEffect(() => {
    let animId: number;

    const step = () => {
      if (scrollRef.current && !isMouseDown && !isHovered) {
        scrollRef.current.scrollLeft += 0.85; // Continuous right-to-left slide speed

        const singleSetWidth = scrollRef.current.scrollWidth / 3;
        if (singleSetWidth > 0) {
          if (scrollRef.current.scrollLeft >= singleSetWidth * 2) {
            scrollRef.current.scrollLeft -= singleSetWidth;
          } else if (scrollRef.current.scrollLeft <= 0) {
            scrollRef.current.scrollLeft += singleSetWidth;
          }
        }
      }
      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [isMouseDown, isHovered]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsMouseDown(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseLeaveOrUp = () => {
    setIsMouseDown(false);
    setIsHovered(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isMouseDown || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 bg-white transition-colors duration-300">
      <div className="w-full max-w-[1600px] mx-auto">
        {/* Soft Warm-Gray Container Card */}
        <div className="bg-[#f4f4f0] rounded-none p-6 sm:p-10 md:p-12 lg:p-14 overflow-hidden border border-zinc-200/50 shadow-2xs">
          
          {/* Header Block: Title + Info Profile + Follow Us Button */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 lg:gap-12 pb-8 sm:pb-10 md:pb-12">
            {/* Left Title */}
            <h2 className="text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] font-sans font-normal tracking-tight text-zinc-900 leading-[1.12]">
              Find More in Instagram
            </h2>

            {/* Right Info & Follow Box */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 lg:gap-8 w-full lg:w-auto justify-between lg:justify-end">
              <p className="text-xs sm:text-sm text-zinc-600 font-sans max-w-xs leading-relaxed">
                Explore our latest skincare tips, products, and exclusive offers on Instagram.
              </p>

              {/* Profile Badge & Follow Button */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 shrink-0 w-full sm:w-auto mt-2 sm:mt-0">
                <div className="flex items-center gap-3">
                  {/* Custom Avatar Icon */}
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#1e1e1e] text-white font-sans font-medium text-base flex items-center justify-center shrink-0 shadow-2xs">
                    G
                  </div>

                  {/* Handle Name */}
                  <div className="flex flex-col min-w-0 max-w-[180px] sm:max-w-none">
                    <span className="text-[13px] sm:text-sm font-sans font-medium text-zinc-900 leading-tight truncate">
                      @grangettesswitzerland
                    </span>
                    <span className="text-xs font-sans text-zinc-500 font-normal mt-0.5">
                      13k Followers
                    </span>
                  </div>
                </div>

                {/* Follow Button */}
                <a
                  href="https://www.instagram.com/grangettesswitzerland/"
                  target="_blank"
                  rel="noreferrer"
                  className="group ml-auto sm:ml-2 inline-flex items-center justify-center bg-[#1e1e1e] hover:bg-black text-white text-[10px] sm:text-[11px] font-sans font-medium tracking-wider uppercase px-4 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all duration-200 cursor-pointer shadow-2xs hover:scale-102 active:scale-98 shrink-0"
                >
                  <RollingText text="FOLLOW US" />
                </a>
              </div>
            </div>
          </div>

          {/* Draggable & Continuously Auto-Scrolling Horizontal Image Gallery Carousel */}
          <div
            ref={scrollRef}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeaveOrUp}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseLeaveOrUp}
            onMouseMove={handleMouseMove}
            onTouchStart={() => setIsHovered(true)}
            onTouchEnd={() => setIsHovered(false)}
            className="flex items-center gap-4 sm:gap-5 md:gap-6 overflow-x-auto no-scrollbar cursor-grab active:cursor-grabbing select-none pb-2 -mx-2 px-2"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {LOOPED_POSTS.map((post, idx) => (
              <motion.a
                key={`${post.id}-${idx}`}
                href={post.link}
                target="_blank"
                rel="noreferrer"
                className="w-[220px] sm:w-[270px] md:w-[310px] aspect-[3/4] overflow-hidden bg-zinc-200/80 shrink-0 relative group shadow-2xs block cursor-pointer"
              >
                <img
                  src={post.image}
                  alt={post.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none"
                />
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </motion.a>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
