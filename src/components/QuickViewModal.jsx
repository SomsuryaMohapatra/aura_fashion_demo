/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Star, ShoppingBag, Heart, Check, RotateCcw, ShieldCheck, Truck } from "lucide-react";

export default function QuickViewModal({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}) {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "M");
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0] || { name: "Default", hex: "#000000" }
  );
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    onAddToCart(product, selectedSize, selectedColor, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          key="backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-xs"
          id="modal-backdrop"
        />

        {/* Modal Content */}
        <motion.div
          key="content"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 350 }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl z-10 flex flex-col md:flex-row"
          id="modal-container"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-gray-800 shadow-md transition-all duration-200"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left: Product Images */}
          <div className="w-full md:w-1/2 relative bg-gray-50 flex items-center justify-center p-6 md:p-12 border-b md:border-b-0 md:border-r border-gray-100 min-h-[350px] md:min-h-[500px]">
            {product.badge && (
              <span className="absolute top-6 left-6 px-3 py-1 bg-black text-white font-display text-[10px] tracking-widest uppercase font-semibold rounded">
                {product.badge}
              </span>
            )}
            <div className="relative group w-full h-full flex justify-center items-center overflow-hidden rounded-xl">
              <img
                src={product.imageUrl}
                alt={product.name}
                loading="lazy"
                className="max-h-[400px] object-cover rounded-xl transition-all duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Right: Technical Curations */}
          <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between">
            <div>
              {/* Product Category and Rating */}
              <div className="flex items-center justify-between mb-2">
                <span className="font-display text-xs tracking-wider uppercase text-gold-400 font-bold">
                  {product.category} COLLECTION
                </span>
                <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded text-amber-600 text-xs font-medium">
                  <Star className="w-3.5 h-3.5 fill-amber-500 stroke-amber-500" />
                  <span>{product.rating}</span>
                  <span className="text-gray-400">({product.reviewCount})</span>
                </div>
              </div>

              {/* Product Titles */}
              <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-900 mb-1">
                {product.name}
              </h2>
              <p className="font-sans text-sm text-gray-500 mb-4">{product.subtitle}</p>

              {/* Pricing Grid */}
              <div className="flex items-baseline gap-3 mb-6 bg-gray-50/70 p-3 rounded-lg border border-gray-100">
                <span className="font-display text-2xl font-bold text-gray-900">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
                <span className="font-sans text-sm text-gray-400 line-through">
                  ₹{product.originalPrice.toLocaleString("en-IN")}
                </span>
                <span className="font-display text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                  {product.discount}% OFF
                </span>
              </div>

              {/* Description */}
              <p className="font-sans text-sm text-gray-600 leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Size Selector */}
              <div className="mb-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-display text-xs tracking-widest font-bold text-gray-900 uppercase">
                    SELECT SIZE
                  </span>
                  <button className="text-[11px] font-sans font-medium text-gold-400 hover:underline">
                    View Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[42px] h-[40px] border flex items-center justify-center font-display text-xs font-semibold rounded-md transition-all duration-200 ${
                        selectedSize === size
                          ? "border-black bg-black text-white"
                          : "border-gray-200 hover:border-gray-400 text-gray-700 bg-white"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Swatch Selector */}
              <div className="mb-6">
                <span className="font-display text-xs tracking-widest font-bold text-gray-900 uppercase block mb-2">
                  COLORWAY: <span className="text-gray-500 font-normal">{selectedColor.name}</span>
                </span>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color)}
                      style={{ backgroundColor: color.hex }}
                      className={`w-8 h-8 rounded-full border flex items-center justify-center shadow-xs transition-all duration-200 cursor-pointer ${
                        selectedColor.name === color.name
                          ? "ring-2 ring-black ring-offset-2 scale-105"
                          : "hover:scale-105"
                      }`}
                      title={color.name}
                    >
                      {selectedColor.name === color.name && (
                        <Check
                          className={`w-4 h-4 ${
                            color.hex.toLowerCase() === "#ffffff" ? "text-black" : "text-white"
                          }`}
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Highlights Checklist */}
              <div className="mb-6 border-t border-gray-100 pt-5">
                <span className="font-display text-xs tracking-widest font-bold text-gray-900 uppercase block mb-3">
                  SPECIFICATIONS & CRAFT
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-600 font-sans">
                  {product.highlights.map((h, idx) => (
                    <li key={idx} className="flex gap-2 items-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-400 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Shopping Controls */}
            <div className="border-t border-gray-100 pt-5 mt-auto">
              <div className="flex gap-4 items-center">
                {/* Quantity Incrementor */}
                <div className="flex border border-gray-200 rounded-lg bg-gray-50">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-gray-600 hover:text-black font-semibold text-sm cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 text-gray-900 font-semibold text-sm self-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 text-gray-600 hover:text-black font-semibold text-sm cursor-pointer"
                  >
                    +
                  </button>
                </div>

                {/* Add to Cart button */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-black hover:bg-neutral-900 text-white font-display text-xs font-semibold tracking-widest uppercase py-3.5 px-6 rounded-lg flex items-center justify-center gap-2 shadow-lg transition-all duration-200 cursor-pointer"
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>BAG ADDED!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>ADD TO BAG</span>
                    </>
                  )}
                </button>

                {/* Wishlist Heart toggle */}
                <button
                  onClick={() => onToggleWishlist(product)}
                  className={`p-3.5 rounded-lg border transition-all duration-200 flex items-center justify-center cursor-pointer ${
                    isWishlisted
                      ? "border-rose-200 bg-rose-50 text-rose-500"
                      : "border-gray-200 hover:border-gray-400 text-gray-600 hover:text-black"
                  }`}
                  aria-label="Toggle wishlist"
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? "fill-current" : ""}`} />
                </button>
              </div>

              {/* Guarantees */}
              <div className="grid grid-cols-3 gap-2 mt-5 text-[10px] text-gray-500 font-sans dev-guarantees">
                <div className="flex gap-1.5 items-center justify-center bg-gray-50 py-2 rounded-md">
                  <Truck className="w-3.5 h-3.5 text-gold-400" />
                  <span>Free Express Delivery</span>
                </div>
                <div className="flex gap-1.5 items-center justify-center bg-gray-50 py-2 rounded-md">
                  <RotateCcw className="w-3.5 h-3.5 text-gold-400" />
                  <span>Easy 30-Day Exchange</span>
                </div>
                <div className="flex gap-1.5 items-center justify-center bg-gray-50 py-2 rounded-md">
                  <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
                  <span>Bespoke Hand Crafted</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
