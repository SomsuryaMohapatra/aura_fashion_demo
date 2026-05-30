/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, CornerRightDown, Sparkles } from "lucide-react";

const TRENDS = [
  {
    id: "trend-1",
    tag: "THE DESIGNER EDIT",
    title: "Sandstorm Nomad",
    description: "Neutral tones, draped linen layering, and raw hems engineered for modern desert solstice travel and structural beauty.",
    imageUrl: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=800",
    outfitCount: "12 Curated Apparel Items",
    accentBg: "bg-amber-500/10",
  },
  {
    id: "trend-2",
    tag: "STREETWEAR CULTURE",
    title: "The Obsidian Cypher",
    description: "Deconstructed waterproof tech windbreakers, luxury asymmetric cargo trousers, and modular protective storm hoods.",
    imageUrl: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800",
    outfitCount: "8 Modular Tech Garments",
    accentBg: "bg-blue-500/10",
  },
  {
    id: "trend-3",
    tag: "FRENCH COUTURE",
    title: "The Ivory Bouclé",
    description: "Authentic bouclé textured tailoring jackets paired elegantly with heat-pleated silk skirts and fine handloom materials.",
    imageUrl: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800",
    outfitCount: "7 Luxury Tailored Pieces",
    accentBg: "bg-emerald-500/10",
  }
];

export default function TrendingSection() {
  const scrollRef = useRef(null);

  const scrollOffset = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollVal = direction === "left" ? -clientWidth / 1.5 : clientWidth / 1.5;
      scrollRef.current.scrollTo({ left: scrollLeft + scrollVal, behavior: "smooth" });
    }
  };

  return (
    <section className="py-24 bg-gray-50/50 border-y border-gray-100" id="trending">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header styling */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center gap-1.5 text-gold-400 font-extrabold text-[10px] md:text-xs tracking-[0.25em] uppercase mb-2">
              <Sparkles className="w-4 h-4 text-gold-300" />
              <span>TRENDING CURATIONS</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 flex items-center gap-2">
              The Style Coordinates <CornerRightDown className="w-5 h-5 text-gray-400 hidden sm:block" />
            </h2>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollOffset("left")}
              className="p-3 rounded-full border border-gray-200 bg-white hover:bg-gray-100 text-gray-700 transition-all cursor-pointer shadow-xs"
              aria-label="Scroll left"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollOffset("right")}
              className="p-3 rounded-full border border-gray-200 bg-white hover:bg-gray-100 text-gray-700 transition-all cursor-pointer shadow-xs"
              aria-label="Scroll right"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable List Container */}
        <div
          ref={scrollRef}
          className="flex gap-8 overflow-x-auto no-scrollbar pb-8 snap-x snap-mandatory font-sans"
        >
          {TRENDS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.98, x: 50 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="flex-none w-[310px] sm:w-[420px] md:w-[480px] bg-white rounded-2xl border border-gray-150 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 snap-start group"
            >
              {/* Image Section */}
              <div className="h-[240px] sm:h-[300px] w-full overflow-hidden relative">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-103"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-md border border-white/10 rounded-full text-black text-[9px] font-extrabold tracking-widest uppercase">
                  {item.tag}
                </div>
              </div>

              {/* Informative Area */}
              <div className="p-6 md:p-8 flex flex-col justify-between min-h-[200px]">
                <div>
                  <h3 className="font-display text-xl md:text-2xl font-extrabold text-gray-900 group-hover:text-gold-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-gray-500 font-light mt-3 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-gray-100 flex items-center justify-between text-xs font-sans font-medium">
                  <span className="text-gray-400">{item.outfitCount}</span>
                  <a
                    href="#products"
                    className="text-black font-semibold font-display tracking-wider flex items-center gap-1 group/btn hover:text-gold-400"
                  >
                    View Capsule <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
