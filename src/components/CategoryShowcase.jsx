/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "../data";

export default function CategoryShowcase({ onSelectCategory }) {
  return (
    <section className="py-24 bg-white" id="categories">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Title Block */}
        <div className="text-center md:text-left mb-16 flex flex-col md:flex-row items-start md:items-end justify-between gap-6 border-b border-gray-100 pb-10">
          <div>
            <span className="font-display text-[10px] md:text-xs font-extrabold tracking-[0.3em] text-gold-400 block mb-3">
              CURATED DIMENSIONS
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 leading-tight">
              An Atelier of Decent Styles
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 font-sans max-w-lg font-light leading-relaxed md:text-right">
            A deliberate collection of elegant women's apparel and minimalist menswear. Hand-loomed natural fibers, custom-tailored draping, and timeless designs created in collaboration with heritage workshops.
          </p>
        </div>

        {/* Categories Grid - Symmetrically designed for 2 main premium departments */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
          {CATEGORIES.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              onClick={() => onSelectCategory(cat.name)}
              className="group cursor-pointer flex flex-col h-full bg-cover relative overflow-hidden rounded-3xl border border-gray-150 shadow-xs hover:shadow-2xl transition-all duration-500 ease-out"
              style={{ minHeight: "440px" }}
            >
               {/* Card Image */}
              <div className="absolute inset-0 w-full h-full overflow-hidden">
                <img
                  src={cat.imageUrl}
                  alt={cat.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                {/* Custom Designer Vignette & Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c10]/95 via-[#0b0c10]/40 to-transparent transition-opacity duration-500 group-hover:opacity-95" />
              </div>

              {/* Card Content (Bottom Aligned with generous negative space) */}
              <div className="mt-auto p-8 sm:p-10 z-10 text-white flex flex-col h-full justify-end">
                <span className="text-[10px] text-gold-300 font-extrabold tracking-[0.25em] block mb-2 uppercase">
                  {cat.tagline}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight mb-4 flex items-center gap-2 group-hover:text-gold-200 transition-colors">
                  {cat.name}
                  <ArrowUpRight className="w-5 h-5 opacity-50 transform -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300" />
                </h3>
                
                <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-gray-300 font-sans tracking-wide">
                  <span>{cat.itemCount}</span>
                  <span className="text-gold-400/80 font-medium group-hover:text-gold-300 transition-colors">Explore Collection →</span>
                </div>
              </div>

              {/* Fine subtle gold accent border on hover */}
              <div className="absolute inset-0 border border-transparent group-hover:border-gold-400/20 rounded-3xl pointer-events-none transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
