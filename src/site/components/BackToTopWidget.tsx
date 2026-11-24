// @ts-nocheck -- original site code, kept exactly as provided (written for looser TS settings)
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronUp } from 'lucide-react';

export default function BackToTopWidget() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    // If Lenis smooth scroll instance exists, use long duration for slow, luxurious smooth scroll
    if ((window as any).lenis) {
      (window as any).lenis.scrollTo(0, {
        duration: 2.4, // Slow, gentle duration (2.4 seconds)
        easing: (t: number) => 1 - Math.pow(1 - t, 3), // Smooth ease-out
      });
    } else {
      // Fallback smooth slow scroll using requestAnimationFrame
      const startPosition = window.scrollY || document.documentElement.scrollTop;
      const duration = 2200; // 2.2 seconds
      let startTime: number | null = null;

      const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

      const animation = (currentTime: number) => {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        const easeProgress = easeOutCubic(progress);

        window.scrollTo(0, startPosition * (1 - easeProgress));

        if (timeElapsed < duration) {
          requestAnimationFrame(animation);
        }
      };

      requestAnimationFrame(animation);
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed right-3 sm:right-6 bottom-16 sm:bottom-20 z-50 flex flex-col items-center select-none"
        >
          {/* Back To Top Button Only (Social Icons Removed) */}
          <button
            onClick={scrollToTop}
            className="group bg-black hover:bg-zinc-800 text-white dark:bg-black dark:text-white rounded-none pt-2.5 pb-3 px-2 sm:pt-3.5 sm:pb-4 sm:px-3 flex flex-col items-center justify-center gap-1.5 sm:gap-2 cursor-pointer transition-all duration-300 shadow-xl shadow-black/20 hover:shadow-2xl active:scale-95 border border-zinc-800"
            title="Back to top"
          >
            <ChevronUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.2] text-white group-hover:-translate-y-1 transition-transform duration-300" />
            <span
              className="text-[9px] sm:text-[11px] font-sans font-medium tracking-wider text-white whitespace-nowrap select-none uppercase"
              style={{
                writingMode: 'vertical-rl',
                transform: 'rotate(180deg)',
              }}
            >
              Back to top
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

