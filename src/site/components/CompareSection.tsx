// @ts-nocheck -- original site code, kept exactly as provided (written for looser TS settings)
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { pub } from '../publicAssets';
import { motion, useInView } from 'motion/react';

export default function CompareSection() {
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [hasAnimated, setHasAnimated] = useState<boolean>(false);
  const userInteractedRef = useRef<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Trigger when 15% of section enters viewport
  const isInView = useInView(containerRef, { once: true, amount: 0.15 });

  // Automatic 1-time bar sweep animation (50% -> 25% left -> 75% right -> 50% center) when section scrolls into view
  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);
      let start: number | null = null;
      let animationFrameId: number;
      const duration = 2400; // 2.4s smooth demo sweep

      const animate = (timestamp: number) => {
        if (userInteractedRef.current) return;

        if (!start) start = timestamp;
        const elapsed = timestamp - start;

        if (elapsed < duration) {
          const progress = elapsed / duration;
          // Smooth sine wave sweep: 50 -> 25 -> 75 -> 50
          const currentPos = 50 - 25 * Math.sin(progress * 2 * Math.PI);
          setSliderPosition(currentPos);
          animationFrameId = requestAnimationFrame(animate);
        } else {
          setSliderPosition(50);
        }
      };

      animationFrameId = requestAnimationFrame(animate);

      return () => {
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
      };
    }
  }, [isInView, hasAnimated]);

  const stopAutoAnimation = () => {
    userInteractedRef.current = true;
    setHasAnimated(true);
  };

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 3) percentage = 3;
    if (percentage > 97) percentage = 97;
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    stopAutoAnimation();
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging || e.buttons === 1) {
      stopAutoAnimation();
      handleMove(e.clientX);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    stopAutoAnimation();
    setIsDragging(true);
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <section
      id="compare"
      className="py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 lg:px-12 bg-white dark:bg-white border-b border-zinc-200/60 transition-colors duration-300"
    >
      <div className="w-full max-w-[1600px] mx-auto">
        {/* Full-Frame 16:9 Interactive Image Comparison Slider */}
        <motion.div
          initial={{ opacity: 0, scale: 0.99 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="w-full"
        >
          <div
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onMouseMove={handleMouseMove}
            onTouchStart={(e) => {
              stopAutoAnimation();
              setIsDragging(true);
              handleTouchMove(e);
            }}
            onTouchEnd={() => setIsDragging(false)}
            onTouchMove={handleTouchMove}
            className="relative w-full aspect-[16/9] rounded-none overflow-hidden bg-zinc-100 border border-zinc-200/60 shadow-lg select-none touch-none cursor-ew-resize group"
          >
            {/* Floating BEFORE & AFTER Labels */}
            <div className="absolute top-4 sm:top-6 left-4 sm:left-6 z-30 pointer-events-none">
              <span className="bg-black/60 backdrop-blur-md text-white text-xs sm:text-sm font-sans font-medium px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-sm tracking-wider uppercase shadow-md border border-white/20">
                BEFORE
              </span>
            </div>
            <div className="absolute top-4 sm:top-6 right-4 sm:right-6 z-30 pointer-events-none">
              <span className="bg-black/60 backdrop-blur-md text-white text-xs sm:text-sm font-sans font-medium px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-sm tracking-wider uppercase shadow-md border border-white/20">
                AFTER
              </span>
            </div>

            {/* Base Image Layer (After Image on Right Side) */}
            <img
              src={pub("/compare after.png")}
              alt="Skin after transformation"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Top Image Layer (Before Image on Left Side) */}
            <img
              src={pub("/compare before.png")}
              alt="Skin before treatment"
              referrerPolicy="no-referrer"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              className="absolute inset-0 w-full h-full object-cover transition-none"
            />

            {/* Vertical Slider Divider Line */}
            <div
              className="absolute top-0 bottom-0 w-[2px] bg-white z-20 pointer-events-none drop-shadow-md"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* White Circular Grip Button with ||| Icon */}
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 sm:w-10 sm:h-10 bg-white rounded-full shadow-lg border border-zinc-200/80 flex items-center justify-center gap-0.5 text-zinc-800 cursor-ew-resize transition-transform group-hover:scale-105">
                <span className="w-0.5 h-3.5 bg-zinc-800 rounded-full inline-block" />
                <span className="w-0.5 h-3.5 bg-zinc-800 rounded-full inline-block" />
                <span className="w-0.5 h-3.5 bg-zinc-800 rounded-full inline-block" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

