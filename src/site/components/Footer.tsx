// @ts-nocheck -- original site code, kept exactly as provided (written for looser TS settings)
import React, { useState, useEffect, useRef } from 'react';
import { pub } from '../publicAssets';
import { ArrowRight, Instagram, Facebook, Twitter, Linkedin, Youtube, Loader2, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { IMAGES } from '../data';

interface FooterProps {
  onCategorySelect?: (category: string) => void;
  onConvictionsClick?: () => void;
  onOpenPrivacyPolicy?: () => void;
  showToast: (msg: string, type?: 'success' | 'info') => void;
}

export default function Footer({ onCategorySelect, onConvictionsClick, onOpenPrivacyPolicy, showToast }: FooterProps) {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const footerRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
        }
      },
      { threshold: 0.25, rootMargin: '0px 0px -60px 0px' }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Accordion state for mobile view
  const [openShop, setOpenShop] = useState(false);
  const [openExplore, setOpenExplore] = useState(false);
  const [openLegal, setOpenLegal] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setEmail('');
      showToast('Thank you for joining our newsletter!', 'success');
    }, 800);
  };

  return (
    <footer ref={footerRef} className="bg-[#F5F4F0] text-zinc-800 transition-colors duration-300">
      {/* BRAND TRUST & EXPERTISE BAR (4 COLUMNS WITH DIVIDERS) - 2x2 Grid on Mobile, 4-Cols on Desktop */}
      <div className="w-full bg-[#F5F2F4] border-t border-b border-zinc-200/80 py-6 sm:py-12 px-3 sm:px-8 md:px-16">
        <div className="max-w-[1600px] mx-auto grid grid-cols-2 lg:grid-cols-4 text-center lg:divide-x lg:divide-zinc-300/70">
          
          {/* Item 1: Worldwide */}
          <div className="flex flex-col items-center px-2 sm:px-4 py-4 sm:py-4 lg:py-2 border-r border-b border-zinc-300/60 lg:border-r-0 lg:border-b-0">
            <div className="w-9 h-9 sm:w-12 sm:h-12 flex items-center justify-center text-zinc-900 mb-2 sm:mb-3">
              <svg className="w-7 h-7 sm:w-10 sm:h-10 text-zinc-900 stroke-[1.2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9"/>
                <path d="M3.6 9h16.8"/>
                <path d="M3.6 15h16.8"/>
                <path d="M11.5 3a17 17 0 0 0 0 18"/>
                <path d="M12.5 3a17 17 0 0 1 0 18"/>
              </svg>
            </div>
            <h3 className="text-xs sm:text-base lg:text-lg font-medium text-[#2C1D27] tracking-tight">
              Worldwide
            </h3>
            <p className="text-[11px] sm:text-xs lg:text-sm font-sans text-[#5A4D57] leading-snug sm:leading-relaxed pt-1 max-w-[220px]">
              Receive your order anywhere in the world
            </p>
          </div>

          {/* Item 2: Beauty Experts */}
          <div className="flex flex-col items-center px-2 sm:px-4 py-4 sm:py-4 lg:py-2 border-b border-zinc-300/60 lg:border-b-0">
            <div className="w-9 h-9 sm:w-12 sm:h-12 flex items-center justify-center text-zinc-900 mb-2 sm:mb-3">
              <svg className="w-7 h-7 sm:w-10 sm:h-10 text-zinc-900 stroke-[1.2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                {/* Pump bottle */}
                <rect x="3" y="11" width="5" height="10" rx="1"/>
                <path d="M5 11V8a1 1 0 0 1 1-1h1"/>
                <path d="M4 8h4"/>
                {/* Cream Jar */}
                <rect x="10" y="13" width="6" height="8" rx="1"/>
                <path d="M9.5 13h7"/>
                {/* Skincare Tube */}
                <path d="M18 9l2 12h-3l-1-12z"/>
                <path d="M18 9h2"/>
              </svg>
            </div>
            <h3 className="text-xs sm:text-base lg:text-lg font-medium text-[#2C1D27] tracking-tight">
              Beauty Experts
            </h3>
            <p className="text-[11px] sm:text-xs lg:text-sm font-sans text-[#5A4D57] leading-snug sm:leading-relaxed pt-1 max-w-[220px]">
              Talk to our experts by chat or e-mail
            </p>
          </div>

          {/* Item 3: 100% secure */}
          <div className="flex flex-col items-center px-2 sm:px-4 py-4 sm:py-4 lg:py-2 border-r border-zinc-300/60 lg:border-r-0">
            <div className="w-9 h-9 sm:w-12 sm:h-12 flex items-center justify-center text-zinc-900 mb-2 sm:mb-3">
              <svg className="w-7 h-7 sm:w-10 sm:h-10 text-zinc-900 stroke-[1.2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                <circle cx="12" cy="12" r="3" fill="none"/>
                <path d="m9.5 12 1.8 1.8 3.2-3.2"/>
              </svg>
            </div>
            <h3 className="text-xs sm:text-base lg:text-lg font-medium text-[#2C1D27] tracking-tight">
              100% secure
            </h3>
            <p className="text-[11px] sm:text-xs lg:text-sm font-sans text-[#5A4D57] leading-snug sm:leading-relaxed pt-1 max-w-[220px]">
              Don’t worry, all orders are processed securely
            </p>
          </div>

          {/* Item 4: Loyalty program */}
          <div className="flex flex-col items-center px-2 sm:px-4 py-4 sm:py-4 lg:py-2">
            <div className="w-9 h-9 sm:w-12 sm:h-12 flex items-center justify-center text-zinc-900 mb-2 sm:mb-3">
              <svg className="w-7 h-7 sm:w-10 sm:h-10 text-zinc-900 stroke-[1.2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                {/* Badge rosette star */}
                <circle cx="12" cy="7" r="3.5"/>
                <polygon points="12,5 12.8,6.5 14.5,6.8 13.2,8 13.5,9.7 12,8.8 10.5,9.7 10.8,8 9.5,6.8 11.2,6.5"/>
                {/* Cupped hands */}
                <path d="M4 14l2.5 5a2 2 0 0 0 1.8 1h3.7"/>
                <path d="M20 14l-2.5 5a2 2 0 0 1-1.8 1h-3.7"/>
                <path d="M2 13a2 2 0 0 1 2-2h2.5l2 2.5"/>
                <path d="M22 13a2 2 0 0 0-2-2h-2.5l-2 2.5"/>
              </svg>
            </div>
            <h3 className="text-xs sm:text-base lg:text-lg font-medium text-[#2C1D27] tracking-tight">
              Loyalty program
            </h3>
            <p className="text-[11px] sm:text-xs lg:text-sm font-sans text-[#5A4D57] leading-snug sm:leading-relaxed pt-1 max-w-[220px]">
              Collect points and enjoy a host of benefits!
            </p>
          </div>

        </div>
      </div>

      <div className="w-full max-w-[1600px] mx-auto space-y-10 sm:space-y-12 md:space-y-16 pt-12 sm:pt-16 pb-12 sm:pb-16 px-5 sm:px-8 md:px-16">
        
        {/* Top Section: AQUA: Title & Brand Statement */}
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8 lg:gap-12 lg:items-center">
          
          {/* Left Column: Big AQUA: Brand Logo + Slogan */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-sans font-normal tracking-tight text-zinc-900 leading-none select-none uppercase flex flex-wrap items-baseline gap-x-2">
              <span>Grangettes</span>
              <span className="font-light text-zinc-800 text-2xl sm:text-4xl md:text-5xl lg:text-6xl">Switzerland</span>
            </h1>
            <p className="text-sm sm:text-base text-zinc-600 font-sans leading-relaxed max-w-xl mt-4 sm:mt-6">
              Fewer products. Better skin. That’s the whole idea — formulas that do more with less, so your routine stays simple and your skin gets everything it needs.
            </p>
          </div>

          {/* Desktop-only Image Position with Drop Down Curtain Reveal Animation (on lg screens) */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="relative w-full aspect-[1.65/1] rounded-none overflow-hidden bg-transparent shadow-2xs border border-zinc-200/60">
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
                  src={pub('/bottom image.png')}
                  onError={(e) => {
                    e.currentTarget.src = IMAGES.beautyInBalance;
                  }}
                  alt="Grangettes Switzerland Skincare"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover filter brightness-[0.98] contrast-[1.02]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE ACCORDION & LINKS SECTION (lg:hidden) */}
        <div className="lg:hidden space-y-6 pt-2">
          {/* Accordions */}
          <div className="border-t border-b border-zinc-300/70 divide-y divide-zinc-300/70">
            
            {/* SHOP Accordion */}
            <div>
              <button
                type="button"
                onClick={() => setOpenShop(!openShop)}
                className="w-full flex items-center justify-between py-4 text-xs font-sans font-medium tracking-wider text-zinc-900 uppercase text-left cursor-pointer"
              >
                <span>SHOP</span>
                <motion.div
                  animate={{ rotate: openShop ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-4 h-4 text-zinc-700" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openShop && (
                  <motion.ul
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden space-y-2.5 text-sm font-sans text-zinc-600"
                  >
                    <div className="pb-4 space-y-2.5">
                      <li>
                    <a
                      href="#catalog"
                      onClick={(e) => {
                        e.preventDefault();
                        if (onCategorySelect) onCategorySelect('skincare');
                        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="hover:text-zinc-950"
                    >
                      Skincare
                    </a>
                  </li>
                  <li>
                    <a
                      href="#catalog"
                      onClick={(e) => {
                        e.preventDefault();
                        if (onCategorySelect) onCategorySelect('bodycare');
                        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="hover:text-zinc-950"
                    >
                      Bodycare
                    </a>
                  </li>
                  <li>
                    <a
                      href="#catalog"
                      onClick={(e) => {
                        e.preventDefault();
                        if (onCategorySelect) onCategorySelect('sets');
                        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="hover:text-zinc-950"
                    >
                      Sets
                    </a>
                  </li>
                  <li>
                    <a
                      href="#catalog"
                      onClick={(e) => {
                        e.preventDefault();
                        if (onCategorySelect) onCategorySelect('sale');
                        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="hover:text-zinc-950"
                    >
                      Sale
                    </a>
                  </li>
                  <li>
                    <a
                      href="#catalog"
                      onClick={(e) => {
                        e.preventDefault();
                        if (onCategorySelect) onCategorySelect('all');
                        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="hover:text-zinc-950"
                    >
                      Shop All
                    </a>
                  </li>
                    </div>
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            {/* EXPLORE Accordion */}
            <div>
              <button
                type="button"
                onClick={() => setOpenExplore(!openExplore)}
                className="w-full flex items-center justify-between py-4 text-xs font-sans font-medium tracking-wider text-zinc-900 uppercase text-left cursor-pointer"
              >
                <span>EXPLORE</span>
                <motion.div
                  animate={{ rotate: openExplore ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-4 h-4 text-zinc-700" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openExplore && (
                  <motion.ul
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden space-y-2.5 text-sm font-sans text-zinc-600"
                  >
                    <div className="pb-4 space-y-2.5">
                      <li>
                    <a
                      href="#about"
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="hover:text-zinc-950"
                    >
                      About
                    </a>
                  </li>
                  <li>
                    <a
                      href="#journal"
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById('journal')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="hover:text-zinc-950"
                    >
                      Journal
                    </a>
                  </li>
                  <li>
                    <a href="#faq" className="hover:text-zinc-950">
                      FAQ
                    </a>
                  </li>
                  <li>
                    <a href="#customer-care" className="hover:text-zinc-950">
                      Customer Care
                    </a>
                  </li>
                    </div>
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            {/* LEGAL Accordion */}
            <div>
              <button
                type="button"
                onClick={() => setOpenLegal(!openLegal)}
                className="w-full flex items-center justify-between py-4 text-xs font-sans font-medium tracking-wider text-zinc-900 uppercase text-left cursor-pointer"
              >
                <span>LEGAL</span>
                <motion.div
                  animate={{ rotate: openLegal ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-4 h-4 text-zinc-700" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openLegal && (
                  <motion.ul
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden space-y-2.5 text-sm font-sans text-zinc-600"
                  >
                    <div className="pb-4 space-y-2.5">
                      <li onClick={onOpenPrivacyPolicy} className="hover:text-zinc-950 cursor-pointer">Privacy Policy</li>
                      <li className="hover:text-zinc-950 cursor-pointer">Refund Policy</li>
                      <li className="hover:text-zinc-950 cursor-pointer">Terms of Service</li>
                    </div>
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* FOLLOW US (Mobile) */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-sans font-semibold tracking-wider text-zinc-800 uppercase">
              FOLLOW US
            </h4>
            <div className="flex items-center gap-4 text-zinc-900">
              <a
                href="https://www.facebook.com/grangettes.switzerland"
                target="_blank"
                rel="noreferrer"
                className="w-7 h-7 flex items-center justify-center hover:opacity-75 transition-opacity"
                title="Facebook"
              >
                <Facebook className="w-5 h-5 stroke-[1.6]" />
              </a>
              <a
                href="https://www.instagram.com/grangettesswitzerland/"
                target="_blank"
                rel="noreferrer"
                className="w-7 h-7 flex items-center justify-center hover:opacity-75 transition-opacity"
                title="Instagram"
              >
                <Instagram className="w-5 h-5 stroke-[1.6]" />
              </a>
              <a
                href="https://www.linkedin.com/company/grangettes-switzerland"
                target="_blank"
                rel="noreferrer"
                className="w-7 h-7 flex items-center justify-center hover:opacity-75 transition-opacity"
                title="LinkedIn"
              >
                <Linkedin className="w-5 h-5 stroke-[1.6]" />
              </a>
              <a
                href="https://www.youtube.com/@grangettesswitzerland"
                target="_blank"
                rel="noreferrer"
                className="w-7 h-7 flex items-center justify-center hover:opacity-75 transition-opacity"
                title="YouTube"
              >
                <Youtube className="w-5 h-5 stroke-[1.6]" />
              </a>
            </div>
          </div>

          {/* Mobile Model Image (Positioned right after FOLLOW US as in Screenshot 1) */}
          <div className="relative w-full aspect-[1.35/1] rounded-none overflow-hidden bg-transparent border border-zinc-200/60 my-6 shadow-2xs">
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
                src={pub('/bottom image.png')}
                onError={(e) => {
                  e.currentTarget.src = IMAGES.beautyInBalance;
                }}
                alt="Grangettes Switzerland Skincare"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover filter brightness-[0.98] contrast-[1.02]"
              />
            </div>
          </div>

          {/* Join Our Newsletter (Mobile) */}
          <div className="space-y-4 pt-2">
            <h4 className="text-2xl font-sans font-normal text-zinc-900 tracking-tight">
              Join our Newsletter
            </h4>

            <form onSubmit={handleSubscribe} className="relative w-full pt-1">
              <div className="flex items-center border-b border-zinc-900 pb-2.5">
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-500 font-sans focus:outline-none pr-8"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="absolute right-0 bottom-2.5 text-zinc-900 hover:text-black cursor-pointer transition-transform hover:translate-x-0.5"
                >
                  {submitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <ArrowRight className="w-5 h-5 stroke-[1.75]" />
                  )}
                </button>
              </div>
            </form>

            <p className="text-[12px] text-zinc-500 font-sans leading-relaxed pt-1">
              By clicking on the “Subscribe” button, I confirm my agreement with the{' '}
              <a href="#privacy" className="underline hover:text-zinc-800">
                Privacy Policy
              </a>{' '}
              and{' '}
              <a href="#terms" className="underline hover:text-zinc-800">
                Terms of Use
              </a>
            </p>
          </div>

        </div>

        {/* DESKTOP LINKS SECTION (hidden on mobile, visible on lg) */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-8 pt-6">
          
          {/* SHOP Column */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-xs font-sans font-semibold tracking-wider text-zinc-800 uppercase">
              SHOP
            </h4>
            <ul className="space-y-2 text-sm font-sans font-normal text-zinc-600">
              <li>
                <a
                  href="#catalog"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onCategorySelect) onCategorySelect('skincare');
                    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-zinc-950 transition-colors"
                >
                  Skincare
                </a>
              </li>
              <li>
                <a
                  href="#catalog"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onCategorySelect) onCategorySelect('bodycare');
                    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-zinc-950 transition-colors"
                >
                  Bodycare
                </a>
              </li>
              <li>
                <a
                  href="#catalog"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onCategorySelect) onCategorySelect('sets');
                    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-zinc-950 transition-colors"
                >
                  Sets
                </a>
              </li>
              <li>
                <a
                  href="#catalog"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onCategorySelect) onCategorySelect('sale');
                    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-zinc-950 transition-colors"
                >
                  Sale
                </a>
              </li>
              <li>
                <a
                  href="#catalog"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onCategorySelect) onCategorySelect('all');
                    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-zinc-950 transition-colors"
                >
                  Shop All
                </a>
              </li>
            </ul>
          </div>

          {/* EXPLORE Column */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-xs font-sans font-semibold tracking-wider text-zinc-800 uppercase">
              EXPLORE
            </h4>
            <ul className="space-y-2 text-sm font-sans font-normal text-zinc-600">
              <li>
                <a
                  href="#convictions"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onConvictionsClick) {
                      onConvictionsClick();
                    } else {
                      document.getElementById('convictions')?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="hover:text-zinc-950 transition-colors font-medium text-zinc-900"
                >
                  Our Convictions
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-zinc-950 transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#journal"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('journal')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-zinc-950 transition-colors"
                >
                  Journal
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-zinc-950 transition-colors"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a href="#customer-care" className="hover:text-zinc-950 transition-colors">
                  Customer Care
                </a>
              </li>
            </ul>
          </div>

          {/* LEGAL Column */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-xs font-sans font-semibold tracking-wider text-zinc-800 uppercase">
              LEGAL
            </h4>
            <ul className="space-y-2 text-sm font-sans font-normal text-zinc-600">
              <li onClick={onOpenPrivacyPolicy} className="hover:text-zinc-950 transition-colors cursor-pointer">Privacy Policy</li>
              <li className="hover:text-zinc-950 transition-colors cursor-pointer">Refund Policy</li>
              <li className="hover:text-zinc-950 transition-colors cursor-pointer">Terms of Service</li>
            </ul>
          </div>

          {/* FOLLOW US Column */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-xs font-sans font-semibold tracking-wider text-zinc-800 uppercase">
              FOLLOW US
            </h4>
            <div className="flex items-center gap-2.5 pt-0.5 text-zinc-800">
              <a
                href="https://www.facebook.com/grangettes.switzerland"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-zinc-800/80 flex items-center justify-center hover:bg-zinc-900 hover:text-white transition-all"
                title="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/grangettesswitzerland/"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-zinc-800/80 flex items-center justify-center hover:bg-zinc-900 hover:text-white transition-all"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/grangettes-switzerland"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-zinc-800/80 flex items-center justify-center hover:bg-zinc-900 hover:text-white transition-all"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://www.youtube.com/@grangettesswitzerland"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-zinc-800/80 flex items-center justify-center hover:bg-zinc-900 hover:text-white transition-all"
                title="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Join Our Newsletter Form Column (Desktop) */}
          <div className="lg:col-span-4 space-y-3.5">
            <h4 className="text-base sm:text-lg font-sans font-medium text-zinc-900">
              Join our Newsletter
            </h4>

            <form onSubmit={handleSubscribe} className="relative w-full pt-1">
              <div className="flex items-center border-b border-zinc-900 pb-2">
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-500 font-sans focus:outline-none pr-8"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="absolute right-0 bottom-2 text-zinc-900 hover:text-black cursor-pointer transition-transform hover:translate-x-0.5"
                >
                  {submitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <ArrowRight className="w-5 h-5 stroke-[1.75]" />
                  )}
                </button>
              </div>
            </form>

            <p className="text-[11px] text-zinc-500 font-sans leading-relaxed pt-1">
              By clicking on the “Subscribe” button, I confirm my agreement with the{' '}
              <button
                type="button"
                onClick={onOpenPrivacyPolicy}
                className="underline hover:text-zinc-800 cursor-pointer"
              >
                Privacy Policy
              </button>{' '}
              and{' '}
              <a href="#terms" className="underline hover:text-zinc-800">
                Terms of Use
              </a>
            </p>
          </div>

        </div>

        {/* Bottom Copyright & Payment Icons Bar */}
        <div className="pt-6 sm:pt-8 border-t border-zinc-300/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-sans text-zinc-600">
          <div>
            © 2026 <a href="#" className="underline hover:text-zinc-900">Grangettes Switzerland</a>. <a href="#" className="underline hover:text-zinc-900">Powered by Addy growth studio</a>
          </div>

          {/* Payment Method Badges */}
          <div className="flex items-center gap-2 pt-1 sm:pt-0">
            <span className="bg-[#1434CB] text-white text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-[3px] italic">
              VISA
            </span>
            <span className="bg-black text-white text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-[3px] uppercase">
              MC
            </span>
            <span className="bg-[#006FCF] text-white text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-[3px]">
              AMEX
            </span>
            <span className="bg-[#003087] text-white text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-[3px] italic">
              PayPal
            </span>
            <span className="bg-[#004A97] text-white text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-[3px]">
              Diners
            </span>
            <span className="bg-[#FF6000] text-white text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-[3px]">
              DISCOVER
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}

