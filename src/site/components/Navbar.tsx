// @ts-nocheck -- original site code, kept exactly as provided (written for looser TS settings)
import React, { useState, useEffect } from 'react';
import { pub } from '../publicAssets';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShoppingBag, ArrowRight, Check, Sparkles, X, ChevronDown, Globe, Instagram, Facebook, Sun, Moon } from 'lucide-react';
import { Product } from '../types';
import { IMAGES } from '../data';
import { useCatalog } from '../CatalogContext';

interface NavbarProps {
  onCartOpen: () => void;
  cartCount: number;
  darkMode: boolean;
  onThemeToggle: () => void;
  onQuickView: (product: Product) => void;
  onSelectCategory: (category: 'skincare' | 'bodycare' | 'sets' | 'sale' | 'all') => void;
  onHomeClick?: () => void;
  onConvictionsClick?: () => void;
  onPrivacyPolicyClick?: () => void;
  isProductPage?: boolean;
  showToast?: (message: string, type?: 'success' | 'info') => void;
}

export default function Navbar({
  onCartOpen,
  cartCount,
  darkMode,
  onThemeToggle,
  onQuickView,
  onSelectCategory,
  onHomeClick,
  onConvictionsClick,
  onPrivacyPolicyClick,
  isProductPage,
  showToast
}: NavbarProps) {
  const PRODUCTS = useCatalog();
  const [activeMegaMenu, setActiveMegaMenu] = useState<'shop' | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAnnouncementVisible, setIsAnnouncementVisible] = useState(true);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [selectedCurrency, setSelectedCurrency] = useState('CHF (Fr.)');
  const [selectedLanguage, setSelectedLanguage] = useState('FR (CH)');

  useEffect(() => {
    let lastY = window.scrollY;
    
    const handleScroll = () => {
      const currentY = window.scrollY;
      
      // Determine if scrolled past threshold for background change
      if (currentY > 15) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
      
      // Header visibility on scroll direction
      // Only hide if we have scrolled past a certain threshold (e.g., 60px)
      if (currentY > 60) {
        if (currentY > lastY) {
          // Scrolling down - hide header smoothly
          setIsHeaderVisible(false);
        } else {
          // Scrolling up - show header smoothly
          setIsHeaderVisible(true);
        }
      } else {
        // Near the top - always show
        setIsHeaderVisible(true);
      }
      
      lastY = currentY;
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isSolid = isScrolled || isHovered || activeMegaMenu !== null || Boolean(isProductPage);

  const filteredSearch = searchQuery.trim()
    ? PRODUCTS.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <div
      className={`fixed top-0 left-0 w-full z-40 transition-transform duration-300 ${
        (isHeaderVisible || isMobileMenuOpen) ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      {/* Announcement Bar */}
      <AnimatePresence>
        {isAnnouncementVisible && (
          <motion.div
            initial={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-black text-white dark:bg-black dark:text-white py-2 px-4 text-center text-[11px] font-sans tracking-wide border-b border-white/5 flex items-center justify-between gap-1.5 shadow-sm min-h-[36px]"
          >
            <div className="flex-grow flex items-center justify-center gap-1.5 pl-6 font-normal text-zinc-100">
              Automatic site-wide discounts at checkout.
            </div>
            <button
              onClick={() => setIsAnnouncementVisible(false)}
              className="p-1 hover:bg-white/10 rounded-full cursor-pointer transition-colors"
              title="Dismiss announcement"
            >
              <X className="w-3.5 h-3.5 text-zinc-400 hover:text-white" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Header */}
      <header
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setActiveMegaMenu(null);
        }}
        className={`w-full transition-all duration-300 ease-in-out border-b ${
          isSolid
            ? 'bg-white/95 dark:bg-white/95 text-zinc-900 dark:text-zinc-900 border-zinc-200/60 dark:border-zinc-200/60 backdrop-blur-md'
            : 'bg-transparent dark:bg-transparent text-white dark:text-white border-transparent dark:border-transparent backdrop-blur-none'
        }`}
      >
        {/* DESKTOP HEADER (LG Screens and Up) */}
        <div className="hidden lg:flex w-full max-w-[1700px] mx-auto px-6 md:px-12 h-16 items-center justify-between relative">
          {/* Left Navigation Links */}
          <nav className="flex items-center gap-10 text-[15px] font-sans font-normal tracking-normal">
            {/* Shop with Mega Menu Trigger */}
            <div
              className="relative py-7 cursor-pointer"
              onMouseEnter={() => setActiveMegaMenu('shop')}
            >
              <span className={`transition-colors duration-300 flex items-center gap-1 ${
                activeMegaMenu === 'shop'
                  ? 'text-zinc-400'
                  : isSolid
                    ? 'text-zinc-900 dark:text-zinc-900 hover:text-zinc-500'
                    : 'text-white hover:text-white/80'
              }`}>
                Shop
              </span>
            </div>

            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`transition-colors duration-300 py-7 ${
                isSolid
                  ? 'text-zinc-900 dark:text-zinc-900 hover:text-zinc-500'
                  : 'text-white hover:text-white/80'
              }`}
            >
              About
            </a>

            <a
              href="#journal"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('journal')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`transition-colors duration-300 py-7 ${
                isSolid
                  ? 'text-zinc-900 dark:text-zinc-900 hover:text-zinc-500'
                  : 'text-white hover:text-white/80'
              }`}
            >
              Journal
            </a>

            {/* Convictions Link replacing Features */}
            <a
              href="#convictions"
              onClick={(e) => {
                e.preventDefault();
                if (onConvictionsClick) {
                  onConvictionsClick();
                } else {
                  const el = document.getElementById('convictions') || document.getElementById('about');
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth' });
                  }
                }
              }}
              className={`transition-colors duration-300 py-7 ${
                isSolid
                  ? 'text-zinc-900 dark:text-zinc-900 hover:text-zinc-500'
                  : 'text-white hover:text-white/80'
              }`}
            >
              Convictions
            </a>
          </nav>

          {/* Center Logo */}
          <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center pointer-events-auto h-full">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                if (onHomeClick) onHomeClick();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:opacity-80 transition-all duration-500 flex items-center justify-center h-full max-h-12"
            >
              <img 
                src={pub("/logo.avif")} 
                alt="Logo" 
                className={`h-full w-auto object-contain max-h-[28px] sm:max-h-[32px] transition-all duration-500 ${!isSolid ? 'invert brightness-0' : ''}`}
              />
            </a>
          </div>

          {/* Right Action Icons & Converters */}
          <div className="flex items-center gap-4 text-[15px] font-sans font-normal">
            {/* Currency Converter */}
            <div className="relative inline-flex items-center">
              <select
                value={selectedCurrency}
                onChange={(e) => {
                  setSelectedCurrency(e.target.value);
                  if (showToast) showToast(`Currency updated to ${e.target.value}`, 'info');
                }}
                className={`appearance-none bg-transparent font-sans text-xs sm:text-sm font-medium tracking-wide py-1 pl-2 pr-5 cursor-pointer focus:outline-none transition-colors ${
                  isSolid
                    ? 'text-zinc-900 hover:text-zinc-600'
                    : 'text-white hover:text-white/80'
                }`}
                title="Currency Converter"
              >
                <option value="CHF (Fr.)" className="bg-white text-zinc-900">CHF (Fr.) - Switzerland</option>
                <option value="USD ($)" className="bg-white text-zinc-900">USD ($) - US Dollar</option>
                <option value="EUR (€)" className="bg-white text-zinc-900">EUR (€) - Euro</option>
                <option value="GBP (£)" className="bg-white text-zinc-900">GBP (£) - British Pound</option>
                <option value="CAD ($)" className="bg-white text-zinc-900">CAD ($) - Canadian Dollar</option>
                <option value="INR (₹)" className="bg-white text-zinc-900">INR (₹) - Indian Rupee</option>
              </select>
              <ChevronDown className={`w-3.5 h-3.5 absolute right-0 pointer-events-none ${isSolid ? 'text-zinc-700' : 'text-white/80'}`} />
            </div>

            {/* Language Converter */}
            <div className="relative inline-flex items-center pr-2 border-r border-zinc-200/50">
              <select
                value={selectedLanguage}
                onChange={(e) => {
                  setSelectedLanguage(e.target.value);
                  if (showToast) showToast(`Language changed to ${e.target.value}`, 'info');
                }}
                className={`appearance-none bg-transparent font-sans text-xs sm:text-sm font-medium tracking-wide py-1 pl-2 pr-5 cursor-pointer focus:outline-none transition-colors ${
                  isSolid
                    ? 'text-zinc-900 hover:text-zinc-600'
                    : 'text-white hover:text-white/80'
                }`}
                title="Language Converter"
              >
                <option value="FR (CH)" className="bg-white text-zinc-900">FR (CH) - Français (Suisse)</option>
                <option value="DE (CH)" className="bg-white text-zinc-900">DE (CH) - Deutsch (Schweiz)</option>
                <option value="IT (CH)" className="bg-white text-zinc-900">IT (IT) - Italiano (Svizzera)</option>
                <option value="RM (CH)" className="bg-white text-zinc-900">RM (CH) - Rumantsch (Svizra)</option>
                <option value="EN (US)" className="bg-white text-zinc-900">EN (US) - English</option>
                <option value="ES (ES)" className="bg-white text-zinc-900">ES (ES) - Español</option>
              </select>
              <ChevronDown className={`w-3.5 h-3.5 absolute right-2 pointer-events-none ${isSolid ? 'text-zinc-700' : 'text-white/80'}`} />
            </div>

            {/* Search Toggle */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className={`p-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                isSolid
                  ? 'hover:bg-zinc-200/50 text-zinc-900 dark:text-zinc-900'
                  : 'hover:bg-white/10 text-white'
              }`}
              title="Search Products"
            >
              <Search className="w-5 h-5 stroke-[1.5]" />
            </button>

            {/* Cart Icon Drawer Trigger */}
            <button
              onClick={onCartOpen}
              className={`p-1.5 rounded-full transition-all duration-300 relative cursor-pointer ${
                isSolid
                  ? 'hover:bg-zinc-200/50 text-zinc-900 dark:text-zinc-900'
                  : 'hover:bg-white/10 text-white'
              }`}
              title="View Bag"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
              {cartCount > 0 && (
                <span className={`absolute -top-0.5 -right-0.5 font-sans text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-medium ${
                  isSolid
                    ? 'bg-zinc-950 text-white dark:bg-zinc-950 dark:text-white'
                    : 'bg-white text-zinc-950 dark:bg-white dark:text-zinc-950'
                }`}>
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* MOBILE HEADER (Under LG Screens - Centered Logo) */}
        <div className="flex lg:hidden items-center justify-between h-[72px] w-full relative">
          {/* Left: Custom 2-Line Hamburger Menu Icon */}
          <div className={`w-[72px] h-full flex items-center justify-center border-r transition-colors duration-500 z-10 ${isSolid ? 'border-zinc-200' : 'border-white/10'}`}>
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="flex flex-col gap-2 justify-center items-center w-full h-full cursor-pointer hover:opacity-75 transition-opacity"
              title="Open Menu"
            >
              <div className={`w-6 h-[1.5px] transition-colors duration-500 ${isSolid ? 'bg-zinc-900' : 'bg-white'}`} />
              <div className={`w-6 h-[1.5px] transition-colors duration-500 ${isSolid ? 'bg-zinc-900' : 'bg-white'}`} />
            </button>
          </div>

          {/* Center Logo */}
          <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center pointer-events-auto h-full py-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                if (onHomeClick) onHomeClick();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:opacity-80 transition-all duration-500 flex items-center justify-center h-full max-h-12"
            >
              <img 
                src={pub("/logo.avif")} 
                alt="Logo" 
                className={`h-full w-auto object-contain max-h-[24px] sm:max-h-[28px] transition-all duration-500 ${!isSolid ? 'invert brightness-0' : ''}`}
              />
            </a>
          </div>

          {/* Right: Shopping Bag Trigger */}
          <div className={`w-[72px] h-full flex items-center justify-center border-l transition-colors duration-500 z-10 ${isSolid ? 'border-zinc-200' : 'border-white/10'}`}>
            <button
              onClick={onCartOpen}
              className={`p-2 rounded-full relative cursor-pointer ${
                isSolid ? 'text-zinc-900' : 'text-white'
              }`}
              title="View Bag"
            >
              <ShoppingBag className="w-[22px] h-[22px] stroke-[1.8]" />
              {cartCount > 0 && (
                <span className={`absolute -top-0.5 -right-0.5 font-mono text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold ${
                  isSolid
                    ? 'bg-zinc-950 text-white'
                    : 'bg-white text-zinc-950'
                }`}>
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mega Menu Dropdowns */}
        <AnimatePresence>
          {activeMegaMenu && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 right-0 top-full bg-[#FAF9F6] dark:bg-[#FAF9F6] border-b border-zinc-200/80 shadow-md overflow-hidden z-30 text-zinc-900 dark:text-zinc-900"
              onMouseEnter={() => setActiveMegaMenu(activeMegaMenu)}
            >
              <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 py-8 sm:py-10">
                {activeMegaMenu === 'shop' ? (
                  <div className="grid grid-cols-12 gap-6 lg:gap-8 items-start">
                    {/* Left List 1 (Cols 1-2) */}
                    <div className="col-span-2 space-y-3.5 font-sans text-[15px] sm:text-[16px] text-zinc-800">
                      <div>
                        <button
                          onClick={() => {
                            onSelectCategory('skincare');
                            document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                            setActiveMegaMenu(null);
                          }}
                          className="hover:text-zinc-500 transition-colors cursor-pointer text-left font-normal"
                        >
                          Skincare
                        </button>
                      </div>
                      <div>
                        <button
                          onClick={() => {
                            onSelectCategory('bodycare');
                            document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                            setActiveMegaMenu(null);
                          }}
                          className="hover:text-zinc-500 transition-colors cursor-pointer text-left font-normal"
                        >
                          Bodycare
                        </button>
                      </div>
                      <div>
                        <button
                          onClick={() => {
                            onSelectCategory('sale');
                            document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                            setActiveMegaMenu(null);
                          }}
                          className="hover:text-zinc-500 transition-colors cursor-pointer text-left font-normal"
                        >
                          Sale
                        </button>
                      </div>
                      <div>
                        <button
                          onClick={() => {
                            onSelectCategory('sets');
                            document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                            setActiveMegaMenu(null);
                          }}
                          className="hover:text-zinc-500 transition-colors cursor-pointer text-left font-normal"
                        >
                          Sets
                        </button>
                      </div>
                      <div className="pt-2">
                        <button
                          onClick={() => {
                            onSelectCategory('all');
                            document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                            setActiveMegaMenu(null);
                          }}
                          className="hover:text-zinc-500 transition-colors cursor-pointer flex items-center gap-2 text-zinc-800 text-[15px] font-normal"
                        >
                          <ArrowRight className="w-4 h-4 text-zinc-800 stroke-[1.5]" /> Shop All
                        </button>
                      </div>
                    </div>

                    {/* Left List 2 (Cols 3-4) */}
                    <div className="col-span-2 space-y-3.5 font-sans text-[15px] sm:text-[16px] text-zinc-800">
                      <div>
                        <button
                          onClick={() => {
                            onSelectCategory('all');
                            document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                            setActiveMegaMenu(null);
                          }}
                          className="hover:text-zinc-500 transition-colors cursor-pointer text-left font-normal"
                        >
                          Latest Collection
                        </button>
                      </div>
                      <div>
                        <button
                          onClick={() => {
                            onSelectCategory('all');
                            document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                            setActiveMegaMenu(null);
                          }}
                          className="hover:text-zinc-500 transition-colors cursor-pointer text-left font-normal"
                        >
                          Bestsellers
                        </button>
                      </div>
                      <div className="pt-[44px]">
                        <button
                          onClick={() => {
                            onSelectCategory('all');
                            document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                            setActiveMegaMenu(null);
                          }}
                          className="hover:text-zinc-500 transition-colors cursor-pointer flex items-center gap-2 text-zinc-800 text-[15px] font-normal"
                        >
                          <ArrowRight className="w-4 h-4 text-zinc-800 stroke-[1.5]" /> Shop All
                        </button>
                      </div>
                    </div>

                    {/* Spacer (Col 5) */}
                    <div className="col-span-1 hidden lg:block" />

                    {/* Right Featured Card 1: Skincare (Cols 6-8.5 -> col-span-3 or col-span-3.5) */}
                    <div
                      className="col-span-3 lg:col-span-3 group cursor-pointer"
                      onClick={() => {
                        onSelectCategory('skincare');
                        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                        setActiveMegaMenu(null);
                      }}
                    >
                      <div className="w-full aspect-[1.8/1] overflow-hidden bg-zinc-200/60">
                        <img
                          src="https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=800"
                          alt="Skincare"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                        />
                      </div>
                      <div className="border-b border-zinc-300/80 pt-2.5 pb-2">
                        <span className="text-[15px] font-sans font-normal text-zinc-800 group-hover:text-zinc-500 transition-colors">
                          Skincare
                        </span>
                      </div>
                    </div>

                    {/* Right Featured Card 2: Sale (Cols 9-12 -> col-span-4) */}
                    <div
                      className="col-span-4 lg:col-span-4 group cursor-pointer"
                      onClick={() => {
                        onSelectCategory('sale');
                        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                        setActiveMegaMenu(null);
                      }}
                    >
                      <div className="w-full aspect-[1.8/1] overflow-hidden bg-zinc-200/60">
                        <img
                          src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800"
                          alt="Sale"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                        />
                      </div>
                      <div className="border-b border-zinc-300/80 pt-2.5 pb-2">
                        <span className="text-[15px] font-sans font-normal text-zinc-800 group-hover:text-zinc-500 transition-colors">
                          Sale
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Features Column Layout */
                  <div className="grid grid-cols-4 gap-8">
                    <div className="space-y-4">
                      <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-widest font-semibold">Sections</h4>
                      <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-600">
                        <li>Slideshow</li>
                        <li className="font-semibold text-zinc-900 dark:text-zinc-900">Featured Collection</li>
                        <li>Content with images</li>
                        <li>Popular products</li>
                        <li>Collection list</li>
                      </ul>
                    </div>
                    <div className="space-y-4">
                      <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-widest font-semibold">Product page</h4>
                      <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-600">
                        <li>Featured products</li>
                        <li>Showcase cards</li>
                        <li>Interactive reviews</li>
                        <li>Size customization</li>
                      </ul>
                    </div>
                    <div className="space-y-4">
                      <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-widest font-semibold">Blog elements</h4>
                      <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-600">
                        <li>Social media grids</li>
                        <li>Newsletter banner</li>
                        <li>Editorial reviews</li>
                        <li>Brand narrative</li>
                      </ul>
                    </div>
                    <div className="space-y-4">
                      <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-widest font-semibold">Extras</h4>
                      <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-600">
                        <li>Dermal DNA Showcase</li>
                        <li>Smooth Parallax Scroll</li>
                        <li>Interactive text reveal</li>
                        <li>Silky Cart Drawer</li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Full Screen Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white/98 dark:bg-white/98 z-50 p-6 md:p-12 overflow-y-auto"
          >
            <div className="max-w-4xl mx-auto space-y-8">
              {/* Search Bar header */}
              <div className="flex justify-between items-center border-b border-zinc-200 dark:border-zinc-800 pb-4">
                <div className="flex items-center gap-3 flex-1">
                  <Search className="w-5 h-5 text-zinc-400" />
                  <input
                    type="text"
                    placeholder="Search our luxury skincare formulas..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-transparent border-none text-xl font-sans tracking-tight focus:outline-none flex-1 text-zinc-900 dark:text-zinc-900"
                    autoFocus
                  />
                </div>
                <button
                  onClick={() => {
                    setIsSearchOpen(false);
                    setSearchQuery('');
                  }}
                  className="p-1.5 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 rounded-full cursor-pointer"
                >
                  <X className="w-5 h-5 text-zinc-500" />
                </button>
              </div>

              {/* Results */}
              <div className="space-y-6">
                {searchQuery.trim() === '' ? (
                  <div className="space-y-4 pt-4">
                    <p className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Suggested searches</p>
                    <div className="flex flex-wrap gap-2 text-xs">
                      {['Retinol', 'Lifting Gel', 'Vitamin C', 'Emulsion', 'Moisturizer', 'Sets'].map((term) => (
                        <button
                          key={term}
                          onClick={() => setSearchQuery(term)}
                          className="px-3 py-1.5 bg-white dark:bg-zinc-50 hover:bg-zinc-100 dark:hover:bg-zinc-100 border border-zinc-200 dark:border-zinc-200 rounded font-mono cursor-pointer text-zinc-800"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : filteredSearch.length === 0 ? (
                  <p className="text-sm font-sans text-zinc-500 pt-6">No results found for &ldquo;{searchQuery}&rdquo;. Try another formula.</p>
                ) : (
                  <div className="space-y-4 pt-4">
                    <p className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Formulas found ({filteredSearch.length})</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {filteredSearch.map((p) => (
                        <div
                          key={p.id}
                          onClick={() => {
                            onQuickView(p);
                            setIsSearchOpen(false);
                            setSearchQuery('');
                          }}
                          className="flex gap-4 p-3 bg-white dark:bg-white hover:bg-zinc-100 dark:hover:bg-zinc-100 rounded-lg border border-zinc-200/40 dark:border-zinc-200/40 cursor-pointer transition-colors"
                        >
                          <img
                            src={p.image}
                            alt={p.name}
                            referrerPolicy="no-referrer"
                            className="w-14 h-16 object-cover rounded bg-zinc-100 border border-zinc-200 dark:border-zinc-800"
                          />
                          <div className="flex-1 flex flex-col justify-center">
                            <span className="text-[9px] font-mono tracking-widest text-zinc-400 uppercase">{p.brandName}</span>
                            <h5 className="font-sans font-medium text-sm">{p.name}</h5>
                            <span className="text-xs font-mono text-zinc-900 dark:text-zinc-900 mt-1">${p.price.toFixed(2)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contact Hotline / Help Center Modal */}
      <AnimatePresence>
        {showSupportModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSupportModal(false)}
              className="absolute inset-0 bg-black"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-white text-zinc-900 dark:text-zinc-900 rounded-xl overflow-hidden shadow-2xl p-6 md:p-8 w-full max-w-md relative border border-zinc-200 dark:border-zinc-200"
            >
              <button
                onClick={() => setShowSupportModal(false)}
                className="absolute top-4 right-4 p-1.5 hover:bg-zinc-200/60 dark:hover:bg-zinc-800/60 rounded-full cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-4">
                <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-100 text-zinc-800 dark:text-zinc-800 rounded-full flex items-center justify-center">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-sans font-medium tracking-tight text-lg">Grangettes Switzerland Concierge</h3>
                  <p className="text-xs text-zinc-500 mt-1">Our skincare experts are available daily to assist with tailored skin analysis and order services.</p>
                </div>

                <div className="space-y-2 pt-2 border-t border-zinc-200 dark:border-zinc-200">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-mono text-zinc-400">Concierge Hotline</span>
                    <span className="font-sans font-medium text-zinc-800 dark:text-zinc-800">1-800-555-0199</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-mono text-zinc-400">Email Support</span>
                    <span className="font-sans font-medium text-zinc-800 dark:text-zinc-800">concierge@grangettesswitzerland.com</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-mono text-zinc-400">Support Hours</span>
                    <span className="font-sans font-medium text-zinc-800 dark:text-zinc-800">9:00 AM — 6:00 PM EST</span>
                  </div>
                </div>

                <button
                  onClick={() => setShowSupportModal(false)}
                  className="w-full mt-4 bg-zinc-900 dark:bg-zinc-900 text-white dark:text-white py-2.5 rounded font-sans font-medium text-xs tracking-wider uppercase hover:opacity-90 transition-opacity"
                >
                  Close Inquiry
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MOBILE MENU SLIDING DRAWER (Matches Screenshot 2) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-50"
            />

            {/* Slider container */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-0 bg-[#F8F7F4] dark:bg-[#F8F7F4] text-zinc-900 dark:text-zinc-900 z-50 flex flex-col h-screen w-full max-w-[420px] shadow-2xl border-r border-zinc-200/60 overflow-hidden"
            >
              {/* Drawer Top Bar */}
              <div className="flex items-center justify-between h-[72px] px-6 border-b border-zinc-200 bg-[#F8F7F4]">
                <img src={pub("/logo.avif")} alt="Logo" className="h-6 w-auto object-contain max-h-[24px]" />
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1.5 hover:bg-zinc-200/50 rounded-full transition-colors cursor-pointer text-zinc-800"
                  title="Close Menu"
                >
                  <X className="w-6 h-6 stroke-[1.8]" />
                </button>
              </div>

              {/* Scrollable Navigation List */}
              <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col justify-between">
                <div className="space-y-1">
                  {/* Shop */}
                  <div className="border-b border-zinc-200/80">
                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        onSelectCategory('all');
                        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="w-full flex items-center justify-between py-5 text-left font-sans text-lg tracking-wide text-zinc-900 hover:text-zinc-500 font-normal cursor-pointer"
                    >
                      <span>Shop</span>
                      <ArrowRight className="w-4.5 h-4.5 text-zinc-400 stroke-[1.5]" />
                    </button>
                  </div>

                  {/* About */}
                  <div className="border-b border-zinc-200/80">
                    <a
                      href="#about"
                      onClick={(e) => {
                        setIsMobileMenuOpen(false);
                        e.preventDefault();
                        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="w-full block py-5 text-left font-sans text-lg tracking-wide text-zinc-900 hover:text-zinc-500 font-normal"
                    >
                      About
                    </a>
                  </div>

                  {/* Journal */}
                  <div className="border-b border-zinc-200/80">
                    <a
                      href="#journal"
                      onClick={(e) => {
                        setIsMobileMenuOpen(false);
                        e.preventDefault();
                        document.getElementById('journal')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="w-full block py-5 text-left font-sans text-lg tracking-wide text-zinc-900 hover:text-zinc-500 font-normal"
                    >
                      Journal
                    </a>
                  </div>

                  {/* Convictions */}
                  <div className="border-b border-zinc-200/80">
                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        if (onConvictionsClick) {
                          onConvictionsClick();
                        } else {
                          const el = document.getElementById('convictions') || document.getElementById('about');
                          if (el) {
                            el.scrollIntoView({ behavior: 'smooth' });
                          }
                        }
                      }}
                      className="w-full flex items-center justify-between py-5 text-left font-sans text-lg tracking-wide text-zinc-900 hover:text-zinc-500 font-normal cursor-pointer"
                    >
                      <span>Convictions</span>
                      <ArrowRight className="w-4.5 h-4.5 text-zinc-400 stroke-[1.5]" />
                    </button>
                  </div>

                  {/* Privacy Policy */}
                  <div className="border-b border-zinc-200/80">
                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        if (onPrivacyPolicyClick) {
                          onPrivacyPolicyClick();
                        }
                      }}
                      className="w-full flex items-center justify-between py-5 text-left font-sans text-lg tracking-wide text-zinc-900 hover:text-zinc-500 font-normal cursor-pointer"
                    >
                      <span>Privacy Policy</span>
                      <ArrowRight className="w-4.5 h-4.5 text-zinc-400 stroke-[1.5]" />
                    </button>
                  </div>
                </div>

                {/* Account / Action Section */}
                <div className="space-y-6 pt-10 pb-8">
                  {/* Sign In Link with arrow */}
                  <div>
                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        if (showToast) {
                          showToast("The customer login portal is simulated for preview.", "info");
                        }
                      }}
                      className="flex items-center gap-3 font-sans text-base text-zinc-800 hover:text-zinc-500 font-normal cursor-pointer"
                    >
                      <ArrowRight className="w-5 h-5 text-zinc-800 stroke-[1.8]" />
                      <span>Sign In</span>
                    </button>
                  </div>

                  {/* Contact Button */}
                  <div>
                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        setShowSupportModal(true);
                      }}
                      className="border border-zinc-900/60 text-zinc-900 text-sm font-semibold tracking-wide uppercase px-8 py-3 bg-transparent hover:bg-zinc-900 hover:text-white transition-all duration-300 rounded-none cursor-pointer text-center min-w-[130px]"
                    >
                      Contact
                    </button>
                  </div>

                  {/* Social icons row */}
                  <div className="flex items-center gap-6 text-zinc-800 pt-2">
                    <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-zinc-500 transition-colors" title="Instagram">
                      <Instagram className="w-5.5 h-5.5 stroke-[1.8]" />
                    </a>
                    <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-zinc-500 transition-colors" title="Facebook">
                      <Facebook className="w-5.5 h-5.5 stroke-[1.8]" />
                    </a>
                    <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-zinc-500 transition-colors" title="X (Twitter)">
                      <span className="font-sans font-bold text-lg leading-none select-none hover:opacity-80">𝕏</span>
                    </a>
                    <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="hover:text-zinc-500 transition-colors" title="Pinterest">
                      <svg className="w-5.5 h-5.5 fill-current" viewBox="0 0 24 24">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.08 3.16 9.4 7.63 11.13-.1-.95-.19-2.4.04-3.43.2-.89 1.33-5.63 1.33-5.63s-.34-.68-.34-1.68c0-1.58.91-2.76 2.06-2.76.97 0 1.44.73 1.44 1.61 0 .98-.62 2.44-.95 3.8-.27 1.13.56 2.05 1.68 2.05 2.01 0 3.56-2.12 3.56-5.18 0-2.71-1.95-4.6-4.72-4.6-3.22 0-5.11 2.41-5.11 4.91 0 .97.37 2.02.84 2.59.09.11.1.21.07.33l-.31 1.28c-.05.2-.16.25-.38.15-1.44-.67-2.34-2.78-2.34-4.47 0-3.64 2.65-7 7.64-7 4.01 0 7.13 2.86 7.13 6.68 0 3.98-2.51 7.18-6 7.18-1.17 0-2.27-.61-2.65-1.33 0 0-.58 2.21-.72 2.76-.26 1-.97 2.25-1.45 3.02C10.57 23.82 11.27 24 12 24c6.63 0 12-5.37 12-12S18.63 0 12 0z" />
                      </svg>
                    </a>
                  </div>
                </div>

                {/* Footer Icon Bar */}
                <div className="border-t border-zinc-200 pt-4 pb-2 flex items-center justify-between text-zinc-800">
                  {/* Globe */}
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setShowSupportModal(true);
                    }}
                    className="p-2 hover:bg-zinc-200/50 rounded-full transition-colors cursor-pointer"
                    title="Concierge Support"
                  >
                    <Globe className="w-[22px] h-[22px] stroke-[1.8]" />
                  </button>

                  {/* Theme Toggle */}
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onThemeToggle();
                    }}
                    className="p-2 hover:bg-zinc-200/50 rounded-full transition-colors cursor-pointer"
                    title="Toggle Theme"
                  >
                    {darkMode ? (
                      <Sun className="w-[22px] h-[22px] text-amber-500 stroke-[1.8]" />
                    ) : (
                      <Moon className="w-[22px] h-[22px] stroke-[1.8]" />
                    )}
                  </button>

                  {/* Search */}
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setIsSearchOpen(true);
                    }}
                    className="p-2 hover:bg-zinc-200/50 rounded-full transition-colors cursor-pointer"
                    title="Search Products"
                  >
                    <Search className="w-[22px] h-[22px] stroke-[1.8]" />
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
