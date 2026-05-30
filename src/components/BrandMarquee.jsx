/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Sparkles } from "lucide-react";
import { BRANDS } from "../data";

export default function BrandMarquee() {
  // Duplicate list to achieve continuous seamless looping
  const marqueeItems = [...BRANDS, ...BRANDS, ...BRANDS];

  return (
    <section className="py-12 bg-black border-y border-white/5 overflow-hidden flex flex-col justify-center">
      <div className="mb-4 text-center">
        <span className="font-display text-[9px] font-black tracking-[0.28em] text-gold-400">
          PARTNER BRAND HOUSES & ATELIERS
        </span>
      </div>

      {/* Marquee viewport */}
      <div className="relative w-full flex items-center overflow-hidden h-14">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

        {/* Sliding element */}
        <div className="flex animate-marquee whitespace-nowrap gap-16 items-center shrink-0">
          {marqueeItems.map((brand, index) => (
            <div
              key={`${brand.id}-${index}`}
              className="flex items-center gap-3 select-none text-white font-display font-black text-sm tracking-[0.3em] opacity-40 hover:opacity-85 transition-opacity"
            >
              <span>{brand.name}</span>
              <Sparkles className="w-3.5 h-3.5 text-gold-400 stroke-1" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
