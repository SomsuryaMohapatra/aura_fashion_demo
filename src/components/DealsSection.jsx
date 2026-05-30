/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Flame, ArrowRight, Clock } from "lucide-react";

export default function DealsSection() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 8,
    minutes: 42,
    seconds: 15,
  });

  // Dynamically count down until midnight tonight
  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const midnight = new Date(now);
      midnight.setHours(24, 0, 0, 0); // Next midnight
      const diffMs = midnight.getTime() - now.getTime();

      let secondsRaw = Math.floor(diffMs / 1000);
      let minutesRaw = Math.floor(secondsRaw / 60);
      let hoursRaw = Math.floor(minutesRaw / 60);

      setTimeLeft({
        hours: hoursRaw % 24,
        minutes: minutesRaw % 60,
        seconds: secondsRaw % 60,
      });
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-cover relative overflow-hidden text-white" id="deals">
      {/* Background with luxury gradient and dark vignette */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#030712] to-[#1e1b4b] z-0" />
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-gold-400/5 blur-[120px]" />
      <div className="absolute -bottom-32 -right-32 w-120 h-120 rounded-full bg-gold-200/5 blur-[140px]" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side: Countdown Urgency */}
          <div>
            <div className="flex items-center gap-2 text-gold-400 font-extrabold text-[10px] md:text-xs tracking-[0.25em] uppercase mb-4">
              <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
              <span>THE SOVEREIGN EXCLUSIVES</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight mb-4 leading-tight">
              Sovereign Hour <br />
              <span className="text-gold-200">Limited-Batch Rebate</span>
            </h2>
            <p className="font-sans text-xs sm:text-sm text-gray-400 mb-8 max-w-md font-light leading-relaxed">
              We release a discrete pool of bespoke tailoring cuts with dynamic markdown values once daily. Claim yours before midnight coordinates expire.
            </p>

            {/* Countdown Clock UI */}
            <div className="flex gap-4 items-center mb-8">
              <Clock className="w-5 h-5 text-gold-300 animate-pulse shrink-0" />
              <div className="flex gap-2">
                {[
                  { label: "HRS", val: timeLeft.hours.toString().padStart(2, "0") },
                  { label: "MINS", val: timeLeft.minutes.toString().padStart(2, "0") },
                  { label: "SECS", val: timeLeft.seconds.toString().padStart(2, "0") },
                ].map((t) => (
                  <div key={t.label} className="text-center">
                    <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-xl px-5 py-3.5 min-w-[65px] font-display text-xl sm:text-2xl font-black tracking-wider shadow-inner text-white">
                      {t.val}
                    </div>
                    <span className="text-[9px] font-extrabold tracking-widest text-[#9d9da6] block mt-1.5 font-display">
                      {t.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-white/8 border border-white/10 px-3.5 py-2 rounded-lg text-xs font-sans text-gray-300">
                Code <strong className="text-white hover:text-gold-300">AURA15</strong> saves 15% extra at checkout
              </div>
            </div>
          </div>

          {/* Right Side: Animated Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-b from-white/8 to-white/2 border border-white/10 backdrop-blur-xs p-6 md:p-8 rounded-2xl flex flex-col justify-between h-[250px] group hover:border-gold-400/40 hover:shadow-[0_0_30px_rgba(197,168,128,0.06)]"
            >
              <div>
                <span className="text-[10px] text-gold-300 font-extrabold tracking-widest block mb-1">
                  LIMITED REBATE
                </span>
                <h3 className="font-display text-2xl font-black text-white mt-1">
                  Save 34% On
                  <br />Trenchcoats
                </h3>
              </div>
              <a
                href="#products"
                className="text-xs font-display font-semibold tracking-widest text-gold-400 flex items-center gap-1 group-hover:text-white"
              >
                BROWSE COATS <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="bg-gradient-to-b from-white/8 to-white/2 border border-white/10 backdrop-blur-xs p-6 md:p-8 rounded-2xl flex flex-col justify-between h-[250px] group hover:border-gold-400/40 hover:shadow-[0_0_30px_rgba(197,168,128,0.06)]"
            >
              <div>
                <span className="text-[10px] text-gold-300 font-extrabold tracking-widest block mb-1">
                  MERINO APPAREL
                </span>
                <h3 className="font-display text-2xl font-black text-white mt-1">
                  Save 24% On
                  <br />Woolen Jackets
                </h3>
              </div>
              <a
                href="#products"
                className="text-xs font-display font-semibold tracking-widest text-gold-400 flex items-center gap-1 group-hover:text-white"
              >
                BROWSE JACKETS <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
