/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, Eye, Heart, Check, ListFilter } from "lucide-react";
import { PRODUCTS } from "../data";

export default function ProductSection({
  onOpenQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlist,
  activeCategory,
  setActiveCategory,
}) {
  const [filterTab, setFilterTab] = useState("all");
  const [addingId, setAddingId] = useState(null);

  // Filter products by BOTH category selection and state criteria
  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCategory = activeCategory === "All" || p.category.toLowerCase() === activeCategory.toLowerCase();
    
    if (!matchesCategory) return false;
    
    if (filterTab === "new") return p.isNew;
    if (filterTab === "trending") return p.isTrending;
    if (filterTab === "featured") return p.isFeatured;
    return true;
  });

  const handleQuickAdd = (product, size) => {
    const defaultColor = product.colors[0] || { name: "Default", hex: "#000" };
    setAddingId(product.id + size);
    onAddToCart(product, size, defaultColor, 1);
    
    setTimeout(() => {
      setAddingId(null);
    }, 2000);
  };

  const isProductWishlisted = (id) => wishlist.some((p) => p.id === id);

  return (
    <section className="py-24 bg-white" id="products">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="font-display text-[10px] md:text-xs font-extrabold tracking-[0.25em] text-gold-400 block mb-2">
              THE PERMANENT ESSENTIALS
            </span>
            <span className="font-display text-xs text-gray-400 block mb-1">
              Active Category: <strong className="text-black font-semibold">{activeCategory.toUpperCase()}</strong>
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
              Curated Wardrobe Pieces
            </h2>
          </div>

          {/* Filtering Tabs Group (Women, Men) */}
          <div className="flex flex-wrap gap-2 text-xs font-sans font-semibold">
            {["All", "Women", "Men"].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full border transition-all duration-250 cursor-pointer tracking-wide font-display text-[11px] font-extrabold uppercase ${
                  activeCategory.toLowerCase() === cat.toLowerCase()
                    ? "border-gold-400 bg-gold-400 text-white shadow-md shadow-rose-100"
                    : "border-gray-200 hover:border-gray-400 text-gray-600 bg-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Curation type sub-selector (New, Trending, Featured) */}
        <div className="flex border-b border-gray-150 mb-10 pb-2 text-xs font-display font-black tracking-widest text-gray-400 uppercase gap-6 sm:gap-10">
          {[
            { id: "all", label: "ALL COLLECTIONS" },
            { id: "new", label: "JUST IN" },
            { id: "trending", label: "POPULAR NOW" },
            { id: "featured", label: "DESIGNER HIGHLIGHTS" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterTab(tab.id)}
              className={`pb-3 relative transition-colors cursor-pointer ${
                filterTab === tab.id ? "text-black font-extrabold" : "hover:text-gray-900"
              }`}
            >
              {tab.label}
              {filterTab === tab.id && (
                <motion.div
                  layoutId="activeCurationTab"
                  className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-gold-400"
                />
              )}
            </button>
          ))}
        </div>

        {/* Empty State visual */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-gray-150 rounded-2xl bg-gray-50/50">
            <ListFilter className="w-10 h-10 text-gray-300 mx-auto mb-4" />
            <h4 className="font-display font-semibold text-gray-800 mb-1">
              Empty curation coordinates
            </h4>
            <p className="text-sm text-gray-400 font-sans max-w-xs mx-auto leading-relaxed">
              No pieces match your selected combo. Switch category to "All" or browse "JUST IN".
            </p>
            <button
              onClick={() => {
                setActiveCategory("All");
                setFilterTab("all");
              }}
              className="mt-6 bg-black text-white px-5 py-2.5 rounded-lg text-xs font-display font-semibold tracking-widest uppercase hover:bg-gray-800 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          /* Products Grid Layout */
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => {
                const wishlisted = isProductWishlisted(product.id);
                return (
                  <motion.div
                    key={product.id}
                    layoutId={`prod-card-${product.id}`}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5 }}
                    className="group flex flex-col relative"
                  >
                    {/* Visual Card Image Wrap */}
                    <div className="aspect-[4/5] w-full rounded-2xl overflow-hidden bg-gray-50 relative border border-gray-100 mb-4 group/imghold">
                      {/* Hover Slide overlay tags */}
                      <div className="absolute top-3 left-3 z-20 flex flex-col gap-1.5 pointer-events-none">
                        {product.isNew && (
                          <span className="bg-white text-black text-[9px] font-extrabold tracking-widest px-2.5 py-1 rounded shadow-xs uppercase">
                            NEW
                          </span>
                        )}
                        {product.badge && (
                          <span className="bg-black text-white text-[9px] font-extrabold tracking-widest px-2.5 py-1 rounded shadow-xs uppercase">
                            {product.badge.slice(0, 16)}
                          </span>
                        )}
                      </div>

                      {/* Wishlist triggers */}
                      <button
                        onClick={() => onToggleWishlist(product)}
                        className="absolute top-3 right-3 z-20 p-2 rounded-full shadow-md bg-white hover:scale-105 transition-all text-gray-400 hover:text-rose-500 cursor-pointer border border-gray-50"
                        aria-label="Wishlist toggle"
                      >
                        <Heart
                          className={`w-4 h-4 transition-transform active:scale-110 ${
                            wishlisted ? "fill-current text-rose-500" : ""
                          }`}
                        />
                      </button>

                      {/* Photo swaps */}
                      <div
                        onClick={() => onOpenQuickView(product)}
                        className="absolute inset-0 w-full h-full cursor-pointer overflow-hidden pb-1 hover:brightness-95 transition-all duration-300"
                      >
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          loading="lazy"
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover/imghold:scale-104 group-hover/imghold:opacity-0"
                          referrerPolicy="no-referrer"
                        />
                        <img
                          src={product.hoverImageUrl}
                          alt={`${product.name} alternate view`}
                          loading="lazy"
                          className="absolute inset-0 w-full h-full object-cover opacity-0 transition-transform duration-700 ease-out group-hover/imghold:scale-104 group-hover/imghold:opacity-100"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Quick Sizing overlay panels on Desktop hover */}
                      <div className="absolute inset-x-3 bottom-3 z-20 opacity-0 transform translate-y-3 group-hover/imghold:opacity-100 group-hover/imghold:translate-y-0 transition-all duration-300">
                        <div className="bg-white/92 backdrop-blur-md rounded-xl p-3 border border-white/20 shadow-xl flex flex-col items-center">
                          <span className="text-[9px] text-[#81808a] font-extrabold tracking-widest uppercase mb-2">
                            QUICK SELECT BAG SIZE
                          </span>
                          <div className="flex flex-wrap gap-1.5 justify-center w-full">
                            {product.sizes.slice(0, 5).map((size) => {
                              const isThisAdding = addingId === product.id + size;
                              return (
                                <button
                                  key={size}
                                  disabled={isThisAdding}
                                  onClick={() => handleQuickAdd(product, size)}
                                  className={`h-7 px-2.5 min-w-[28px] border rounded text-[10px] font-bold font-display uppercase transition-colors cursor-pointer flex items-center justify-center gap-1 ${
                                    isThisAdding
                                      ? "bg-emerald-50 border-emerald-200 text-emerald-600"
                                      : "bg-white border-gray-150 hover:bg-black hover:text-white"
                                  }`}
                                >
                                  {isThisAdding ? <Check className="w-3 h-3" /> : size}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* Easy Quick View icon button */}
                      <button
                        onClick={() => onOpenQuickView(product)}
                        className="absolute inset-0 m-auto w-11 h-11 bg-white/92 border border-white/25 hover:bg-black hover:text-white text-gray-800 shadow-xl rounded-full flex items-center justify-center opacity-0 group-hover/imghold:opacity-100 scale-90 group-hover/imghold:scale-100 transition-all cursor-pointer z-10"
                        title="Display specifications"
                      >
                        <Eye className="w-4.5 h-4.5" />
                      </button>
                    </div>

                    {/* Informative Area */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        {/* Rating block & reviews */}
                        <div className="flex items-center gap-1.5 text-gray-400 text-[10px] sm:text-xs">
                          <div className="flex text-amber-400">
                            <Star className="w-3.5 h-3.5 fill-current" />
                          </div>
                          <span>{product.rating}</span>
                          <span className="opacity-60">({product.reviewCount})</span>
                        </div>

                        {/* Title descriptions */}
                        <h3 className="font-display text-sm font-bold text-gray-900 mt-1 truncate hover:underline cursor-pointer" onClick={() => onOpenQuickView(product)}>
                          {product.name}
                        </h3>
                        <p className="font-sans text-[11px] text-gray-400 truncate mt-0.5 font-light">
                          {product.subtitle}
                        </p>
                      </div>

                      {/* Price Grid */}
                      <div className="mt-3 border-t border-gray-100 pt-3 flex items-baseline justify-between">
                        <div className="flex items-baseline gap-2">
                          <span className="font-display text-sm sm:text-base font-extrabold text-gray-900">
                            ₹{product.price.toLocaleString("en-IN")}
                          </span>
                          <span className="font-sans text-[10px] sm:text-xs text-gray-400 line-through">
                            ₹{product.originalPrice.toLocaleString("en-IN")}
                          </span>
                        </div>
                        <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                          -{product.discount}%
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
