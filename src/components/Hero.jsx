/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from "lucide-react";
import { HERO_SLIDES } from "../data";

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto changing promotional slides
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const activeSlide = HERO_SLIDES[currentSlide];

  return (
    <section className="relative w-full h-[620px] md:h-[720px] bg-neutral-900 overflow-hidden" id="hero-section">
      <AnimatePresence mode="wait">
        {/* Parallax Background Image */}
        <motion.div
          key={`bg-${activeSlide.id}`}
          initial={{ opacity: 0.4, scale: 1.08 }}
          animate={{ opacity: 0.85, scale: 1 }}
          exit={{ opacity: 0.4, scale: 1.05 }}
          transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
          className="absolute inset-0 w-full h-full"
        >
          {/* Custom black overlays for readability */}
          <div className="absolute inset-0 bg-neutral-950/45 z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent z-10" />
          <img
            src={activeSlide.imageUrl}
            alt={activeSlide.title}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </AnimatePresence>

      {/* Slide Info Grid */}
      <div className="absolute inset-0 z-20 flex items-center">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl text-white">
            <AnimatePresence mode="wait">
              <motion.div
                key={`content-${activeSlide.id}`}
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.12 } },
                  exit: { transition: { staggerChildren: 0.05, staggerDirection: -1 } }
                }}
              >
                {/* Subtitle Accent */}
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 15 },
                    visible: { opacity: 1, y: 0 },
                    exit: { opacity: 0, y: -10 }
                  }}
                  transition={{ duration: 0.6 }}
                  className="flex items-center gap-2 mb-3.5"
                >
                  <span className="h-0.5 w-6 bg-gold-400" />
                  <span className="font-display text-[10px] md:text-xs font-black tracking-[0.25em] text-gold-200">
                    {activeSlide.subtitle}
                  </span>
                  <div className="bg-gold-400 text-white border-none px-3 py-1 rounded-full flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-white fill-current animate-pulse" />
                    <span className="text-[9px] font-extrabold text-white tracking-widest">{activeSlide.highlightText}</span>
                  </div>
                </motion.div>

                {/* Animated Heading Title */}
                <motion.h1
                  variants={{
                    hidden: { opacity: 0, y: 25 },
                    visible: { opacity: 1, y: 0 },
                    exit: { opacity: 0, y: -15 }
                  }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-4xl sm:text-6xl lg:text-7.5xl font-extrabold tracking-tight mb-5 leading-none"
                >
                  {activeSlide.title}
                </motion.h1>

                {/* Animated Description Text */}
                <motion.p
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 },
                    exit: { opacity: 0, y: -10 }
                  }}
                  transition={{ duration: 0.8 }}
                  className="font-sans text-xs sm:text-sm md:text-base text-gray-300 mb-9 leading-relaxed font-light"
                >
                  {activeSlide.description}
                </motion.p>

                {/* Animated Glassmorphic CTA Buttons */}
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 },
                    exit: { opacity: 0, y: -10 }
                  }}
                  transition={{ duration: 0.8 }}
                  className="flex flex-wrap gap-4"
                >
                  <a
                    href="#categories"
                    className="group bg-white hover:bg-neutral-100 text-black font-display text-[10px] md:text-xs font-extrabold tracking-widest uppercase px-8 py-3.5 rounded-full flex items-center gap-2 shadow-xl transition-all duration-300 cursor-pointer"
                  >
                    <span>BROWSE COLLECTIONS</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </a>

                  <a
                    href="#products"
                    className="bg-transparent hover:bg-white/12 text-white border border-white/30 backdrop-blur-md px-8 py-3.5 rounded-full font-display text-[10px] md:text-xs font-semibold tracking-widest uppercase transition-all duration-300 cursor-pointer"
                  >
                    {activeSlide.ctaWomen}
                  </a>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Manual Sliding Left/Right Controls */}
      <div className="absolute bottom-10 right-6 md:right-12 z-30 flex items-center gap-2">
        <button
          onClick={handlePrev}
          className="p-3 rounded-full border border-white/20 hover:border-white/40 bg-zinc-950/20 hover:bg-zinc-950/40 text-white transition-all cursor-pointer shadow-lg"
          aria-label="Previous Slide & curation"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={handleNext}
          className="p-3 rounded-full border border-white/20 hover:border-white/40 bg-zinc-950/20 hover:bg-zinc-950/40 text-white transition-all cursor-pointer shadow-lg"
          aria-label="Next Slide & curation"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Bottom Progress Block Indicators */}
      <div className="absolute bottom-11 left-6 md:left-12 z-30 flex items-center gap-3">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            onClick={() => setCurrentSlide(idx)}
            className="group py-2 px-1 cursor-pointer"
            aria-label={`Go to slide ${idx + 1}`}
          >
            <div className="h-1 rounded-full relative overflow-hidden transition-all duration-300 bg-white/25 w-8 group-hover:bg-white/40">
              {currentSlide === idx && (
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 8, ease: "linear" }}
                  className="absolute inset-y-0 left-0 bg-gold-400 rounded-full"
                />
              )}
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
