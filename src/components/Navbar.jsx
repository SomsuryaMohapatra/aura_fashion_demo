/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  ChevronDown,
  X,
  Trash2,
  Sparkles,
  ArrowRight,
  Gift,
  CheckCircle,
  Clock
} from "lucide-react";
import { PRODUCTS, CATEGORIES } from "../data";

const TICKER_MESSAGES = [
  "✨ COMPLIMENTARY EXPRESS WORLDWIDE CORRESPONDING SHIPPING ON PURCHASES OVER ₹5,000",
  "👑 USE CODE 'AURA15' TO SAVE AN ADDITIONAL 15% ON THE NEW L'AUTRE COLLECTION",
  "🖤 MEMBER BENEFIT: 30-DAY BESPOKE RE-SHAPING & LIFETIME DRY CLEANING WARRANTY"
];

export default function Navbar({
  cartItems,
  wishlist,
  onRemoveFromCart,
  onUpdateCartQty,
  onRemoveFromWishlist,
  onAddToCart,
  onOpenQuickView,
}) {
  // Navigation states
  const [tickerIndex, setTickerIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [activeMegaMenu, setActiveMegaMenu] = useState(null);

  // Lateral Drawer States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Coupon Engine States
  const [promoCode, setPromoCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(null);
  const [promoError, setPromoError] = useState("");
  const [giftWrapping, setGiftWrapping] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  // Rotates high-value ticker messages
  useEffect(() => {
    const timer = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % TICKER_MESSAGES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Handle Search Queries
  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const q = searchQuery.toLowerCase();
      const filtered = PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
      setSearchResults(filtered.slice(0, 5));
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  // Compute Cart Summaries
  const cartSubtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const cartItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const discountMultiplier = appliedDiscount ? (100 - appliedDiscount.percent) / 100 : 1;
  const wrapFee = giftWrapping ? 150 : 0;
  const grandTotal = Math.round(cartSubtotal * discountMultiplier) + wrapFee;

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === "AURA15") {
      setAppliedDiscount({ code: "AURA15", percent: 15 });
      setPromoError("");
    } else {
      setPromoError("Invalid promotional code.");
    }
  };

  const handleSimulateCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutComplete(true);
      setTimeout(() => {
        setCheckoutComplete(false);
        setIsCartOpen(false);
        // Normally, clear cart items, but this is a premium simulation!
      }, 3000);
    }, 2000);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-xs" id="main-header">
      {/* Announcement Rotating Ribbon */}
      <div className="bg-black text-white text-[10px] md:text-[11px] font-display font-medium tracking-widest py-2.5 px-4 overflow-hidden relative h-10 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={tickerIndex}
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -15, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center truncate max-w-5xl px-4"
          >
            {TICKER_MESSAGES[tickerIndex]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Main Premium Navbar Layout */}
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand/Logo Column */}
          <div className="flex items-center gap-10">
            <a
              href="#"
              className="font-display text-2xl font-extrabold tracking-[0.12em] text-gray-950 shrink-0 select-none flex items-center gap-0.5 cursor-pointer"
            >
              AURA<span className="text-gold-400 font-black">.</span>
            </a>

            {/* Desktop Navigation Link Block with Mega Menus */}
            <nav className="hidden lg:flex items-center gap-8 text-[12px] font-display font-bold tracking-widest text-gray-600 uppercase">
              {CATEGORIES.map((cat) => (
                <div
                  key={cat.id}
                  onMouseEnter={() => setActiveMegaMenu(cat.name)}
                  onMouseLeave={() => setActiveMegaMenu(null)}
                  className="relative py-5 cursor-pointer hover:text-black transition-colors"
                >
                  <span className="flex items-center gap-1">
                    {cat.name}
                    <ChevronDown className="w-3.5 h-3.5 opacity-60 group-hover:rotate-180 transition-transform" />
                  </span>

                  {/* Elegant Mega Menu Dropdown */}
                  <AnimatePresence>
                    {activeMegaMenu === cat.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 12 }}
                        transition={{ duration: 0.15 }}
                        className="fixed left-0 right-0 top-[104px] bg-white border-y border-gray-100 shadow-xl z-50 p-8 grid grid-cols-4 gap-8 mx-auto max-w-7xl"
                      >
                        <div className="col-span-1 rounded-xl bg-gray-50 p-6 flex flex-col justify-between border border-gray-100">
                          <div>
                            <span className="text-[10px] text-gold-400 font-extrabold tracking-widest block mb-2">
                              {cat.tagline.toUpperCase()}
                            </span>
                            <h4 className="text-xl font-display font-bold text-gray-900 mb-1">
                              {cat.name} Curates
                            </h4>
                            <p className="text-xs text-gray-500 font-sans tracking-normal font-normal">
                              Explore limited-run fashion items tailored individually in premium European and Tokyo labs.
                            </p>
                          </div>
                          <span className="text-[11px] font-semibold text-black flex items-center gap-1 group mt-4">
                            Shop Collections <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                          </span>
                        </div>

                        <div className="col-span-2 grid grid-cols-2 gap-4">
                          <div>
                            <h5 className="text-[10px] text-gray-400 font-extrabold tracking-widest mb-3 uppercase">
                              Curated Apparel
                            </h5>
                            <ul className="space-y-2 text-xs font-sans font-medium text-gray-700 normal-case tracking-normal">
                              <li className="hover:text-black transition-colors">
                                <a href="#products">Hand Loomed Trenches</a>
                              </li>
                              <li className="hover:text-black transition-colors">
                                <a href="#products">Architectural Knit Tops</a>
                              </li>
                              <li className="hover:text-black transition-colors">
                                <a href="#products">Super-merino Sweaters</a>
                              </li>
                              <li className="hover:text-black transition-colors">
                                <a href="#products">Relaxed-tier Linen Tops</a>
                              </li>
                            </ul>
                          </div>

                          <div>
                            <h5 className="text-[10px] text-gray-400 font-extrabold tracking-widest mb-3 uppercase">
                              Limited Edition Craft
                            </h5>
                            <ul className="space-y-2 text-xs font-sans font-medium text-gray-700 normal-case tracking-normal">
                              <li className="hover:text-black transition-colors">
                                <a href="#products">Double-Faced Cashmere Edition</a>
                              </li>
                              <li className="hover:text-black transition-colors">
                                <a href="#products">Authentic Bouclé Tweed Jackets</a>
                              </li>
                              <li className="hover:text-black transition-colors">
                                <a href="#products">Asymmetric Silk Draped Outfits</a>
                              </li>
                              <li className="hover:text-black transition-colors">
                                <a href="#products">Hand-woven Premium Linen Coats</a>
                              </li>
                            </ul>
                          </div>
                        </div>

                        <div className="col-span-1 relative rounded-xl overflow-hidden group h-[180px]">
                          <img
                            src={cat.imageUrl}
                            alt={cat.name}
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-5 flex flex-col justify-end">
                            <span className="text-white text-[11px] font-black tracking-widest mb-0.5">
                              {cat.name.toUpperCase()} EDIT
                            </span>
                            <span className="text-gray-300 text-[10px] font-sans normal-case tracking-normal font-normal">
                              {cat.itemCount} available
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>
          </div>

          {/* Search bar & utility actions */}
          <div className="flex items-center gap-4 flex-1 max-w-lg justify-end">
            {/* Expanded Search Bar */}
            <div className="relative w-full max-w-[260px] md:max-w-xs group">
              <div className="flex items-center gap-2 border border-gray-200 rounded-full px-3.5 py-1.5 bg-gray-50/70 focus-within:bg-white focus-within:border-black focus-within:ring-1 focus-within:ring-black transition-all">
                <Search className="w-4 h-4 text-gray-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Search collections..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                  className="bg-transparent border-none outline-hidden w-full text-xs text-gray-800 placeholder-gray-400 font-sans font-medium"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery("")} className="cursor-pointer">
                    <X className="w-3.5 h-3.5 text-gray-400 hover:text-black" />
                  </button>
                )}
              </div>

              {/* Search Result Dropdown Overlay */}
              <AnimatePresence>
                {isSearchFocused && searchQuery.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 top-11 w-[320px] bg-white border border-gray-100 shadow-2xl rounded-xl p-3 z-50 flex flex-col gap-2 max-h-[400px] overflow-y-auto"
                  >
                    <span className="text-[10px] text-gray-400 font-extrabold tracking-widest uppercase px-2 mb-1">
                      MATCHING PIECES ({searchResults.length})
                    </span>

                    {searchResults.length === 0 ? (
                      <div className="p-4 text-center text-xs text-gray-500 font-sans">
                        No products match your terms. Try searching "Linen", "Suit" or "Knit".
                      </div>
                    ) : (
                      searchResults.map((product) => (
                        <div
                          key={product.id}
                          onClick={() => onOpenQuickView(product)}
                          className="flex items-center gap-3 p-1.5 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                        >
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-10 h-10 object-cover rounded-md bg-gray-50"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex-1 min-w-0">
                            <h6 className="text-xs font-semibold text-gray-900 truncate">
                              {product.name}
                            </h6>
                            <p className="text-[10px] text-gray-400 truncate">
                              {product.subtitle}
                            </p>
                          </div>
                          <span className="text-xs font-display font-medium shrink-0">
                            ₹{product.price.toLocaleString("en-IN")}
                          </span>
                        </div>
                      ))
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Wishlist Button with Indicator dot */}
            <button
              onClick={() => setIsWishlistOpen(true)}
              className="relative p-2 text-gray-700 hover:text-rose-500 transition-colors cursor-pointer"
              aria-label="Wishlist"
            >
              <Heart className="w-5.5 h-5.5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-white" />
              )}
            </button>

            {/* Shopping Bag Button with count badge */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-gray-700 hover:text-black transition-colors cursor-pointer"
              aria-label="Cart"
            >
              <ShoppingBag className="w-5.5 h-5.5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gold-400 text-white text-[9px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>

            {/* Profile Avatar Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="p-2 text-gray-700 hover:text-black transition-colors cursor-pointer"
                aria-label="Profile"
              >
                <User className="w-5.5 h-5.5" />
              </button>

              <AnimatePresence>
                {isProfileOpen && (
                  <>
                    {/* Backdrop for close */}
                    <div className="fixed inset-0 z-40" onClick={() => setIsProfileOpen(false)} />

                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: 10 }}
                      className="absolute right-0 mt-2.5 w-[240px] bg-white border border-gray-100 shadow-2xl rounded-xl p-4 z-50 flex flex-col gap-3"
                    >
                      <div className="border-b border-gray-100 pb-3">
                        <h6 className="text-xs font-semibold text-gray-900">Som Mohapatra</h6>
                        <p className="text-[10px] text-gray-400">som.mohapatra@aura.com</p>
                      </div>

                      <ul className="space-y-1.5 text-xs text-gray-600 font-sans font-medium">
                        <li className="hover:text-black cursor-pointer py-1">My Wardrobe / Orders</li>
                        <li className="hover:text-black cursor-pointer py-1">Saved Measurements</li>
                        <li className="hover:text-black cursor-pointer py-1">Personal Stylist Chat</li>
                        <li className="hover:text-black cursor-pointer py-1">Aura Club Benefits</li>
                      </ul>

                      <button className="w-full text-center py-2 text-xs font-bold font-display text-white bg-black hover:bg-neutral-900 rounded-lg cursor-pointer">
                        LOGOUT
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* WISHLIST SIDE DRAWER PANEL */}
      <AnimatePresence>
        {isWishlistOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden" id="wishlist-drawer">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsWishlistOpen(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-xs"
            />

            <div className="absolute inset-y-0 right-0 max-w-full flex">
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "tween", duration: 0.3 }}
                className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between"
              >
                {/* Header */}
                <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
                    <h3 className="font-display font-bold text-lg text-gray-900">
                      My Wishlist ({wishlist.length})
                    </h3>
                  </div>
                  <button
                    onClick={() => setIsWishlistOpen(false)}
                    className="p-2 cursor-pointer hover:bg-gray-50 rounded-full"
                  >
                    <X className="w-5 h-5 text-gray-500 hover:text-black" />
                  </button>
                </div>

                {/* Items List */}
                <div className="flex-1 overflow-y-auto p-6 space-y-5">
                  {wishlist.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center py-10">
                      <Heart className="w-12 h-12 text-gray-300 mb-4 stroke-[1.5]" />
                      <h4 className="font-display font-semibold text-gray-800 mb-1">
                        Your luxury wishlist is empty
                      </h4>
                      <p className="text-xs text-gray-400 font-sans max-w-xs">
                        Browse our summer and street collection matrices to assemble your custom curation.
                      </p>
                      <button
                        onClick={() => setIsWishlistOpen(false)}
                        className="mt-6 bg-black text-white px-5 py-2.5 rounded-lg text-xs font-display font-semibold tracking-widest uppercase hover:bg-gray-800 cursor-pointer"
                      >
                        Browse Edits
                      </button>
                    </div>
                  ) : (
                    wishlist.map((item) => (
                      <div
                        key={item.id}
                        className="flex gap-4 p-4 rounded-xl border border-gray-100 hover:shadow-md transition-shadow group relative"
                      >
                        <button
                          onClick={() => onRemoveFromWishlist(item.id)}
                          className="absolute -top-1.5 -right-1.5 bg-white border border-gray-100 text-gray-400 hover:text-rose-500 shadow-xs p-1 rounded-full cursor-pointer"
                          title="Remove from wishlist"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>

                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          onClick={() => {
                            setIsWishlistOpen(false);
                            onOpenQuickView(item);
                          }}
                          className="w-16 h-20 object-cover rounded-lg bg-gray-50 shrink-0 cursor-pointer"
                          referrerPolicy="no-referrer"
                        />

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <h5
                              onClick={() => {
                                setIsWishlistOpen(false);
                                onOpenQuickView(item);
                              }}
                              className="text-sm font-semibold truncate text-gray-900 cursor-pointer hover:underline"
                            >
                              {item.name}
                            </h5>
                            <span className="text-[10px] text-gray-400 uppercase font-sans tracking-wide">
                              {item.category} COLLECTION
                            </span>
                            <div className="flex items-baseline gap-2 mt-1">
                              <span className="text-sm font-bold font-display text-gray-900">
                                ₹{item.price.toLocaleString("en-IN")}
                              </span>
                              <span className="text-xs text-gray-400 line-through">
                                ₹{item.originalPrice.toLocaleString("en-IN")}
                              </span>
                            </div>
                          </div>

                          <button
                            onClick={() => {
                              onAddToCart(
                                item,
                                item.sizes[0] || "M",
                                item.colors[0] || { name: "Default", hex: "#00" },
                                1
                              );
                            }}
                            className="text-[10px] font-display font-bold text-black border-b border-black w-fit hover:text-gold-400 hover:border-gold-400 pb-0.5 mt-2 flex items-center gap-1 cursor-pointer"
                          >
                            Add to Bag <ShoppingBag className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Footer buttons */}
                <div className="p-6 border-t border-gray-100 bg-gray-50/50">
                  <button
                    onClick={() => setIsWishlistOpen(false)}
                    className="w-full text-center py-3 bg-black text-white hover:bg-neutral-900 rounded-lg text-xs font-display font-semibold tracking-widest uppercase cursor-pointer"
                  >
                    CONTINUE STUDYING DESIGNS
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </  AnimatePresence>

      {/* SHOPPING BAG CART SIDE DRAWER PANEL */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden" id="cart-drawer">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-xs"
            />

            <div className="absolute inset-y-0 right-0 max-w-full flex">
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "tween", duration: 0.3 }}
                className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between"
              >
                {/* Header */}
                <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-gray-900" />
                    <h3 className="font-display font-bold text-lg text-gray-900">
                      My Shopping Bag ({cartItemCount})
                    </h3>
                  </div>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="p-2 cursor-pointer hover:bg-gray-50 rounded-full"
                  >
                    <X className="w-5 h-5 text-gray-500 hover:text-black" />
                  </button>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  {checkoutComplete ? (
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="flex flex-col items-center justify-center h-full text-center py-8"
                    >
                      <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 mb-4 shadow-lg border border-emerald-100">
                        <CheckCircle className="w-8 h-8" />
                      </div>
                      <h4 className="font-display font-bold text-lg text-gray-900 mb-1">
                        Order Placed Seamlessly!
                      </h4>
                      <p className="text-xs text-gray-500 font-sans max-w-xs leading-relaxed">
                        A confirmation SMS and premium digital receipt have been dispatched. Your bespoke luxury package is entering preparation.
                      </p>
                      <div className="mt-6 flex flex-col items-center gap-2 bg-gray-50 p-4 rounded-xl border border-gray-150 w-full">
                        <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider block">
                          ESTIMATED SAME-DAY DELIVERY
                        </span>
                        <div className="flex items-center gap-1.5 text-xs text-gray-800 font-semibold font-display">
                          <Clock className="w-4 h-4 text-gold-400" />
                          <span>Within 4 Hours (Metropolitan Elite Cities)</span>
                        </div>
                      </div>
                    </motion.div>
                  ) : cartItems.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center py-10">
                      <ShoppingBag className="w-12 h-12 text-gray-300 mb-4 stroke-[1.5]" />
                      <h4 className="font-display font-semibold text-gray-800 mb-1">
                        Your shopping bag is empty
                      </h4>
                      <p className="text-xs text-gray-400 font-sans max-w-xs">
                        Add curated garments to test our rapid delivery funnel.
                      </p>
                      <button
                        onClick={() => setIsCartOpen(false)}
                        className="mt-6 bg-black text-white px-5 py-2.5 rounded-lg text-xs font-display font-semibold tracking-widest uppercase hover:bg-gray-800 cursor-pointer"
                      >
                        Shop New Season
                      </button>
                    </div>
                  ) : (
                    <>
                      {/* Products Listing */}
                      <div className="space-y-4">
                        {cartItems.map((item) => (
                          <div
                            key={`${item.product.id}-${item.selectedSize}-${item.selectedColor.hex}`}
                            className="flex gap-4 p-3 rounded-xl border border-gray-100 group relative"
                          >
                            <img
                              src={item.product.imageUrl}
                              alt={item.product.name}
                              className="w-14 h-18 object-cover rounded-lg bg-gray-50 shrink-0"
                              referrerPolicy="no-referrer"
                            />

                            <div className="flex-1 min-w-0 flex flex-col justify-between">
                              <div>
                                <div className="flex justify-between items-start gap-2">
                                  <h5 className="text-xs font-bold truncate text-gray-900 block">
                                    {item.product.name}
                                  </h5>
                                  <button
                                    onClick={() =>
                                      onRemoveFromCart(
                                        item.product.id,
                                        item.selectedSize,
                                        item.selectedColor.hex
                                      )
                                    }
                                    className="text-gray-400 hover:text-rose-500 transition-colors shrink-0 cursor-pointer"
                                    title="Delete product"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                                <div className="flex flex-wrap gap-x-2 gap-y-0.5 text-[10px] text-gray-400 font-sans mt-0.5">
                                  <span>Size: <strong className="text-gray-700">{item.selectedSize}</strong></span>
                                  <span>Color: <strong className="text-gray-700">{item.selectedColor.name}</strong></span>
                                </div>
                              </div>

                              <div className="flex justify-between items-center mt-2">
                                {/* Qty changer */}
                                <div className="flex items-center border border-gray-200 rounded-md bg-gray-50/50 scale-90 -translate-x-1">
                                  <button
                                    onClick={() =>
                                      onUpdateCartQty(
                                        item.product.id,
                                        item.selectedSize,
                                        item.selectedColor.hex,
                                        Math.max(1, item.quantity - 1)
                                      )
                                    }
                                    className="px-2 py-0.5 text-gray-500 hover:text-black font-semibold text-xs cursor-pointer"
                                  >
                                    -
                                  </button>
                                  <span className="px-2 py-0.5 text-gray-800 text-[11px] font-bold">
                                    {item.quantity}
                                  </span>
                                  <button
                                    onClick={() =>
                                      onUpdateCartQty(
                                        item.product.id,
                                        item.selectedSize,
                                        item.selectedColor.hex,
                                        item.quantity + 1
                                      )
                                    }
                                    className="px-2 py-0.5 text-gray-500 hover:text-black font-semibold text-xs cursor-pointer"
                                  >
                                    +
                                  </button>
                                </div>

                                <span className="text-xs font-display font-semibold text-gray-900">
                                  ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Premium Gift Wrapper option */}
                      <div className="border border-gold-100 bg-gold-50 p-4 rounded-xl flex gap-3 select-none">
                        <Gift className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h5 className="text-xs font-bold text-gray-800 font-display">Bespoke Silk Wrapping</h5>
                            <input
                              type="checkbox"
                              checked={giftWrapping}
                              onChange={(e) => setGiftWrapping(e.target.checked)}
                              className="accent-black h-4 w-4 rounded-sm border-gray-300 text-black cursor-pointer"
                              id="gift-wrapping-checkbox"
                            />
                          </div>
                          <p className="text-[10px] text-gray-500 font-sans leading-normal mt-0.5">
                            Packaged in premium textured cardboard, signature perfume mist spray, luxury ribbon and personalized printed letter. (+₹150)
                          </p>
                        </div>
                      </div>

                      {/* Promo Codes */}
                      <div className="border-t border-gray-100 pt-5">
                        <span className="text-[10px] text-gray-400 font-extrabold tracking-widest block mb-2 uppercase">
                          ENTER PROMOTIONAL COUPON
                        </span>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Try AURA15"
                            value={promoCode}
                            onChange={(e) => setPromoCode(e.target.value)}
                            className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-xs font-sans focus:border-black focus:outline-hidden"
                          />
                          <button
                            onClick={handleApplyPromo}
                            className="px-4 py-2 bg-black text-white text-xs font-display font-semibold rounded-lg hover:bg-neutral-900 tracking-widest cursor-pointer"
                          >
                            APPLY
                          </button>
                        </div>
                        {appliedDiscount && (
                          <div className="mt-2 text-xs flex items-center gap-1.5 text-emerald-600 font-medium">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Discount AURA15 applied! (15% savings saved)</span>
                          </div>
                        )}
                        {promoError && (
                          <div className="mt-2 text-xs text-rose-500 font-sans">
                            {promoError}
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>

                {/* Subtotals & Final CTA */}
                {!checkoutComplete && cartItems.length > 0 && (
                  <div className="p-6 border-t border-gray-100 bg-gray-50">
                    <div className="space-y-2.5 text-xs font-sans text-gray-650 mb-5">
                      <div className="flex justify-between">
                        <span>Original Bag Subtotal</span>
                        <span className="text-gray-900 font-medium">
                          ₹{cartSubtotal.toLocaleString("en-IN")}
                        </span>
                      </div>

                      {appliedDiscount && (
                        <div className="flex justify-between text-emerald-600 font-medium">
                          <span>AURA15 Promotional Discount (15%)</span>
                          <span>
                            -₹{Math.round(cartSubtotal * 0.15).toLocaleString("en-IN")}
                          </span>
                        </div>
                      )}

                      {giftWrapping && (
                        <div className="flex justify-between">
                          <span>Premium Gift wrap fee</span>
                          <span className="text-gray-900 font-medium">₹150</span>
                        </div>
                      )}

                      <div className="flex justify-between">
                        <span>Elite Express Delivery</span>
                        <span className="text-emerald-600 font-extrabold tracking-widest uppercase">FREE</span>
                      </div>

                      <div className="border-t border-gray-200 my-2 pt-2 flex justify-between text-base font-display font-extrabold text-gray-900">
                        <span>Estimated Total</span>
                        <span>₹{grandTotal.toLocaleString("en-IN")}</span>
                      </div>
                    </div>

                    <button
                      disabled={isCheckingOut}
                      onClick={handleSimulateCheckout}
                      className="w-full text-center py-4 bg-black hover:bg-neutral-900 text-white font-display text-xs font-extrabold tracking-widest uppercase rounded-lg flex items-center justify-center gap-2 shadow-xl transition-all cursor-pointer disabled:bg-gray-400"
                    >
                      {isCheckingOut ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>CONTACTING PAYMENTS NETWORK...</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" />
                          <span>CHECKOUT WITH SECURE PORTAL</span>
                        </>
                      )}
                    </button>
                    <p className="text-[10px] text-gray-400 text-center mt-3 font-sans leading-normal">
                      By proceeding, you agree to Aura Terms of Craft & bespoke delivery parameters. Same-day deliveries apply.
                    </p>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
