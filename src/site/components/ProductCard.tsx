// @ts-nocheck -- original site code, kept exactly as provided (written for looser TS settings)
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, Star, Plus } from 'lucide-react';
import { Product } from '../types';
import RollingText from './RollingText';

interface ProductCardProps {
  key?: string;
  product: Product;
  onQuickView: (product: Product) => void;
  onInstantAdd: (product: Product, size: string) => void;
}

export default function ProductCard({ product, onQuickView, onInstantAdd }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group flex flex-col h-full bg-white dark:bg-white border border-zinc-100 dark:border-zinc-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 relative"
    >
      {/* Badge container */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 pointer-events-none">
        {product.isNew && (
          <span className="bg-zinc-900 dark:bg-zinc-900 text-white dark:text-white text-[9px] font-mono tracking-widest uppercase px-2.5 py-1 rounded shadow-sm">
            New
          </span>
        )}
        {product.originalPrice && (
          <span className="bg-amber-600 text-white text-[9px] font-mono tracking-widest uppercase px-2.5 py-1 rounded shadow-sm">
            Sale
          </span>
        )}
      </div>

      {/* Floating Instant Add */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onInstantAdd(product, product.sizes[0] || product.size);
        }}
        className="absolute top-3 right-3 z-10 p-2 bg-white/90 dark:bg-white/90 hover:bg-zinc-950 dark:hover:bg-zinc-950 hover:text-white dark:hover:text-white rounded-full shadow-md transition-colors cursor-pointer group/btn duration-200"
        title="Add to bag"
      >
        <Plus className="w-4 h-4 stroke-[2]" />
      </button>

      {/* Media / Image Container */}
      <div
        onClick={() => onQuickView(product)}
        className="relative w-full aspect-[4/5] overflow-hidden bg-[#F1EDE7] cursor-pointer"
      >
        {/* Underlay / Hover texture image */}
        <AnimatePresence mode="wait">
          {isHovered ? (
            <motion.img
              key="hover-image"
              src={product.hoverImage}
              alt={`${product.name} texture`}
              referrerPolicy="no-referrer"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <motion.img
              key="main-image"
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          )}
        </AnimatePresence>

        {/* Quick View slide-up overlay */}
        <div className="absolute inset-x-0 bottom-0 overflow-hidden">
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: isHovered ? 0 : '100%' }}
            transition={{ type: 'tween', duration: 0.25 }}
            className="group/btn bg-zinc-950/90 text-white py-3.5 flex items-center justify-center gap-2 font-mono text-xs tracking-wider uppercase text-center cursor-pointer"
          >
            <Eye className="w-4 h-4 flex-shrink-0" />
            <RollingText text="Quick view" />
          </motion.div>
        </div>
      </div>

      {/* Details Area */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3.5 bg-white dark:bg-white">
        <div className="space-y-1">
          <span className="text-[10px] font-mono text-zinc-400 dark:text-zinc-500 tracking-widest uppercase block">
            {product.brandName}
          </span>
          <h4
            onClick={() => onQuickView(product)}
            className="font-sans font-medium text-[15px] tracking-tight hover:text-zinc-600 dark:hover:text-zinc-600 transition-colors cursor-pointer line-clamp-1 text-zinc-900 dark:text-zinc-900"
          >
            {product.name}
          </h4>
          <span className="text-[11px] font-mono text-zinc-400 block">{product.size}</span>
        </div>

        {/* Rating and Pricing */}
        <div className="flex items-end justify-between pt-1">
          {/* Stars */}
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
            <span className="text-[11px] font-mono text-zinc-500 font-semibold">{product.rating}</span>
            <span className="text-[10px] text-zinc-400 font-mono">({product.reviewsCount})</span>
          </div>

          {/* Pricing */}
          <div className="flex items-baseline gap-1.5">
            {product.originalPrice && (
              <span className="text-xs font-mono line-through text-zinc-400">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
            <span className="font-sans font-semibold text-sm text-zinc-900 dark:text-zinc-900">
              ${product.price.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
