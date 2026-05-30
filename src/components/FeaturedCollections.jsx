/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Eye, ArrowUpRight } from "lucide-react";
import { PRODUCTS } from "../data";

export default function FeaturedCollections({ onOpenQuickView }) {
  // Map specific products to custom editorial layouts for a realistic masonry grid
  const TEXTURED_LAYOUTS = [
    {
      id: "layout-1",
      productId: "p-1", // Trench coat
      title: "The Silk & Linen Monologues",
      tag: "HIGH SUMMER EDITORIAL",
      aspect: "row-span-2 col-span-1",
      height: "h-[540px]",
      imageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800",
      productName: "Linen Trench Overcoat"
    },
    {
      id: "layout-2",
      productId: "p-3", // Tweed Blazer
      title: "Parisienne Bouclé",
      tag: "FRENCH TAILORING",
      aspect: "col-span-1 row-span-1",
      height: "h-[258px]",
      imageUrl: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800",
      productName: "Classic Bouclé Tweed Blazer"
    },
    {
      id: "layout-3",
      productId: "p-5", // Cashmere Shearling Coat
      title: "Sartorial Warmth",
      tag: "MERINO CASHMERE CAPSULE",
      aspect: "col-span-1 row-span-1",
      height: "h-[258px]",
      imageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800",
      productName: "Sartorial Cashmere Shearling Coat"
    },
    {
      id: "layout-4",
      productId: "p-7", // Silk Pleated Skirt
      title: "The Flowing Lines",
      tag: "SILK HEAT-PLEATED SHAPES",
      aspect: "col-span-1 lg:col-span-2 row-span-1",
      height: "h-[250px]",
      imageUrl: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&q=80&w=800",
      productName: "Silk-blend Pleated Midi Skirt"
    }
  ];

  const handleLaunchProduct = (prodId) => {
    const match = PRODUCTS.find((p) => p.id === prodId);
    if (match) {
      onOpenQuickView(match);
    }
  };

  return (
    <section className="py-24 bg-white" id="featured-collections">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Title Panel */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-display text-[10px] md:text-xs font-extrabold tracking-[0.25em] text-gold-400 block mb-3">
            THE LOOKBOOK MATRICES
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 mb-4">
            Curated Structural Form
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-sans font-light leading-relaxed">
            A celebration of silhouette consistency and structural geometry. Handpicked seasonal garments and luxury apparel presented as cohesive fashion styling narratives.
          </p>
        </div>

        {/* Masonry Grid Setup */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto">
          {TEXTURED_LAYOUTS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onClick={() => handleLaunchProduct(item.productId)}
              className={`${item.aspect} ${item.height} group cursor-pointer relative overflow-hidden rounded-2xl border border-gray-100 shadow-xs hover:shadow-2xl transition-all duration-300`}
            >
              {/* Image with zoom scale */}
              <div className="absolute inset-0 w-full h-full overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-104"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/5 z-10" />
              </div>

              {/* Grid content and triggers */}
              <div className="absolute inset-x-0 bottom-0 p-6 z-20 text-white flex flex-col h-full justify-between">
                {/* Floating header badges */}
                <div className="flex items-center justify-between w-full opacity-0 group-hover:opacity-100 -translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <span className="bg-white/12 border border-white/10 px-3 py-1 rounded-full text-[9px] font-extrabold tracking-widest text-gold-200">
                    {item.tag}
                  </span>
                  <div className="p-2 bg-white rounded-full text-black shadow-lg">
                    <Eye className="w-4 h-4" />
                  </div>
                </div>

                {/* Subtitle details */}
                <div className="mt-auto">
                  <span className="text-[9px] font-sans text-gray-300 italic tracking-wider block mb-1">
                    Featuring {item.productName}
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-white mb-2 group-hover:text-gold-200 transition-colors flex items-center gap-1.5">
                    {item.title} <ArrowUpRight className="w-4 h-4 shrink-0 opacity-40 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="text-[10px] sm:text-xs font-sans text-gray-400 font-light truncate">
                    Tap to trigger active studio sizing and specifications catalogue.
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
