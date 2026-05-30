/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Truck, RotateCcw, ShieldCheck, Sparkles } from "lucide-react";

export default function TrustBadges() {
  const BADGES = [
    {
      id: "b-1",
      icon: <Truck className="w-6 h-6 text-gold-400 group-hover:scale-110 transition-transform" />,
      title: "Same-Day Courier Delivery",
      description: "Complimentary, GPS-tracked elite logistics handling in major tier-1 cities within 4 hours."
    },
    {
      id: "b-2",
      icon: <RotateCcw className="w-6 h-6 text-gold-400 group-hover:scale-110 transition-transform" />,
      title: "Bespoke Fitting Exchanges",
      description: "Hassle-free 30-day resizing, where our fit-specialists collect and adapt garments at your door."
    },
    {
      id: "b-3",
      icon: <ShieldCheck className="w-6 h-6 text-gold-400 group-hover:scale-110 transition-transform" />,
      title: "Encrypted Secure Checkout",
      description: "Multi-factor biometrically-secured checkout gateways compatible with international cards."
    },
    {
      id: "b-4",
      icon: <Sparkles className="w-6 h-6 text-gold-400 group-hover:scale-110 transition-transform" />,
      title: "Double-Inspected Sourcing",
      description: "Individual certified serial plates applied and double stitched for quality-retaining validation."
    }
  ];

  return (
    <section className="py-20 bg-gray-50/50 border-t border-gray-100" id="trust-badges">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {BADGES.map((badge, idx) => (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex gap-4 p-6 bg-white rounded-2xl border border-gray-100 shadow-xs hover:shadow-md transition-shadow group"
            >
              <div className="p-3 bg-gold-50/70 rounded-xl shrink-0 h-fit border border-gold-100">
                {badge.icon}
              </div>
              <div className="font-sans">
                <h4 className="font-display text-sm font-bold text-gray-900 group-hover:text-gold-400 transition-colors">
                  {badge.title}
                </h4>
                <p className="text-[11px] sm:text-xs text-gray-400 mt-1.5 leading-relaxed font-light">
                  {badge.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
