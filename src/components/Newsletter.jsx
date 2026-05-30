/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, MailOpen, Compass, ArrowRight, ShieldCheck } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim().length < 5 || !email.includes("@")) {
      setErrorMsg("Please enter a valid credential email (must include @).");
      return;
    }

    setIsSubmitted(true);
    setErrorMsg("");
  };

  return (
    <section className="py-24 bg-black text-white relative overflow-hidden" id="newsletter">
      {/* Decorative vectors */}
      <div className="absolute inset-0 bg-[#0c0c0d]/40 z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-140 h-140 rounded-full bg-gold-400/5 blur-[160px] pointer-events-none" />

      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div
              key="subscription-form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl mx-auto"
            >
              {/* Heading elements */}
              <div className="flex items-center justify-center gap-1.5 text-gold-400 font-extrabold text-[10px] md:text-xs tracking-[0.35em] uppercase mb-4">
                <Compass className="w-5 h-5 text-gold-300 stroke-1" />
                <span>INVITATION PRÉFERÉE</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4.5xl font-extrabold text-white tracking-tight lead-none mb-4">
                Enter The Aura Guild
              </h2>
              <p className="font-sans text-xs sm:text-sm text-gray-400 mb-10 max-w-md mx-auto leading-relaxed font-light">
                Our private dispatches explore material science, garment geometry, and early access lookbook codes. No mass promotional debris ever.
              </p>

              {/* Form Input fields */}
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto bg-white/5 border border-white/10 p-2 rounded-2xl backdrop-blur-md">
                <div className="flex items-center gap-2 flex-1 px-3 py-2 text-gray-400">
                  <MailOpen className="w-4 h-4 text-gold-400 shrink-0" />
                  <input
                    type="email"
                    placeholder="Enter email address..."
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errorMsg) setErrorMsg("");
                    }}
                    className="bg-transparent border-none outline-hidden w-full text-xs text-white placeholder-gray-500 font-sans"
                    aria-label="Email Address"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-white hover:bg-neutral-150 text-black font-display text-[10px] sm:text-xs font-extrabold tracking-widest uppercase py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all duration-200 cursor-pointer"
                >
                  <span>REQUEST INVITATION</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {errorMsg && (
                <div className="text-rose-500 text-xs font-sans mt-3">
                  {errorMsg}
                </div>
              )}

              {/* Secure policies note */}
              <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-500 font-sans mt-6">
                <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
                <span>GDPR Elite Protected. Revoke membership anytime.</span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="subscription-success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", damping: 15 }}
              className="max-w-md mx-auto bg-neutral-950/60 border border-gold-300/25 p-8 sm:p-12 rounded-3xl backdrop-blur-md"
            >
              <div className="w-12 h-12 bg-gold-400/10 border border-gold-300/30 text-gold-300 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-6 h-6 stroke-1.5" />
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-2">
                Invitation Wired!
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 font-sans font-light leading-relaxed mb-6">
                A verification link is on its way to <strong className="text-white font-normal">{email}</strong>. Once confirmed, you will instantly unlock early member collections and standard coupon credentials.
              </p>
              <div className="bg-white/5 border border-white/8 rounded-lg py-2 px-3 text-[10px] text-gold-300 font-semibold tracking-wider font-display inline-block uppercase">
                COUPON UNLOCKED: AURAGOLD
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
