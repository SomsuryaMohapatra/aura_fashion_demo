/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Quote, Sparkles, ChevronLeft, ChevronRight, Tag } from "lucide-react";
import { LOOKBOOKS } from "../data";

export default function LookbookSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeLook = LOOKBOOKS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? LOOKBOOKS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % LOOKBOOKS.length);
  };

  return (
    <section className="py-24 bg-[#0a0a0b] text-white border-y border-white/5 relative overflow-hidden" id="lookbook">
      {/* Absolute floating ambient backgrounds */}
      <div className="absolute top-1/2 left-1/4 w-80 h-80 rounded-full bg-gold-400/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Ticker subtitle */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-1.5 text-gold-400 font-extrabold text-[10px] md:text-xs tracking-[0.3em] uppercase mb-3">
            <Sparkles className="w-4 h-4 text-gold-300 stroke-1" />
            <span>FASHION STORYTELLING</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4.5xl font-extrabold tracking-tight">
            The Digital Lookbook Series
          </h2>
        </div>

        {/* Dynamic Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Image with parallax slide - occupies 7 cols */}
          <div className="col-span-1 lg:col-span-7 relative h-[380px] sm:h-[485px] rounded-2xl overflow-hidden group border border-white/5">
            <AnimatePresence mode="wait">
              <motion.img
                key={`look-img-${activeLook.id}`}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 0.85, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.8 }}
                src={activeLook.imageUrl}
                alt={activeLook.title}
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent pointer-events-none" />

            {/* Slider triggers */}
            <div className="absolute bottom-6 right-6 z-20 flex gap-2">
              <button
                onClick={handlePrev}
                className="p-3 border border-white/20 bg-black/40 hover:bg-black/80 hover:border-white/50 text-white rounded-full transition-all cursor-pointer"
                aria-label="Previous lookbook slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="p-3 border border-white/20 bg-black/40 hover:bg-black/80 hover:border-white/50 text-white rounded-full transition-all cursor-pointer"
                aria-label="Next lookbook slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Narrative with quote - occupies 5 cols */}
          <div className="col-span-1 lg:col-span-5 flex flex-col justify-center text-left">
            <span className="text-[10px] text-gold-300 font-extrabold tracking-widest block mb-1">
              {activeLook.subtitle}
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={`look-text-${activeLook.id}`}
                initial={{ opacity: 0, x: 25 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                transition={{ duration: 0.5 }}
              >
                <h3 className="font-display text-2.5xl sm:text-4xl font-extrabold text-white mt-1 mb-6">
                  {activeLook.title}
                </h3>

                {/* Big luxury Quote block */}
                <div className="relative pl-6 border-l-2 border-gold-400 mb-8 mt-4 font-serif text-base sm:text-lg italic text-[#d4d4db] leading-relaxed">
                  <Quote className="absolute top-0 -left-1 w-8 h-8 text-gold-400/10 -translate-x-full rotate-180" />
                  <p className="relative z-10">"{activeLook.quote}"</p>
                  <span className="text-xs font-sans tracking-wide text-gray-500 font-medium block mt-3 uppercase">
                    — {activeLook.designer}
                  </span>
                </div>

                {/* Style tags */}
                <div className="flex flex-wrap gap-2.5 mb-6">
                  {activeLook.tags.map((tag) => (
                    <div
                      key={tag}
                      className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-[10px] font-sans tracking-wide text-gray-300"
                    >
                      <Tag className="w-3 h-3 text-gold-400" />
                      <span>{tag}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <a
              href="#products"
              className="mt-4 bg-white hover:bg-neutral-150 text-black font-display text-xs font-extrabold tracking-widest uppercase py-3.5 px-6 rounded-lg w-fit transition-colors text-center"
            >
              Shop Curated Apparel
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
