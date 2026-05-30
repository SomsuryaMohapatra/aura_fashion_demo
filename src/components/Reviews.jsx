/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, ChevronLeft, ChevronRight, BadgeCheck } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeReview = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section className="py-24 bg-white" id="reviews">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Title Grid */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-display text-[10px] md:text-xs font-extrabold tracking-[0.25em] text-gold-400 block mb-2">
            CONCIERGE COMMUNICATIONS
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-950 mb-4">
            Testaments of Contentment
          </h2>
          <p className="text-xs sm:text-sm text-gray-505 font-sans font-light leading-relaxed">
            Our private wardrobing structures hold the confidence of creative directors and global stylists.
          </p>
        </div>

        {/* Testimonials Slider Body */}
        <div className="max-w-3xl mx-auto relative bg-[#fafafb] border border-gray-150 rounded-2xl p-8 sm:p-12 shadow-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={`review-${activeReview.id}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center text-center"
            >
              {/* Star rating component */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: activeReview.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-450 stroke-amber-400" />
                ))}
              </div>

              {/* Comment text */}
              <blockquote className="font-sans text-sm sm:text-base md:text-lg italic text-gray-700 leading-relaxed mb-6 font-normal">
                "{activeReview.comment}"
              </blockquote>

              {/* Author bio details */}
              <div className="flex items-center gap-3">
                <img
                  src={activeReview.avatarUrl}
                  alt={activeReview.name}
                  loading="lazy"
                  className="w-11 h-11 object-cover rounded-full bg-gray-200 border border-gold-200"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left">
                  <h4 className="font-display text-xs sm:text-sm font-extrabold text-gray-900 flex items-center gap-1">
                    {activeReview.name}
                    {activeReview.verified && (
                      <BadgeCheck className="w-4 h-4 text-emerald-500" title="Verified Bespoke Member" />
                    )}
                  </h4>
                  <p className="text-[10px] sm:text-xs text-gray-400 font-sans">{activeReview.role}</p>
                </div>
              </div>

              {/* Absolute dates */}
              <div className="mt-4 text-[9px] text-gray-300 font-sans">
                {activeReview.date}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Scrolling controls */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-2 sm:-px-6 pointer-events-none">
            <button
              onClick={handlePrev}
              className="p-2 sm:p-2.5 border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 hover:text-black rounded-full shadow-md pointer-events-auto cursor-pointer translate-x-2 sm:-translate-x-4 transition-all"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="p-2 sm:p-2.5 border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 hover:text-black rounded-full shadow-md pointer-events-auto cursor-pointer -translate-x-2 sm:translate-x-4 transition-all"
              aria-label="Next review"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
