// @ts-nocheck -- original site code, kept exactly as provided (written for looser TS settings)
import React, { useEffect, useRef, useState } from 'react';
import { pub } from '../publicAssets';
import { ShieldCheck, ArrowRight, Sparkles, Award, FlaskConical } from 'lucide-react';
import { IMAGES } from '../data';

const dnaGlassBg = IMAGES.dnaGlassBg;
const beigeCreamTube = IMAGES.beigeCreamTube;

interface DnaSectionProps {
  onShopClick: () => void;
}

export default function DnaSection({ onShopClick }: DnaSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [videoSrc, setVideoSrc] = useState(pub('/Dna video background.mp4'));

  const handleVideoError = () => {
    if (videoSrc === pub('/Dna video background.mp4')) {
      setVideoSrc(pub('/PART OF THE ROUTINE VIDEO 2.mp4'));
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -40px 0px' }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div id="convictions" ref={containerRef} className="w-full bg-[#00143a] overflow-hidden">
      {/* SECTION 1: Dark Blue Swiss Science & DNA Banner */}
      <section className="relative w-full min-h-[480px] md:min-h-[560px] lg:min-h-[600px] flex items-center justify-center bg-[#011438] px-4 sm:px-8 md:px-16 lg:px-24 py-12 sm:py-16 overflow-hidden select-none">
        
        {/* Background Video */}
        <div className="absolute inset-0 pointer-events-none opacity-90">
          <video
            key={videoSrc}
            autoPlay
            loop
            muted
            playsInline
            src={videoSrc}
            onError={handleVideoError}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/10 to-black/30" />
        </div>

        {/* Content Container */}
        <div className="relative w-full max-w-[1280px] bg-white text-zinc-900 rounded-none shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 z-10 border border-white/10">
          
          {/* Left Column: Formulation Narrative */}
          <div className="flex flex-col justify-center p-8 sm:p-12 md:p-14 lg:p-18 space-y-6 bg-white min-h-[260px]">
            <div className="inline-flex items-center gap-2 text-xs font-sans font-semibold text-zinc-500 uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-blue-900" />
              Our Core Philosophy
            </div>
            
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-sans font-light tracking-tight text-[#1a1a1a] leading-snug">
              In regards to our commitments: High-performance Swiss skincare crafted with total transparency and zero compromise.
            </h2>
            
            <p className="text-sm text-zinc-600 font-sans leading-relaxed">
              Formulated in Switzerland using bio-identical actives, zero controversial substances, and rigorous clinical oversight for daily use on sensitive skin.
            </p>

            <div className="pt-2">
              <button
                onClick={onShopClick}
                className="group inline-flex items-center gap-2.5 text-[14px] md:text-[15px] font-sans tracking-wide text-zinc-800 hover:text-black font-medium transition-colors duration-200 cursor-pointer"
              >
                <ArrowRight className="w-4.5 h-4.5 text-zinc-700 group-hover:translate-x-1 transition-transform duration-200 stroke-[1.5]" />
                <span className="border-b border-zinc-400 pb-0.5">Explore Products</span>
              </button>
            </div>
          </div>

          {/* Right Column: Product Image Curtain Animation */}
          <div className="relative bg-transparent aspect-[4/3] md:aspect-auto min-h-[300px] md:h-full overflow-hidden flex items-center justify-center">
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

            <div
              className="absolute top-0 left-0 w-full h-full z-15 overflow-hidden"
              style={{
                clipPath: isRevealed
                  ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%)'
                  : 'polygon(0 0, 100% 0, 100% 0%, 0 0%)',
                transition: 'clip-path 700ms cubic-bezier(0.25, 1, 0.5, 1)',
                transitionDelay: '600ms',
              }}
            >
              <img
                src={pub('/our core philosophy image.png')}
                alt="Our Core Philosophy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transform hover:scale-102 transition-transform duration-700"
              />
            </div>
          </div>

        </div>

      </section>

      {/* Underbar Quality Pills */}
      <div className="bg-white border-b border-zinc-200/50 py-5 dark:bg-white transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-16 text-zinc-600 text-[13px] font-sans">
            <div className="flex items-center gap-2.5">
              <FlaskConical className="w-4 h-4 text-zinc-500 stroke-[1.5]" />
              <span className="font-medium tracking-wide">Dermatologically Certified</span>
            </div>
            <div className="hidden sm:block text-zinc-300">|</div>
            <div className="flex items-center gap-2.5">
              <Award className="w-4 h-4 text-zinc-500 stroke-[1.5]" />
              <span className="font-medium tracking-wide">100/100 Yuka Excellent</span>
            </div>
            <div className="hidden sm:block text-zinc-300">|</div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-zinc-500 stroke-[1.5]" />
              <span className="font-medium tracking-wide">100% Swiss Formulation</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

