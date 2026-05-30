/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CategoryShowcase from "./components/CategoryShowcase";
import TrendingSection from "./components/TrendingSection";
import DealsSection from "./components/DealsSection";
import FeaturedCollections from "./components/FeaturedCollections";
import BrandMarquee from "./components/BrandMarquee";
import ProductSection from "./components/ProductSection";
import LookbookSection from "./components/LookbookSection";
import TrustBadges from "./components/TrustBadges";
import Reviews from "./components/Reviews";
import MobileApp from "./components/MobileApp";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import QuickViewModal from "./components/QuickViewModal";

export default function App() {
  // Global cart, wishlist, and quick-view modal selections
  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  // Controls current filter of the shop catalog, changeable from Category Showcase
  const [activeCategory, setActiveCategory] = useState("All");

  // Cart Handlers
  const handleAddToCart = (product, size, color, qty) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === size &&
          item.selectedColor.hex === color.hex
      );

      if (existingIdx > -1) {
        const copy = [...prev];
        copy[existingIdx] = {
          ...copy[existingIdx],
          quantity: copy[existingIdx].quantity + qty,
        };
        return copy;
      }

      return [...prev, { product, selectedSize: size, selectedColor: color, quantity: qty }];
    });
  };

  const handleRemoveFromCart = (id, size, colorHex) => {
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.product.id === id &&
            item.selectedSize === size &&
            item.selectedColor.hex === colorHex
          )
      )
    );
  };

  const handleUpdateCartQty = (id, size, colorHex, qty) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (
          item.product.id === id &&
          item.selectedSize === size &&
          item.selectedColor.hex === colorHex
        ) {
          return { ...item, quantity: qty };
        }
        return item;
      })
    );
  };

  // Wishlist Handlers
  const handleToggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const handleRemoveFromWishlist = (id) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  // Smooth Category Scrolling
  const handleSelectCategory = (category) => {
    setActiveCategory(category);
    
    // Smooth scrolling alignment
    setTimeout(() => {
      const element = document.getElementById("products");
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-gray-955 flex flex-col scroll-smooth">
      {/* Top Navbar */}
      <Navbar
        cartItems={cartItems}
        wishlist={wishlist}
        onRemoveFromCart={handleRemoveFromCart}
        onUpdateCartQty={handleUpdateCartQty}
        onRemoveFromWishlist={handleRemoveFromWishlist}
        onAddToCart={handleAddToCart}
        onOpenQuickView={setSelectedProduct}
      />

      <main className="flex-1">
        {/* Hero Section */}
        <Hero />

        {/* Categories Grid (with active scrolling selection hook) */}
        <CategoryShowcase onSelectCategory={handleSelectCategory} />

        {/* Trending Section */}
        <TrendingSection />

        {/* Deals/Discount Section */}
        <DealsSection />

        {/* Brand Marquee */}
        <BrandMarquee />

        {/* Active Product Grid / Shop segment */}
        <ProductSection
          wishlist={wishlist}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          onOpenQuickView={setSelectedProduct}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
        />

        {/* Featured Collections / Masonry Grid */}
        <FeaturedCollections onOpenQuickView={setSelectedProduct} />

        {/* Lookbook storytelling */}
        <LookbookSection />

        {/* Trust features & service cards */}
        <TrustBadges />

        {/* Verified User Reviews slider */}
        <Reviews />

        {/* CSS device mockup & App advantages */}
        <MobileApp />

        {/* Subscription newsletter */}
        <Newsletter />
      </main>

      {/* Structured Footer */}
      <Footer />

      {/* Quick View overlay Modal */}
      <QuickViewModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={selectedProduct ? wishlist.some((p) => p.id === selectedProduct.id) : false}
      />
    </div>
  );
}
