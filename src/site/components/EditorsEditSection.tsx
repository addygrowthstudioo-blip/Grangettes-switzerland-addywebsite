// @ts-nocheck -- original site code, kept exactly as provided (written for looser TS settings)
import React, { useState } from 'react';
import { pub } from '../publicAssets';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Check, Sparkles, X, BookOpen, Download } from 'lucide-react';
import { Product } from '../types';
import { IMAGES } from '../data';
import RollingText from './RollingText';
import { useCatalog } from '../CatalogContext';

interface EditorsEditSectionProps {
  onAddToCart?: (product: Product, size: string, quantity: number) => void;
  onQuickView?: (product: Product) => void;
  showToast?: (message: string, type?: 'success' | 'info') => void;
}

interface EditorItem {
  id: string;
  title: string;
  category: string;
  selectedOption: string;
  options: string[];
  price: number;
  originalPrice: number;
  image: string;
  hotspot: { x: string; y: string }; // percentage for image hotspot
  productRef: Product;
}

export default function EditorsEditSection({
  onAddToCart,
  onQuickView,
  showToast,
}: EditorsEditSectionProps) {
  const PRODUCTS = useCatalog();

  const [items, setItems] = useState<EditorItem[]>([]);

  React.useEffect(() => {
    if (PRODUCTS.length > 0) {
      const findProduct = (query: string) => {
        const q = query.toLowerCase();
        return (
          PRODUCTS.find((p) => p.name.toLowerCase().trim() === q) ||
          PRODUCTS.find((p) => p.name.toLowerCase().includes(q)) ||
          PRODUCTS[0]
        );
      };

      const eyeProduct = findProduct('Eye contour gel');
      const purifyingProduct = findProduct('Purifying face gel');
      const bodyMilkProduct = findProduct('Regenerating body milk');

      setItems([
        {
          id: eyeProduct.id || 'eye-contour-gel',
          title: eyeProduct.name,
          category: 'Eye Care',
          selectedOption: eyeProduct.sizes?.[0] || '15 ml',
          options: eyeProduct.sizes && eyeProduct.sizes.length > 0 ? eyeProduct.sizes : ['15 ml', '30 ml'],
          price: eyeProduct.price,
          originalPrice: eyeProduct.originalPrice || Math.round(eyeProduct.price * 1.5 * 100) / 100,
          image: eyeProduct.image || pub('/eye contour gel about product image left.png'),
          hotspot: { x: '35%', y: '38%' },
          productRef: eyeProduct,
        },
        {
          id: purifyingProduct.id || 'purifying-face-gel',
          title: purifyingProduct.name,
          category: 'Cleanser',
          selectedOption: purifyingProduct.sizes?.[0] || '150 ml',
          options: purifyingProduct.sizes && purifyingProduct.sizes.length > 0 ? purifyingProduct.sizes : ['150 ml', '250 ml'],
          price: purifyingProduct.price,
          originalPrice: purifyingProduct.originalPrice || Math.round(purifyingProduct.price * 1.5 * 100) / 100,
          image: purifyingProduct.image || pub('/purifying face gel about product left image.png'),
          hotspot: { x: '52%', y: '58%' },
          productRef: purifyingProduct,
        },
        {
          id: bodyMilkProduct.id || 'regenerating-body-milk',
          title: bodyMilkProduct.name,
          category: 'Bodycare',
          selectedOption: bodyMilkProduct.sizes?.[0] || '200 ml',
          options: bodyMilkProduct.sizes && bodyMilkProduct.sizes.length > 0 ? bodyMilkProduct.sizes : ['200 ml', '400 ml'],
          price: bodyMilkProduct.price,
          originalPrice: bodyMilkProduct.originalPrice || Math.round(bodyMilkProduct.price * 1.5 * 100) / 100,
          image: bodyMilkProduct.image || pub('/regenerating body milk about product image left.png'),
          hotspot: { x: '68%', y: '78%' },
          productRef: bodyMilkProduct,
        },
      ]);
    }
  }, [PRODUCTS]);

  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [showGuideModal, setShowGuideModal] = useState<boolean>(false);
  const [addedAllSuccess, setAddedAllSuccess] = useState<boolean>(false);

  const handleDownloadGuide = () => {
    const guideContent = `GRANGETTES SWITZERLAND - THE EDITOR'S LOOK ROUTINE GUIDE
==========================================================

STEP 1: EYE CONTOUR GEL
- Gently dab a small pea-sized amount around the delicate eye area morning and evening to refresh, awaken, and reduce puffiness.

STEP 2: PURIFYING FACE GEL
- Lather onto damp face with gentle circular movements. Rinse thoroughly with lukewarm water to clear pores and balance skin.

STEP 3: REGENERATING BODY MILK
- Apply generously over clean body after bath or shower. Massage gently in upward strokes until completely absorbed.

Formulated in Geneva, Switzerland.
100% Clean, Non-Toxic & Dermatologically Tested.
`;

    const blob = new Blob([guideContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Grangettes_Editors_Routine_Guide.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    if (showToast) {
      showToast('Routine Guide downloaded successfully!', 'success');
    }
  };

  // Total price calculation
  const totalPrice = items.reduce((sum, item) => sum + item.price, 0);

  const handleOptionChange = (itemId: string, option: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, selectedOption: option } : item))
    );
    setOpenDropdownId(null);
  };

  const handleAddAllToCart = () => {
    items.forEach((item) => {
      if (onAddToCart) {
        onAddToCart(item.productRef, item.selectedOption, 1);
      }
    });
    setAddedAllSuccess(true);
    setTimeout(() => setAddedAllSuccess(false), 2500);
    if (showToast) {
      showToast(`Added all 3 items from "The Editor's Edit" to your bag!`);
    }
  };

  return (
    <section className="w-full bg-white text-zinc-900 py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 border-b border-zinc-200/80 overflow-hidden">
      <div className="w-full max-w-[1400px] mx-auto">
        {/* TOP CENTER HEADER (Centered on all screen sizes) */}
        <div className="text-center max-w-xl mx-auto mb-10 sm:mb-14 space-y-2">
          <span className="block text-[12px] sm:text-[13px] font-sans text-zinc-500 font-medium tracking-[0.22em] uppercase">
            LOVE HER LOOK
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-normal text-zinc-900 tracking-tight leading-tight relative inline-block">
            <span>The Editor's </span>
            <span className="relative inline-block font-sans italic">
              Edit
              {/* Playful Yellow Highlight Underline matching Screenshot 1 */}
              <svg
                className="absolute -bottom-2 left-0 w-full h-3 text-[#EAB308] pointer-events-none"
                viewBox="0 0 100 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
              >
                <path
                  d="M3 14C25 6 75 4 97 12"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
        </div>

        {/* MAIN 2-COLUMN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* LEFT COLUMN: Large Model Beauty Image with Hotspots and Smooth Drop-Down Animation */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="relative w-full aspect-[4/5] sm:aspect-[0.95/1] bg-[#F4F4F2] rounded-none overflow-hidden shadow-xs group border border-zinc-200/80"
            >
              {/* Cream Box Layer (Smooth top-to-bottom drop down first) */}
              <motion.div
                variants={{
                  hidden: { clipPath: 'inset(0% 0% 100% 0%)' },
                  visible: {
                    clipPath: 'inset(0% 0% 0% 0%)',
                    transition: { duration: 0.7, ease: [0.25, 1, 0.5, 1] },
                  },
                }}
                className="absolute inset-0 bg-[#EFECE6] z-0"
              />

              {/* Real Image Layer (Smooth top-to-bottom drop down second, over cream box) */}
              <motion.img
                variants={{
                  hidden: { clipPath: 'inset(0% 0% 100% 0%)' },
                  visible: {
                    clipPath: 'inset(0% 0% 0% 0%)',
                    transition: { duration: 0.7, delay: 0.65, ease: [0.25, 1, 0.5, 1] },
                  },
                }}
                src={pub('/the editors edit section image.png')}
                alt="The Editor's Edit"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center z-10 transition-transform duration-700 ease-out group-hover:scale-102"
              />

              {/* HOTSPOT DOTS OVERLAID ON IMAGE */}
              {items.map((item) => {
                const isActive = activeHotspotId === item.id;
                return (
                  <div
                    key={`hotspot-${item.id}`}
                    style={{ top: item.hotspot.y, left: item.hotspot.x }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer"
                    onClick={() => setActiveHotspotId(isActive ? null : item.id)}
                    onMouseEnter={() => setActiveHotspotId(item.id)}
                    onMouseLeave={() => setActiveHotspotId(null)}
                  >
                    {/* Outer Pulsing Ring */}
                    <div className="relative flex items-center justify-center">
                      <span className="absolute w-8 h-8 rounded-full bg-white/40 animate-ping opacity-75" />
                      <button
                        className={`w-6 h-6 rounded-full border-2 border-white shadow-md transition-transform duration-300 flex items-center justify-center ${
                          isActive ? 'scale-125 bg-black' : 'bg-white hover:scale-110'
                        }`}
                        aria-label={`Highlight ${item.title}`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isActive ? 'bg-white' : 'bg-zinc-900'
                          }`}
                        />
                      </button>

                      {/* Tooltip on Hover/Active */}
                      <AnimatePresence>
                        {isActive && (
                          <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 whitespace-nowrap bg-zinc-900 text-white text-[11px] font-sans font-medium px-3 py-1.5 rounded-none shadow-xl pointer-events-none z-30 flex items-center gap-1.5"
                          >
                            <span>{item.title}</span>
                            <span className="text-zinc-400 font-normal">${item.price.toFixed(2)}</span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Stack of 3 Products + Add All to Cart + Usage Guide */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8">
            {/* List of 3 Products */}
            <div className="space-y-4">
              {items.map((item) => {
                const isActive = activeHotspotId === item.id;
                const isDropdownOpen = openDropdownId === item.id;

                return (
                  <div
                    key={item.id}
                    onMouseEnter={() => setActiveHotspotId(item.id)}
                    onMouseLeave={() => setActiveHotspotId(null)}
                    className={`flex items-center gap-4 p-3.5 sm:p-4 rounded-none transition-all duration-300 ${
                      isActive
                        ? 'bg-[#F7F5F0] border border-zinc-900 shadow-xs'
                        : 'bg-white border border-zinc-200 hover:bg-[#FAF8F5]'
                    }`}
                  >
                    {/* Thumbnail Box */}
                    <div className="w-16 h-20 sm:w-20 sm:h-24 rounded-none bg-[#FAF8F5] border border-zinc-200 p-2 shrink-0 flex items-center justify-center overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-105"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <h4
                        onClick={() => onQuickView && onQuickView(item.productRef)}
                        className="font-sans font-normal text-sm sm:text-[15px] text-zinc-900 tracking-tight leading-snug truncate hover:underline cursor-pointer"
                      >
                        {item.title}
                      </h4>

                      {/* Variant Selector Dropdown */}
                      <div className="relative inline-block text-left">
                        <button
                          type="button"
                          onClick={() => setOpenDropdownId(isDropdownOpen ? null : item.id)}
                          className="inline-flex items-center gap-1.5 text-xs font-sans font-normal text-zinc-600 bg-zinc-50 hover:bg-zinc-100 border border-zinc-200/90 px-2.5 py-1 rounded-none transition-colors cursor-pointer tracking-wide"
                        >
                          <span>Size: {item.selectedOption}</span>
                          <ChevronDown className="w-3 h-3 text-zinc-500" />
                        </button>

                        {/* Dropdown Menu */}
                        <AnimatePresence>
                          {isDropdownOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              className="absolute left-0 mt-1 w-44 bg-white border border-zinc-200 rounded-none shadow-lg z-30 py-1"
                            >
                              {item.options.map((opt) => (
                                <button
                                  key={opt}
                                  onClick={() => handleOptionChange(item.id, opt)}
                                  className={`w-full text-left px-3 py-1.5 text-xs font-sans tracking-wide transition-colors flex items-center justify-between ${
                                    opt === item.selectedOption
                                      ? 'bg-zinc-100 font-medium text-zinc-900'
                                      : 'text-zinc-700 hover:bg-zinc-50'
                                  }`}
                                >
                                  <span>{opt}</span>
                                  {opt === item.selectedOption && (
                                    <Check className="w-3 h-3 text-zinc-900" />
                                  )}
                                </button>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Price Column */}
                    <div className="text-right shrink-0">
                      <div className="text-sm sm:text-base font-sans font-medium text-zinc-900 tracking-tight">
                        ${item.price.toFixed(2)}
                      </div>
                      <div className="text-xs font-sans font-light text-zinc-400 line-through">
                        ${item.originalPrice.toFixed(2)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ADD ALL TO CART BUTTON (Rectangle corners, editorial font) */}
            <div className="pt-2 space-y-3.5">
              <button
                type="button"
                onClick={handleAddAllToCart}
                className="w-full py-4 px-6 bg-zinc-900 hover:bg-black text-white rounded-none font-sans font-medium text-xs sm:text-sm tracking-widest uppercase transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer group border border-zinc-900"
              >
                {addedAllSuccess ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <RollingText text="ADDED TO BAG!" />
                  </>
                ) : (
                  <>
                    <RollingText text={`ADD ALL TO CART – $${totalPrice.toFixed(2)}`} />
                    <Sparkles className="w-4 h-4 opacity-80 group-hover:rotate-12 transition-transform" />
                  </>
                )}
              </button>

              {/* VIEW USAGE GUIDE LINK */}
              <button
                type="button"
                onClick={() => setShowGuideModal(true)}
                className="w-full text-center py-1 text-xs font-sans font-medium tracking-widest text-zinc-600 hover:text-zinc-950 uppercase underline underline-offset-4 cursor-pointer transition-colors block"
              >
                VIEW USAGE GUIDE
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* USAGE GUIDE MODAL POPUP */}
      <AnimatePresence>
        {showGuideModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowGuideModal(false)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-none p-6 sm:p-8 max-w-lg w-full shadow-2xl relative space-y-6 border border-zinc-200"
            >
              <button
                onClick={() => setShowGuideModal(false)}
                className="absolute top-5 right-5 p-2 hover:bg-zinc-100 transition-colors text-zinc-500 hover:text-zinc-900"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 border-b border-zinc-100 pb-4">
                <div className="w-10 h-10 bg-zinc-100 flex items-center justify-center text-zinc-900">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl text-zinc-900">The Editor's Look Routine Guide</h3>
                  <p className="text-xs font-sans text-zinc-500">Step-by-step application order</p>
                </div>
              </div>

              <div className="space-y-4 text-xs sm:text-sm font-sans text-zinc-600 leading-relaxed">
                <div className="p-3 bg-[#FAF8F5] rounded-none border border-zinc-200/60">
                  <span className="font-semibold text-zinc-900 block mb-1">Step 1: Eye Contour Gel</span>
                  Gently dab a small pea-sized amount around the delicate eye area morning and evening to refresh, awaken, and reduce puffiness.
                </div>

                <div className="p-3 bg-[#FAF8F5] rounded-none border border-zinc-200/60">
                  <span className="font-semibold text-zinc-900 block mb-1">Step 2: Purifying Face Gel</span>
                  Lather onto damp face with gentle circular movements. Rinse thoroughly with lukewarm water to clear pores and balance skin.
                </div>

                <div className="p-3 bg-[#FAF8F5] rounded-none border border-zinc-200/60">
                  <span className="font-semibold text-zinc-900 block mb-1">Step 3: Regenerating Body Milk</span>
                  Apply generously over clean body after bath or shower. Massage gently in upward strokes until completely absorbed.
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleDownloadGuide}
                  className="flex-1 py-3.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-900 rounded-none text-xs font-sans tracking-widest uppercase font-medium transition-colors flex items-center justify-center gap-2 border border-zinc-200 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  DOWNLOAD GUIDE
                </button>
                <button
                  type="button"
                  onClick={() => setShowGuideModal(false)}
                  className="flex-1 py-3.5 bg-zinc-900 text-white rounded-none text-xs font-sans tracking-widest uppercase font-medium hover:bg-black transition-colors cursor-pointer"
                >
                  GOT IT
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
