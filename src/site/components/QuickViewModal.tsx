// @ts-nocheck -- original site code, kept exactly as provided (written for looser TS settings)
import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Star, ShoppingBag, Check } from 'lucide-react';
import { Product } from '../types';
import RollingText from './RollingText';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, quantity: number) => void;
}

export default function QuickViewModal({ product, onClose, onAddToCart }: QuickViewModalProps) {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || product.size);
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'details' | 'ingredients' | 'benefits'>('details');
  const [isAdded, setIsAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, selectedSize, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 1200);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black"
        />

        {/* Modal Box */}
        <motion.div
          data-lenis-prevent
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          className="relative bg-white dark:bg-white text-zinc-900 dark:text-zinc-900 rounded-xl overflow-hidden shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col md:flex-row border border-zinc-200 dark:border-zinc-200 overflow-y-auto"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 rounded-full transition-colors cursor-pointer text-zinc-800 dark:text-zinc-100"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Column: Image with gallery style */}
          <div className="md:w-1/2 p-6 md:p-8 flex items-center justify-center bg-white dark:bg-white border-r border-zinc-200 dark:border-zinc-200">
            <div className="relative w-full h-[300px] md:h-[450px] overflow-hidden rounded-lg group">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {product.isNew && (
                <span className="absolute top-4 left-4 bg-zinc-900 dark:bg-zinc-900 text-white dark:text-white text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded">
                  New Formulation
                </span>
              )}
            </div>
          </div>

          {/* Right Column: Details & Interaction */}
          <div className="md:w-1/2 p-6 md:p-8 overflow-y-auto flex flex-col justify-between max-h-[80vh] md:max-h-[90vh]">
            <div className="space-y-5">
              <div>
                <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500 tracking-widest uppercase block mb-1">
                  {product.brandName} Skincare Lab
                </span>
                <h2 className="font-sans font-medium text-2xl md:text-3xl tracking-tight leading-tight">
                  {product.name}
                </h2>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center text-amber-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'stroke-current text-zinc-300 dark:text-zinc-300'}`}
                      />
                    ))}
                    <span className="text-xs font-mono ml-1.5 text-zinc-500 font-medium">({product.rating})</span>
                  </div>
                  <span className="text-xs text-zinc-400 dark:text-zinc-500 font-mono">
                    {product.reviewsCount} dermatological trials
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-sans font-semibold text-zinc-900 dark:text-zinc-100">
                  ${product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm font-mono line-through text-zinc-400">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>

              {/* Size Selection */}
              <div className="space-y-2">
                <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 tracking-wider uppercase block">
                  Select Volume
                </span>
                <div className="flex gap-2">
                  {product.sizes.map((sizeOption) => (
                    <button
                      key={sizeOption}
                      onClick={() => setSelectedSize(sizeOption)}
                      className={`px-4 py-2 text-xs font-mono transition-all rounded cursor-pointer border ${
                        selectedSize === sizeOption
                          ? 'border-zinc-900 dark:border-zinc-900 bg-zinc-900 dark:bg-zinc-900 text-white dark:text-white shadow-sm'
                          : 'border-zinc-200 dark:border-zinc-200 bg-white/50 dark:bg-white hover:border-zinc-400'
                      }`}
                    >
                      {sizeOption}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Info Tabs (Details, Ingredients, Benefits) */}
              <div className="border-t border-b border-zinc-200/60 dark:border-zinc-200/60 py-1">
                <div className="flex justify-between border-b border-zinc-100 dark:border-zinc-100 text-xs font-mono">
                  {['details', 'ingredients', 'benefits'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab as any)}
                      className={`py-2 px-1 relative capitalize cursor-pointer tracking-wider ${
                        activeTab === tab
                          ? 'text-zinc-900 dark:text-zinc-100 font-semibold'
                          : 'text-zinc-400 hover:text-zinc-600'
                      }`}
                    >
                      {tab}
                      {activeTab === tab && (
                        <motion.div
                          layoutId="activeModalTab"
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-zinc-900 dark:bg-zinc-900"
                        />
                      )}
                    </button>
                  ))}
                </div>

                <div className="py-4 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300 min-h-[100px]">
                  {activeTab === 'details' && <p>{product.description}</p>}
                  {activeTab === 'ingredients' && (
                    <div className="flex flex-wrap gap-1.5">
                      {product.ingredients.map((ing) => (
                        <span key={ing} className="bg-zinc-100 dark:bg-zinc-100 px-2 py-1 rounded text-zinc-700 dark:text-zinc-700">
                          {ing}
                        </span>
                      ))}
                    </div>
                  )}
                  {activeTab === 'benefits' && (
                    <ul className="space-y-1.5 list-disc pl-4 text-zinc-600 dark:text-zinc-300">
                      {product.benefits.map((ben) => (
                        <li key={ben}>{ben}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>

            {/* Interaction Buttons */}
            <div className="flex gap-4 items-center mt-6 pt-4 border-t border-zinc-200/60 dark:border-zinc-800/60">
              {/* Qty */}
              <div className="flex items-center border border-zinc-200 dark:border-zinc-200 bg-white dark:bg-white px-2 py-2 rounded-lg">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-2 hover:text-zinc-500 font-mono text-sm"
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="px-3 text-sm font-mono font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-2 hover:text-zinc-500 font-mono text-sm"
                >
                  +
                </button>
              </div>

              {/* Add Button */}
              <button
                onClick={handleAdd}
                disabled={isAdded}
                className={`group flex-1 py-3 px-6 rounded-lg font-sans font-medium text-sm tracking-wide uppercase flex items-center justify-center gap-2 cursor-pointer transition-all ${
                  isAdded
                    ? 'bg-emerald-600 text-white'
                    : 'bg-zinc-900 dark:bg-zinc-900 text-white dark:text-white hover:bg-zinc-800 dark:hover:bg-zinc-800'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    Added to Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 flex-shrink-0" />
                    <RollingText text={`Add to Bag — $${(product.price * quantity).toFixed(2)}`} />
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
