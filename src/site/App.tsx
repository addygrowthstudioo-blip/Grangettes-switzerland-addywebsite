// @ts-nocheck -- original site code, kept exactly as provided (written for looser TS settings)
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Lenis from 'lenis';
import {
  Sparkles,
  ArrowRight,
  Filter,
  ChevronDown,
  Trash2,
  Check,
  Instagram,
  Facebook,
  Twitter,
  Mail,
  Loader2,
  Plus,
  X
} from 'lucide-react';

import { Product, CartItem } from './types';
import { INTENTION_CARDS, IMAGES } from './data';
import { useCatalog } from './CatalogContext';
import { playAddChime } from './sounds';

// Subcomponents
import Navbar from './components/Navbar';
import HeroParallax from './components/HeroParallax';
import MostLovedSection from './components/MostLovedSection';
import InteractiveHoverText from './components/InteractiveHoverText';
import DnaSection from './components/DnaSection';
import SeasonSaleSection from './components/SeasonSaleSection';
import EditorsEditSection from './components/EditorsEditSection';
import BrandStorySection from './components/BrandStorySection';
import TransformSection from './components/TransformSection';
import CompareSection from './components/CompareSection';
import Testimonials from './components/Testimonials';
import BlogSection from './components/BlogSection';
import InstagramSection from './components/InstagramSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import CircularText from './components/CircularText';
import ProductCard from './components/ProductCard';
import QuickViewModal from './components/QuickViewModal';
import ProductDetailPage from './components/ProductDetailPage';
import ConvictionsPage from './components/ConvictionsPage';
import CartDrawer from './components/CartDrawer';
import BackToTopWidget from './components/BackToTopWidget';
import PrivacyPolicyModal from './components/PrivacyPolicyModal';
import PrivacyPolicyPage from './components/PrivacyPolicyPage';

export default function App() {
  const PRODUCTS = useCatalog();

  // Theme state
  const [darkMode, setDarkMode] = useState<boolean>(false);

  // Active full product page state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Active full convictions page state
  const [isConvictionsPage, setIsConvictionsPage] = useState<boolean>(false);

  // Active full privacy policy page state
  const [isPrivacyPolicyPage, setIsPrivacyPolicyPage] = useState<boolean>(false);

  // Privacy Policy modal state
  const [isPrivacyPolicyOpen, setIsPrivacyPolicyOpen] = useState<boolean>(false);

  // Cart state
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Quick view product modal state
  const [activeQuickViewProduct, setActiveQuickViewProduct] = useState<Product | null>(null);

  // Product Catalog filtering states
  const [selectedCategory, setSelectedCategory] = useState<'skincare' | 'bodycare' | 'sets' | 'sale' | 'all'>('all');
  const [priceFilter, setPriceFilter] = useState<string>('all');
  const [sizeFilter, setSizeFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('relevant');
  const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);

  // Brand Story products slider panel state
  const [showStoryProducts, setShowStoryProducts] = useState(false);

  // Custom Toast state
  const [toasts, setToasts] = useState<{ id: string; message: string; type: 'success' | 'info' }[]>([]);

  // Newsletter email state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false);

  // Sync dark theme with HTML element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Initialize Lenis smooth scroll safely
  useEffect(() => {
    let animId: number;
    let lenis: Lenis | null = null;

    try {
      lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // exponential ease-out
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
        infinite: false,
      } as any);

      (window as any).lenis = lenis;

      const raf = (time: number) => {
        if (lenis) lenis.raf(time);
        animId = requestAnimationFrame(raf);
      };
      animId = requestAnimationFrame(raf);
    } catch (e) {
      console.warn('Lenis smooth scroll initialization skipped:', e);
    }

    // Smooth anchor link jumps
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]');
      if (anchor) {
        const href = anchor.getAttribute('href');
        if (href && href.startsWith('#') && href.length > 1) {
          const targetEl = document.querySelector(href);
          if (targetEl) {
            e.preventDefault();
            if (lenis) {
              lenis.scrollTo(targetEl as HTMLElement, { offset: -80, duration: 1.2 });
            } else {
              targetEl.scrollIntoView({ behavior: 'smooth' });
            }
          }
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      document.removeEventListener('click', handleAnchorClick);
      if (lenis) {
        try {
          lenis.destroy();
        } catch (_) {}
        delete (window as any).lenis;
      }
    };
  }, []);

  // Scroll reveal IntersectionObserver for product cards & sections
  useEffect(() => {
    const selectors = '.scroll-reveal, [data-scroll-reveal], .product-card-reveal';
    const elements = document.querySelectorAll(selectors);

    if (typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
            }
          });
        },
        {
          threshold: 0.05,
          rootMargin: '100px 0px 100px 0px',
        }
      );

      elements.forEach((el) => observer.observe(el));

      // Robust safety timer to guarantee all elements become visible
      const timer = setTimeout(() => {
        elements.forEach((el) => el.classList.add('is-revealed'));
      }, 300);

      return () => {
        clearTimeout(timer);
        observer.disconnect();
      };
    } else {
      elements.forEach((el) => el.classList.add('is-revealed'));
    }
  }, [selectedProduct, selectedCategory]);

  // Scroll to top when changing selected product view
  useEffect(() => {
    if ((window as any).lenis) {
      (window as any).lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [selectedProduct]);

  // Toast trigger utility
  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  // Cart Operations
  const handleAddToCart = (product: Product, size: string, quantity: number) => {
    playAddChime();
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === size
      );
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      }
      return [...prev, { product, selectedSize: size, quantity }];
    });
    setIsCartOpen(true);
  };

  const handleInstantAdd = (product: Product, size: string) => {
    handleAddToCart(product, size, 1);
  };

  const handleUpdateCartQuantity = (productId: string, size: string, quantity: number) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === productId && item.selectedSize === size
      );
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity = Math.max(1, quantity);
        return updated;
      }
      const product = PRODUCTS.find((p) => p.id === productId);
      if (product) {
        return [...prev, { product, selectedSize: size, quantity: Math.max(1, quantity) }];
      }
      return prev;
    });
  };

  const handleRemoveFromCart = (productId: string, size: string) => {
    const item = cart.find((i) => i.product.id === productId && i.selectedSize === size);
    setCart((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.selectedSize === size))
    );
    if (item) {
      showToast(`Removed ${item.product.name} from your bag.`, 'info');
    }
  };

  const handleCheckout = () => {
    setCart([]);
    setIsCartOpen(false);
    showToast('Order received! Thank you for purchasing from Grangettes Switzerland.');
  };

  // Newsletter action
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubmitting(true);
    setTimeout(() => {
      showToast('Successfully subscribed! Receive custom advice and preview releases.');
      setNewsletterEmail('');
      setNewsletterSubmitting(false);
    }, 1000);
  };

  // Catalog Filtration Logic
  const filteredProducts = PRODUCTS.filter((product) => {
    // 1. Category Filter
    if (selectedCategory !== 'all') {
      if (selectedCategory === 'sale') {
        if (!product.originalPrice) return false;
      } else if (product.category !== selectedCategory) {
        return false;
      }
    }

    // 2. Price Filter
    if (priceFilter !== 'all') {
      if (priceFilter === 'under-40' && product.price >= 40) return false;
      if (priceFilter === '40-50' && (product.price < 40 || product.price > 50)) return false;
      if (priceFilter === 'over-50' && product.price <= 50) return false;
    }

    // 3. Size Filter
    if (sizeFilter !== 'all') {
      const sizeLower = sizeFilter.toLowerCase();
      const match = product.sizes.some((s) => s.toLowerCase().includes(sizeLower));
      if (!match) return false;
    }

    return true;
  }).sort((a, b) => {
    if (sortBy === 'price-low-high') return a.price - b.price;
    if (sortBy === 'price-high-low') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // Default relevant
  });

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setIsConvictionsPage(false);
    setIsPrivacyPolicyPage(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-white text-zinc-900 dark:text-zinc-900 font-sans transition-colors duration-300">
      {/* Brand Header / Navbar */}
      <Navbar
        onCartOpen={() => setIsCartOpen(true)}
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        darkMode={darkMode}
        onThemeToggle={() => setDarkMode(!darkMode)}
        onQuickView={handleSelectProduct}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setSelectedProduct(null);
          setIsConvictionsPage(false);
          setIsPrivacyPolicyPage(false);
        }}
        onHomeClick={() => {
          setSelectedProduct(null);
          setIsConvictionsPage(false);
          setIsPrivacyPolicyPage(false);
        }}
        onConvictionsClick={() => {
          setSelectedProduct(null);
          setIsPrivacyPolicyPage(false);
          setIsConvictionsPage(true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onPrivacyPolicyClick={() => {
          setSelectedProduct(null);
          setIsConvictionsPage(false);
          setIsPrivacyPolicyPage(true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        isProductPage={Boolean(selectedProduct) || isConvictionsPage || isPrivacyPolicyPage}
        showToast={showToast}
      />

      {/* Conditionally render Full Product Detail Page, Convictions Page, Privacy Policy Page, or Home Sections */}
      {selectedProduct ? (
        <ProductDetailPage
          product={selectedProduct}
          onBackToHome={() => setSelectedProduct(null)}
          onSelectProduct={handleSelectProduct}
          onAddToCart={handleAddToCart}
          showToast={showToast}
        />
      ) : isConvictionsPage ? (
        <ConvictionsPage
          onBackToHome={() => setIsConvictionsPage(false)}
          onShopClick={() => {
            setIsConvictionsPage(false);
            setSelectedCategory('all');
          }}
          onSelectProduct={handleSelectProduct}
        />
      ) : isPrivacyPolicyPage ? (
        <PrivacyPolicyPage
          onBackToHome={() => {
            setIsPrivacyPolicyPage(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      ) : (
        <>
          {/* Hero Parallax Slider */}
          <HeroParallax
            onShopClick={(productId) => {
              const product = PRODUCTS.find((p) => p.id === productId);
              if (product) handleSelectProduct(product);
            }}
          />

          {/* 1st Most Loved Products Section (Below Hero Image, Above Categories) */}
          <MostLovedSection id="most-loved-top" onQuickView={handleSelectProduct} />

          {/* Interactive Category Reveal Word Wall */}
          <InteractiveHoverText onSelectCategory={(cat) => setSelectedCategory(cat)} />

          {/* Dermal Biology & Scientific Formulation Segment ("Dermatologist-tested...") */}
          <DnaSection
            onShopClick={() => {
              setSelectedCategory('all');
              document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
            }}
          />

          {/* Season Sale / Up to 70% off & Never Seen Better Section */}
          <SeasonSaleSection onQuickView={handleSelectProduct} />

          {/* Love Her Look / The Editor's Edit Section */}
          <EditorsEditSection
            onAddToCart={handleAddToCart}
            onQuickView={handleSelectProduct}
            showToast={showToast}
          />

          {/* 2nd Most Loved Products Section (Below Dermatologist-tested, Above Brand Story) */}
          <MostLovedSection id="most-loved" onQuickView={handleSelectProduct} />

          {/* Brand Story segment ("We didn't know where it would go...") matching video curtain reveal */}
          <BrandStorySection onShowProducts={() => setShowStoryProducts(true)} />

          {/* About Skincare Transformation Section matching Video curtain reveal */}
          <TransformSection />

          {/* Interactive Before/After Compare Section */}
          <CompareSection />

          {/* Customer Testimonial Reviews Slider */}
          <Testimonials
            onQuickView={(id) => {
              const product = PRODUCTS.find((p) => p.id === id || p.name.toLowerCase().replace(/\s+/g, '-') === id) || PRODUCTS[0];
              if (product) handleSelectProduct(product);
            }}
          />

          {/* skin editorial Journal Segment */}
          <BlogSection
            onArticleClick={(title) => {
              showToast(`Article Inquiry: "${title}" coming soon!`);
            }}
          />

          {/* Find More in Instagram Section */}
          <InstagramSection />

          {/* FAQ Section */}
          <FaqSection showToast={showToast} />
        </>
      )}

      {/* Brand Footer */}
      <Footer
        onCategorySelect={(cat) => {
          setSelectedCategory(cat);
          setSelectedProduct(null);
          setIsConvictionsPage(false);
          setIsPrivacyPolicyPage(false);
        }}
        onConvictionsClick={() => {
          setSelectedProduct(null);
          setIsPrivacyPolicyPage(false);
          setIsConvictionsPage(true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenPrivacyPolicy={() => {
          setSelectedProduct(null);
          setIsConvictionsPage(false);
          setIsPrivacyPolicyPage(true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        showToast={showToast}
      />

      {/* Privacy Policy Modal */}
      <PrivacyPolicyModal
        isOpen={isPrivacyPolicyOpen}
        onClose={() => setIsPrivacyPolicyOpen(false)}
      />

      {/* Cart Slider Drawer Component */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onAddToCart={handleAddToCart}
        onSelectProduct={(product) => {
          handleSelectProduct(product);
          setIsCartOpen(false);
        }}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveFromCart={handleRemoveFromCart}
        onCheckout={handleCheckout}
      />

      {/* Quick View Product Detail Modal Component */}
      <QuickViewModal
        product={activeQuickViewProduct}
        onClose={() => setActiveQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Interactive Story Products Drawer Panel */}
      <AnimatePresence>
        {showStoryProducts && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowStoryProducts(false)}
              className="fixed inset-0 z-50 bg-black"
            />
            <motion.div
              data-lenis-prevent
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed top-0 right-0 z-50 h-full w-full max-w-md bg-white dark:bg-white text-zinc-900 dark:text-zinc-900 shadow-2xl p-6 overflow-y-auto border-l border-zinc-200 dark:border-zinc-200 space-y-6 flex flex-col"
            >
              <div className="flex justify-between items-center pb-4 border-b border-zinc-200 dark:border-zinc-200">
                <h3 className="font-sans font-medium tracking-tight text-lg">Grangettes Switzerland</h3>
                <button
                  onClick={() => setShowStoryProducts(false)}
                  className="p-1 hover:bg-zinc-200 dark:hover:bg-zinc-100 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 space-y-4">
                <p className="text-xs text-zinc-400">Select any lab creation to review chemical profiles, volumes, and skin compliance:</p>
                {PRODUCTS.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => {
                      setActiveQuickViewProduct(p);
                      setShowStoryProducts(false);
                    }}
                    className="flex gap-4 p-3 bg-white dark:bg-white rounded-lg border border-zinc-200/40 dark:border-zinc-200/40 hover:border-zinc-400 transition-all cursor-pointer group"
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      referrerPolicy="no-referrer"
                      className="w-14 h-16 object-cover rounded bg-zinc-100 border border-zinc-200 dark:border-zinc-200"
                    />
                    <div className="flex-1 flex flex-col justify-center">
                      <span className="text-[9px] font-mono tracking-widest text-zinc-400 uppercase">{p.brandName}</span>
                      <h5 className="font-sans font-semibold text-sm group-hover:text-zinc-600 dark:group-hover:text-zinc-600 transition-colors">{p.name}</h5>
                      <span className="text-xs font-mono text-zinc-500 dark:text-zinc-500 mt-1">${p.price.toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Floating Toast Notification Containers */}
      <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: -30, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -30, scale: 0.9 }}
              className={`p-4 rounded-lg shadow-xl text-xs font-mono tracking-wide uppercase border pointer-events-auto flex items-center gap-2 max-w-sm ${
                toast.type === 'success'
                  ? 'bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950 border-zinc-800/20 dark:border-zinc-200/20'
                  : 'bg-zinc-50 text-zinc-900 border-zinc-200 dark:bg-zinc-900 dark:text-white dark:border-zinc-800'
              }`}
            >
              <Check className="w-4.5 h-4.5 text-emerald-600 stroke-[2.5]" />
              {toast.message}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Floating Back To Top Widget (Right side near bottom right with social icons) */}
      <BackToTopWidget />
    </div>
  );
}
