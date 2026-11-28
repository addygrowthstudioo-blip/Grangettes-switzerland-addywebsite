// @ts-nocheck -- original site code, kept exactly as provided (written for looser TS settings)
import React, { useEffect, useState, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ShoppingBag, Trash2, Minus, Plus, ArrowRight, Lock } from 'lucide-react';
import { CartItem, Product } from '../types';
import RollingText from './RollingText';
import { useCatalog } from '../CatalogContext';
import { createShopifyCheckout } from '../lib/shopify';
import confetti from 'canvas-confetti';
import { Volume2, VolumeX } from 'lucide-react';
import { isSoundOn, setSoundOn, playMilestoneSparkle } from '../sounds';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onAddToCart?: (product: Product, size: string, quantity: number) => void;
  onSelectProduct?: (product: Product) => void;
  onUpdateQuantity: (productId: string, size: string, quantity: number) => void;
  onRemoveFromCart: (productId: string, size: string) => void;
  onCheckout: () => void;
}

const FREE_SHIPPING_THRESHOLD = 50;
const MYSTERY_GIFT_THRESHOLD = 80;
const SURPRISE_UNLOCK_THRESHOLD = 120;

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onAddToCart,
  onSelectProduct,
  onUpdateQuantity,
  onRemoveFromCart,
  onCheckout
}: CartDrawerProps) {
  const PRODUCTS = useCatalog();
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const savings = cart.reduce((acc, item) => {
    if (item.product.originalPrice && item.product.originalPrice > item.product.price) {
      return acc + (item.product.originalPrice - item.product.price) * item.quantity;
    }
    return acc;
  }, 0);

  const prevSubtotal = useRef(subtotal);
  const [soundOn, setSoundOnState] = useState(true);
  useEffect(() => setSoundOnState(isSoundOn()), []);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const confettiInstance = useRef<confetti.CreateTypes | null>(null);

  // Timer logic
  const [timeLeft, setTimeLeft] = useState(15 * 60);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    // Retrieve or set session timer
    const sessionEndTime = sessionStorage.getItem('cartTimerEnd');
    if (sessionEndTime) {
      const remaining = Math.floor((parseInt(sessionEndTime, 10) - Date.now()) / 1000);
      if (remaining > 0) {
        setTimeLeft(remaining);
      } else {
        setTimeLeft(0);
      }
    } else {
      const endTime = Date.now() + 15 * 60 * 1000;
      sessionStorage.setItem('cartTimerEnd', endTime.toString());
      setTimeLeft(15 * 60);
    }

    const timer = setInterval(() => {
      const end = sessionStorage.getItem('cartTimerEnd');
      if (end) {
        const remaining = Math.floor((parseInt(end, 10) - Date.now()) / 1000);
        setTimeLeft(remaining > 0 ? remaining : 0);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    if (!isOpen) return;
    
    // Check upward threshold crossings
    if (prevSubtotal.current < FREE_SHIPPING_THRESHOLD && subtotal >= FREE_SHIPPING_THRESHOLD) {
      triggerConfetti();
      showToast("🎉 You've unlocked free shipping!");
    } else if (prevSubtotal.current < MYSTERY_GIFT_THRESHOLD && subtotal >= MYSTERY_GIFT_THRESHOLD) {
      triggerConfetti();
      showToast("🎉 You've unlocked a Mystery Gift!");
    } else if (prevSubtotal.current < SURPRISE_UNLOCK_THRESHOLD && subtotal >= SURPRISE_UNLOCK_THRESHOLD) {
      triggerConfetti();
      showToast("🎉 You've unlocked a Surprise Reward!");
    }
    
    prevSubtotal.current = subtotal;
  }, [subtotal, isOpen]);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const triggerConfetti = () => {
    playMilestoneSparkle();
    try {
      confetti({
        particleCount: 80,
        spread: 80,
        origin: { y: 0.5, x: 0.75 },
        colors: ['#2b62fb', '#10b981', '#f59e0b', '#ec4899', '#000000', '#6366f1'],
        zIndex: 10000
      });
    } catch (e) {
      console.log('Confetti error:', e);
    }

    if (!confettiInstance.current && canvasRef.current) {
      confettiInstance.current = confetti.create(canvasRef.current, {
        resize: true,
        useWorker: true,
      });
    }
    
    const myConfetti = confettiInstance.current;
    if (myConfetti) {
      myConfetti({
        particleCount: 40,
        spread: 70,
        origin: { x: 0.5, y: 0.5 },
        colors: ['#2b62fb', '#000000', '#10b981'],
        zIndex: 10000
      });
    }
  };

  const getProgress = () => {
    return Math.min((subtotal / SURPRISE_UNLOCK_THRESHOLD) * 100, 100);
  };

  const getNextRewardText = () => {
    if (subtotal < FREE_SHIPPING_THRESHOLD) {
      return `Spend $${(FREE_SHIPPING_THRESHOLD - subtotal).toFixed(2)} more to unlock Free Shipping`;
    }
    if (subtotal < MYSTERY_GIFT_THRESHOLD) {
      return `Spend $${(MYSTERY_GIFT_THRESHOLD - subtotal).toFixed(2)} more to unlock Mystery Gift`;
    }
    if (subtotal < SURPRISE_UNLOCK_THRESHOLD) {
      return `Spend $${(SURPRISE_UNLOCK_THRESHOLD - subtotal).toFixed(2)} more to unlock Surprise`;
    }
    return "All rewards unlocked!";
  };

  // Show all products from store in "YOU MAY ALSO LIKE", prioritizing items not yet in cart
  const notInCart = PRODUCTS.filter(p => !cart.some(item => item.product.id === p.id));
  const inCart = PRODUCTS.filter(p => cart.some(item => item.product.id === p.id));
  const displayUpsellProducts = notInCart.length > 0 ? [...notInCart, ...inCart] : PRODUCTS;

  const handleAddUpsell = (product: Product) => {
    const selectedSize = product.size || product.sizes?.[0] || '100ml';
    if (onAddToCart) {
      onAddToCart(product, selectedSize, 1);
    } else {
      onUpdateQuantity(product.id, selectedSize, 1);
    }
    triggerConfetti();
    showToast(`🎉 ${product.name} added to your bag!`);
  };

  const handleProductClick = (product: Product) => {
    if (onSelectProduct) {
      onSelectProduct(product);
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black"
        />
      )}
      {isOpen && (
        <motion.div
          key="panel"
          data-lenis-prevent
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed top-0 right-0 z-[51] h-full w-full max-w-md bg-white text-zinc-900 shadow-2xl flex flex-col border-l border-zinc-200"
        >
          {/* Confetti Canvas */}
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-50" />

            {/* Header */}
            <div className="p-6 border-b border-zinc-200 flex items-center justify-between bg-white relative z-10">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
                <h3 className="font-sans font-medium tracking-tight text-lg">Your Bag</h3>
                <span className="text-xs bg-zinc-900 text-white px-2 py-0.5 rounded-full font-mono">
                  {cart.reduce((acc, i) => acc + i.quantity, 0)}
                </span>
              </div>
              <div className="flex items-center gap-1">
              <button
                onClick={() => { const n = !soundOn; setSoundOn(n); setSoundOnState(n); }}
                aria-label={soundOn ? 'Turn sounds off' : 'Turn sounds on'}
                className="p-1.5 hover:bg-zinc-200/60 rounded-full transition-colors cursor-pointer"
              >
                {soundOn ? <Volume2 className="w-4.5 h-4.5" /> : <VolumeX className="w-4.5 h-4.5" />}
              </button>
              <button
                onClick={onClose}
                className="p-1.5 hover:bg-zinc-200/60 rounded-full transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              </div>
            </div>

            {/* Progress Bar Area */}
            {cart.length > 0 && (
              <div className="px-6 py-4 border-b border-zinc-200 bg-zinc-50 relative">
                <p className="text-xs font-sans font-medium text-zinc-600 mb-3 text-center">
                  {getNextRewardText()}
                </p>
                <div className="relative h-1.5 bg-zinc-200 rounded-full mb-6 mx-2">
                  <motion.div 
                    className="absolute top-0 left-0 h-full bg-zinc-900 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${getProgress()}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  />
                  
                  {/* Milestones */}
                  <div className="absolute top-1/2 left-0 w-full flex justify-between -translate-y-1/2" style={{ pointerEvents: 'none' }}>
                    {/* Tier 1 */}
                    <div className="absolute top-1/2 -translate-y-1/2 flex flex-col items-center" style={{ left: `${(FREE_SHIPPING_THRESHOLD / SURPRISE_UNLOCK_THRESHOLD) * 100}%`, transform: 'translate(-50%, -50%)' }}>
                      <div className={`w-3 h-3 rounded-full border-2 border-white transition-colors duration-300 ${subtotal >= FREE_SHIPPING_THRESHOLD ? 'bg-zinc-900' : 'bg-zinc-300'}`} />
                      <span className="absolute top-3.5 whitespace-nowrap text-[10px] font-medium text-zinc-600">Free Ship</span>
                    </div>
                    {/* Tier 2 */}
                    <div className="absolute top-1/2 -translate-y-1/2 flex flex-col items-center" style={{ left: `${(MYSTERY_GIFT_THRESHOLD / SURPRISE_UNLOCK_THRESHOLD) * 100}%`, transform: 'translate(-50%, -50%)' }}>
                      <div className={`w-3 h-3 rounded-full border-2 border-white transition-colors duration-300 ${subtotal >= MYSTERY_GIFT_THRESHOLD ? 'bg-zinc-900' : 'bg-zinc-300'}`} />
                      <span className="absolute top-3.5 whitespace-nowrap text-[10px] font-medium text-zinc-600">Mystery 🎁</span>
                    </div>
                    {/* Tier 3 */}
                    <div className="absolute top-1/2 -translate-y-1/2 flex flex-col items-center" style={{ left: `100%`, transform: 'translate(-50%, -50%)' }}>
                      <div className={`w-3 h-3 rounded-full border-2 border-white transition-colors duration-300 ${subtotal >= SURPRISE_UNLOCK_THRESHOLD ? 'bg-zinc-900' : 'bg-zinc-300'}`} />
                      <span className="absolute top-3.5 whitespace-nowrap text-[10px] font-medium text-zinc-600">Surprise ✨</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Cart Items List */}
            <div data-lenis-prevent className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-8 py-10">
                  <div className="space-y-4 flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-400">
                      <ShoppingBag className="w-8 h-8 stroke-[1.2]" />
                    </div>
                    <div>
                      <p className="font-sans font-medium">Your bag is empty</p>
                      <p className="text-xs text-zinc-500 mt-1">Add items to start your premium skincare routine.</p>
                    </div>
                    <button
                      onClick={onClose}
                      className="mt-2 text-xs font-mono tracking-wider uppercase border border-zinc-950 px-5 py-2.5 hover:bg-zinc-950 hover:text-white transition-colors"
                    >
                      Continue Shopping
                    </button>
                  </div>
                  
                  {/* You May Also Like - Empty State */}
                  <div className="w-full text-left pt-6 border-t border-zinc-100">
                    <div className="flex items-center justify-between mb-3 px-1">
                      <p className="text-xs font-sans font-medium text-zinc-500 uppercase tracking-wider">You May Also Like</p>
                      <span className="text-[10px] text-zinc-400 font-mono">Scroll for all →</span>
                    </div>
                    <div className="flex gap-3 overflow-x-auto pb-4 snap-x no-scrollbar">
                      {displayUpsellProducts.map((product) => (
                        <div key={product.id} className="min-w-[140px] max-w-[150px] flex-shrink-0 snap-start group border border-zinc-100 rounded-md bg-zinc-50/50 p-2.5 hover:border-zinc-300 transition-all flex flex-col justify-between">
                          <div>
                            <div 
                              onClick={() => handleProductClick(product)}
                              className="aspect-[4/5] bg-zinc-100 mb-2 overflow-hidden rounded relative cursor-pointer"
                            >
                              <img 
                                src={product.image} 
                                alt={product.name}
                                referrerPolicy="no-referrer"
                                onError={(e) => {
                                  const target = e.currentTarget as HTMLImageElement;
                                  target.src = 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=600';
                                }}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                              />
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleAddUpsell(product);
                                }}
                                aria-label={`Add ${product.name} to bag`}
                                className="absolute bottom-2 right-2 w-7 h-7 bg-white/95 backdrop-blur-sm border border-zinc-200/80 shadow-md flex items-center justify-center rounded-full hover:bg-zinc-900 hover:text-white transition-all transform active:scale-90 cursor-pointer z-10"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <h4 
                              onClick={() => handleProductClick(product)}
                              className="text-[12px] font-sans font-medium text-zinc-900 line-clamp-1 leading-snug cursor-pointer hover:underline"
                            >
                              {product.name}
                            </h4>
                          </div>
                          <p className="text-[11px] font-mono text-zinc-500 mt-1">${product.price.toFixed(2)}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <div className="space-y-4">
                    {cart.map((item, index) => (
                      <motion.div
                        key={`${item.product.id}-${item.selectedSize}`}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="flex gap-3 p-3 bg-white rounded-lg border border-zinc-200/50 group"
                      >
                        {/* Image */}
                        <div 
                          onClick={() => handleProductClick(item.product)}
                          className="w-14 h-16 overflow-hidden rounded bg-zinc-100 flex-shrink-0 border border-zinc-200 relative cursor-pointer"
                        >
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500"
                          />
                        </div>

                        {/* Details */}
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start">
                              <h4 
                                onClick={() => handleProductClick(item.product)}
                                className="font-sans font-medium text-sm leading-tight text-zinc-900 group-hover:text-zinc-700 transition-colors pr-6 cursor-pointer hover:underline"
                              >
                                {item.product.name}
                              </h4>
                              <button
                                onClick={() => onRemoveFromCart(item.product.id, item.selectedSize)}
                                className="p-1 -mr-1 -mt-1 text-zinc-400 hover:text-zinc-900 rounded-full transition-colors opacity-0 group-hover:opacity-100"
                                title="Remove"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                            {item.selectedSize && 
                             item.selectedSize.toLowerCase() !== 'default title' && 
                             item.selectedSize.toLowerCase() !== 'default' && (
                              <p className="text-[11px] text-zinc-500 mt-0.5 font-mono">{item.selectedSize}</p>
                            )}
                          </div>

                          {/* Quantity & Price */}
                          <div className="flex justify-between items-end mt-2">
                            {/* Adjust qty */}
                            <div className="flex items-center border border-zinc-200 bg-zinc-50 px-1 py-0.5 rounded">
                              <motion.button
                                whileTap={{ scale: 0.9 }}
                                onClick={() => onUpdateQuantity(item.product.id, item.selectedSize, item.quantity - 1)}
                                className="p-1 hover:text-zinc-900 text-zinc-500"
                                disabled={item.quantity <= 1}
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </motion.button>
                              <span className="px-2.5 text-xs font-mono">{item.quantity}</span>
                              <motion.button
                                whileTap={{ scale: 0.9 }}
                                onClick={() => onUpdateQuantity(item.product.id, item.selectedSize, item.quantity + 1)}
                                className="p-1 hover:text-zinc-900 text-zinc-500"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </motion.button>
                            </div>

                            {/* Price */}
                            <div className="text-right">
                              {item.product.originalPrice && item.product.originalPrice > item.product.price && (
                                <span className="text-[11px] text-zinc-400 line-through mr-1.5">${(item.product.originalPrice * item.quantity).toFixed(2)}</span>
                              )}
                              <span className="font-sans font-medium text-sm text-zinc-900">
                                ${(item.product.price * item.quantity).toFixed(2)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Urgency Message */}
                  <div className="bg-zinc-50 border border-zinc-100 p-3 rounded text-center flex flex-col items-center justify-center">
                    <p className="text-[11px] font-sans text-zinc-600">
                      Items in your cart are reserved for <strong className="font-medium font-mono text-zinc-900">{formatTime(timeLeft)}</strong>
                    </p>
                  </div>

                  {/* Upsell Row */}
                  {displayUpsellProducts.length > 0 && (
                    <div className="pt-6 border-t border-zinc-100 mt-6">
                      <div className="flex items-center justify-between mb-3 px-1">
                        <h4 className="text-[11px] font-sans font-semibold text-zinc-500 uppercase tracking-wider">You May Also Like</h4>
                        <span className="text-[10px] text-zinc-400 font-mono">Scroll for all →</span>
                      </div>
                      <div className="flex gap-3 overflow-x-auto pb-3 snap-x no-scrollbar">
                        {displayUpsellProducts.map(product => (
                          <div key={product.id} className="min-w-[135px] max-w-[145px] flex-shrink-0 snap-start p-2.5 border border-zinc-100 rounded-md bg-zinc-50/40 hover:border-zinc-300 transition-all group flex flex-col justify-between">
                            <div>
                              <div 
                                onClick={() => handleProductClick(product)}
                                className="aspect-[4/5] bg-zinc-100 rounded overflow-hidden relative mb-2 cursor-pointer"
                              >
                                <img 
                                  src={product.image} 
                                  alt={product.name}
                                  referrerPolicy="no-referrer"
                                  onError={(e) => {
                                    const target = e.currentTarget as HTMLImageElement;
                                    target.src = 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=600';
                                  }}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                                />
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleAddUpsell(product);
                                  }}
                                  aria-label={`Add ${product.name} to bag`}
                                  className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-white/95 backdrop-blur-sm border border-zinc-200/80 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 flex items-center justify-center transition-all cursor-pointer active:scale-90 shadow-md z-10"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <h5 
                                onClick={() => handleProductClick(product)}
                                className="text-[12px] font-sans font-medium text-zinc-900 line-clamp-1 leading-snug cursor-pointer hover:underline"
                              >
                                {product.name}
                              </h5>
                            </div>
                            <p className="text-[11px] font-mono text-zinc-500 mt-1">${product.price.toFixed(2)}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Footer Summary */}
            {cart.length > 0 && (
              <div className="p-4 bg-white border-t border-zinc-200 space-y-3 relative z-10">
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between text-zinc-500">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-zinc-500">
                    <span>Shipping</span>
                    <span className="text-zinc-900 font-medium text-right">
                      {subtotal >= FREE_SHIPPING_THRESHOLD ? 'Complimentary' : 'Calculated at next step'}
                    </span>
                  </div>
                  <div className="border-t border-zinc-100 my-1.5 pt-1.5 flex justify-between font-medium text-base">
                    <span className="tracking-tight">Estimated Total</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  {savings > 0 && (
                    <div className="flex justify-between text-emerald-600 font-medium text-xs pt-0.5">
                      <span>You're saving ${savings.toFixed(2)} today</span>
                    </div>
                  )}
                </div>

                {/* Secure Checkout / Payment Methods */}
                <div className="flex flex-col items-center gap-1.5 pt-1 pb-1">
                  <div className="flex items-center gap-1.5 text-zinc-500 text-[10px] uppercase tracking-wider font-medium">
                    <Lock className="w-3 h-3" />
                    <span>Secure Checkout</span>
                  </div>
                  <div className="flex items-center gap-1.5 opacity-70">
                    {/* SVG Icons for Visa, Mastercard, AMEX, Apple Pay */}
                    <div className="h-6 w-9 bg-zinc-50 border border-zinc-200 rounded flex items-center justify-center">
                      <svg viewBox="0 0 38 24" width="28" height="16"><path d="M13.4 17.5h3.4l2.1-10.9h-3.4l-2.1 10.9zm-4.3 0h3.2L16 6.6h-3.3c-.6 0-1.1.3-1.3.8L6.2 17.5h3.5l.7-2h4.3l.4 2zm1.4-4.8l1.7-4.8 1 4.8h-2.7zm17.9 4.8h3.3l-3-10.9h-2.7c-.5 0-1 .3-1.2.7L19.3 17.5h3.4l.7-1.9h4.2l.6 1.9zm-3.6-4.8l1.8-4.9 1 4.9h-2.8z" fill="#142688"/></svg>
                    </div>
                    <div className="h-6 w-9 bg-zinc-50 border border-zinc-200 rounded flex items-center justify-center">
                      <svg viewBox="0 0 38 24" width="28" height="16"><circle cx="15" cy="12" r="7" fill="#EB001B"/><circle cx="23" cy="12" r="7" fill="#F79E1B" fillOpacity=".8"/></svg>
                    </div>
                    <div className="h-6 w-9 bg-zinc-50 border border-zinc-200 rounded flex items-center justify-center">
                      <svg viewBox="0 0 38 24" width="28" height="16"><path d="M26.2 17.5c-3.1 0-5.3-2.1-5.3-5.5s2.2-5.5 5.3-5.5c2 0 3.3.7 4.1 1.6l-1.4 1.7c-.6-.7-1.4-1.1-2.6-1.1-1.7 0-3.1 1.3-3.1 3.3 0 2 1.4 3.3 3.1 3.3 1.2 0 2.2-.4 2.8-1.2h-2.8v-2h5v4.5c-.8.8-2.1 1.4-4.1 1.4zm-14.4 0l-2.5-7.3-2.5 7.3H3.6l3.5-9.6-3.4-9.5h3.3l2 6.5 2-6.5h3.3l-3.4 9.5 3.5 9.6h-2.6z" fill="#0070BA"/></svg>
                    </div>
                    <div className="h-6 w-9 bg-zinc-50 border border-zinc-200 rounded flex items-center justify-center">
                      <svg viewBox="0 0 38 24" width="28" height="16"><path d="M19 18.5c-1.3 0-2.6-.5-3.6-1.4-.9.9-2.2 1.4-3.5 1.4-3 0-5.3-2.4-5.3-5.4 0-3 2.3-5.4 5.3-5.4 1.3 0 2.6.5 3.5 1.4.9-.9 2.2-1.4 3.6-1.4 3 0 5.3 2.4 5.3 5.4 0 3-2.3 5.4-5.3 5.4z" fill="#000"/></svg>
                    </div>
                  </div>
                </div>

                <motion.button
                  whileHover={!isCheckingOut ? { scale: 1.03 } : {}}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  onClick={async () => {
                    if (isCheckingOut) return;
                    setIsCheckingOut(true);
                    triggerConfetti();

                    try {
                      const checkoutItems = cart.map((item) => ({
                        variantId: item.product.variantId || 'gid://shopify/ProductVariant/49508138615012',
                        quantity: item.quantity,
                      }));

                      const checkoutUrl = await createShopifyCheckout(checkoutItems);

                      if (checkoutUrl) {
                        // Open checkout in new tab or top frame to avoid iframe x-frame-options issues
                        const win = window.open(checkoutUrl, '_blank');
                        if (!win) {
                          window.location.href = checkoutUrl;
                        }
                      }
                      onCheckout();
                    } catch (err) {
                      console.error('Failed to initiate Shopify checkout:', err);
                      onCheckout();
                    } finally {
                      setIsCheckingOut(false);
                    }
                  }}
                  className={`w-full bg-zinc-900 text-white py-3 px-6 font-sans font-medium text-sm tracking-wide uppercase flex items-center justify-center gap-2 transition-colors group relative overflow-hidden animate-shine-pass ${isCheckingOut ? 'opacity-90 cursor-default' : 'hover:bg-zinc-800 cursor-pointer'}`}
                >
                  <RollingText text={isCheckingOut ? "Processing..." : "Proceed to Checkout"} />
                  {!isCheckingOut && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                </motion.button>
                <div className="text-center pt-1">
                  <p className="text-[11px] text-zinc-500">
                    ✓ 30-day money-back guarantee · Free returns
                  </p>
                </div>
              </div>
            )}
            
            {/* Toast Message (Confetti) */}
            <AnimatePresence>
              {toastMessage && (
                <motion.div
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  animate={{ opacity: 1, y: -20, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, y: 50 }}
                  className="absolute bottom-[20%] left-1/2 -translate-x-1/2 bg-zinc-900 text-white px-5 py-3 rounded-lg shadow-xl text-sm font-medium whitespace-nowrap z-50 pointer-events-none"
                >
                  {toastMessage}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
      )}
    </AnimatePresence>
  );
}
