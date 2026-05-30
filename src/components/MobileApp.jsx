/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { QrCode, Smartphone, Check } from "lucide-react";

export default function MobileApp() {
  return (
    <section className="py-24 bg-gradient-to-tr from-gray-50 via-zinc-100/30 to-white" id="mobile-app">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Benefit statements (7 cols) */}
          <div className="col-span-1 lg:col-span-6 flex flex-col justify-center">
            <span className="text-[10px] text-gold-400 font-extrabold tracking-[0.25em] block mb-2">
              THE MOBILE EXTENSION
            </span>
            <span className="font-display text-xs text-gray-400 block mb-1">
              PRO MEMBERSHIP CODES APPLY
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-black text-gray-900 tracking-tight leading-tight mb-6">
              Aura Bespoke App <br />
              At Your Fingertips
            </h2>
            <p className="font-sans text-xs sm:text-sm text-gray-500 mb-8 leading-relaxed font-light">
              Gain localized early access to lookbook drops, track biometric custom sizing models, and communicate directly with certified styling concierges in real-time.
            </p>

            {/* List features */}
            <ul className="space-y-4 text-xs font-sans text-gray-700 font-medium mb-10">
              {[
                "Early drops: Lookbooks available 2 hours before main server release",
                "Fit-Match: Camera-guided automated body size calculations",
                "Priority chat: Stylists answer queries under 60 seconds",
                "Instant returns: 1-click scheduling with door-step resizers"
              ].map((f, idx) => (
                <li key={idx} className="flex gap-2.5 items-center">
                  <div className="w-5 h-5 bg-black rounded-full flex items-center justify-center text-white shrink-0 scale-95">
                    <Check className="w-3 h-3 stroke-[2.5]" />
                  </div>
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            {/* Simulated app stores and QR scanner code */}
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex flex-col gap-2">
                <span className="text-[10px] text-gray-400 font-extrabold tracking-wider font-display uppercase">
                  SIMULATE DOWNLOAD
                </span>
                <div className="flex gap-2">
                  <button className="bg-black text-white hover:bg-neutral-900 flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/5 shadow-md cursor-pointer transition-colors text-left font-display">
                    <Smartphone className="w-4 h-4 text-gold-300" />
                    <div className="text-[9px] font-sans">
                      Download on <strong className="block text-xs font-display -mt-0.5">iOS App Store</strong>
                    </div>
                  </button>

                  <button className="bg-black text-white hover:bg-neutral-900 flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/5 shadow-md cursor-pointer transition-colors text-left font-display">
                    <Smartphone className="w-4 h-4 text-gold-300" />
                    <div className="text-[9px] font-sans">
                      Get it on <strong className="block text-xs font-display -mt-0.5">Google Play</strong>
                    </div>
                  </button>
                </div>
              </div>

              {/* QR scanner block */}
              <div className="hidden sm:flex items-center gap-3 bg-white border border-gray-150 p-3 rounded-xl shadow-xs">
                <QrCode className="w-10 h-10 text-gray-700 hover:scale-105 transition-transform" />
                <div>
                  <span className="text-[9px] font-extrabold font-display tracking-wider text-gray-400 block uppercase">
                    MOBILE DISPATCH
                  </span>
                  <span className="text-[10px] font-sans text-gray-650 font-medium">
                    Scan with device camera
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Premium High-Fidelity CSS iPhone Bezel Mockup (5 cols) */}
          <div className="col-span-1 lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-[280px] h-[580px] bg-neutral-900 rounded-[44px] p-3 border-4 border-neutral-850 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.18)]">
              {/* Phone ear-notch speaker */}
              <div className="absolute top-0 inset-x-0 mx-auto w-24 h-4.5 bg-neutral-950 rounded-b-xl z-30 flex items-center justify-center">
                <div className="w-8 h-1 bg-neutral-850 rounded-full" />
              </div>

              {/* Outer screen display body */}
              <div className="bg-white rounded-[32px] w-full h-full overflow-hidden relative flex flex-col justify-between">
                {/* Header screen */}
                <div className="bg-black text-white p-4 pt-6 text-center text-xs font-display font-black tracking-widest uppercase">
                  AURA SHOP
                </div>

                {/* Simulated product items content */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3.5 scroll-none">
                  {/* Category banner inside phone */}
                  <div className="relative aspect-video rounded-xl overflow-hidden shadow-xs h-28 bg-gray-100">
                    <img
                      src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=300"
                      className="absolute inset-0 w-full h-full object-cover"
                      alt="App mockup presentation"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-3 flex flex-col justify-end text-white">
                      <span className="text-[8px] text-gold-300 font-extrabold block">SUMMER DROP NOW IN</span>
                      <span className="text-[11px] font-display font-medium font-bold block">The Linen Matrix</span>
                    </div>
                  </div>

                  {/* Micro list inside phone */}
                  <div>
                    <span className="text-[7.5px] font-extrabold text-gray-400 uppercase tracking-widest block mb-2">
                      EXCLUSIVE SUITE (MEMBER ACCESS)
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="border border-gray-100 rounded-lg p-1.5 flex flex-col justify-between h-28 bg-gray-50/50">
                        <img
                          src="https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=200"
                          className="w-full h-14 object-cover rounded"
                          alt="Suit coat"
                          referrerPolicy="no-referrer"
                        />
                        <span className="text-[7.5px] font-bold text-gray-950 truncate block leading-tight mt-1">Suit Jacket</span>
                        <span className="text-[8.5px] font-display font-extrabold text-gray-700 leading-tight">₹18,990</span>
                      </div>

                      <div className="border border-gray-100 rounded-lg p-1.5 flex flex-col justify-between h-28 bg-gray-50/50">
                        <img
                          src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=200"
                          className="w-full h-14 object-cover rounded"
                          alt="Tweed blazer"
                          referrerPolicy="no-referrer"
                        />
                        <span className="text-[7.5px] font-bold text-gray-950 truncate block leading-tight mt-1">Tweed Blazer</span>
                        <span className="text-[8.5px] font-display font-extrabold text-gray-700 leading-tight">₹17,499</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Phone Bottom bar Navigation */}
                <div className="bg-[#fafafb] border-t border-gray-100 py-3.5 px-4 flex items-center justify-around z-20 text-[9px] font-display font-semibold text-gray-400">
                  <span className="text-black font-extrabold">Shop</span>
                  <span>Lookbooks</span>
                  <span>Bag</span>
                  <span>Me</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
