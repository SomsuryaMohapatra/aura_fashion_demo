/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { MapPin, Phone, Mail, ArrowUpRight, Heart } from "lucide-react";

export default function Footer() {
  const DIRECTORIES = [
    {
      title: "COLLECTIONS",
      links: [
        { label: "Women's French Linen", href: "#products" },
        { label: "Men's Italian Suits", href: "#products" },
        { label: "Ivory Cashmere Edition", href: "#lookbook" },
        { label: "Artisanal Spain Jackets", href: "#products" },
        { label: "Classic Bouclé Tweed", href: "#products" },
        { label: "Pleated Asphalt Co-ords", href: "#products" }
      ]
    },
    {
      title: "AURA GUILD",
      links: [
        { label: "Bespoke Fitting Services", href: "#trust-badges" },
        { label: "Digital Size-Match Engine", href: "#mobile-app" },
        { label: "Same-Day Courier Terms", href: "#trust-badges" },
        { label: "Garment Sourcing Manifesto", href: "#newsletter" },
        { label: "Aura Club Core Membership", href: "#mobile-app" },
        { label: "Join Styling Counsel", href: "#newsletter" }
      ]
    },
    {
      title: "EXPERIENCES",
      links: [
        { label: "Tokyo Revival Capsule", href: "#hero" },
        { label: "Summer Solstice Series", href: "#hero" },
        { label: "The Red Carpet Wardrobes", href: "#lookbook" },
        { label: "Digital Gift Certificates", href: "#newsletter" },
        { label: "B2B Wardrobe Contracts", href: "#newsletter" }
      ]
    }
  ];

  return (
    <footer className="bg-[#0b0b0c] text-gray-400 font-sans text-xs border-t border-white/5 pt-20 pb-12 overflow-hidden" id="footer">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main upper Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-16 pb-16 border-b border-white/5">
          {/* Logo, address column - occupies 2 cols */}
          <div className="lg:col-span-2 flex flex-col justify-between">
            <div>
              <a
                href="#"
                className="font-display text-2xl font-black tracking-[0.12em] text-white select-none flex items-center gap-0.5 cursor-pointer mb-5"
              >
                AURA<span className="text-gold-400">.</span>
              </a>
              <p className="text-xs text-gray-500 font-light leading-relaxed max-w-xs mb-8">
                An Indian high-fashion digital atelier. We construct premium garments, custom tailored woolens, and sartorial elements in collaboration with European workshops and local artisan groups.
              </p>
            </div>

            {/* Store Locator detail */}
            <div className="space-y-3 font-medium text-[11px] text-[#8e8e99]">
              <div className="flex gap-2 items-center">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0" />
                <span>Atelier Gate 4, Maker Maxity, BKC, Mumbai - 400051</span>
              </div>
              <div className="flex gap-2 items-center">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <span>+91 22 8493 0291 (Elite Line)</span>
              </div>
              <div className="flex gap-2 items-center">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <span>guild@aurafashion.co.in</span>
              </div>
            </div>
          </div>

          {/* Directory Links - occupies 3 cols */}
          {DIRECTORIES.map((dir, idx) => (
            <div key={idx} className="lg:col-span-1">
              <h5 className="font-display text-[10px] font-extrabold tracking-widest text-[#a8a8b3] mb-5 uppercase">
                {dir.title}
              </h5>
              <ul className="space-y-3 font-medium text-[11px]">
                {dir.links.map((link, l_idx) => (
                  <li key={l_idx}>
                    <a
                      href={link.href}
                      className="hover:text-white transition-colors flex items-center gap-0.5 group w-fit"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Social connections & certifications - occupies 1 col */}
          <div className="lg:col-span-1 flex flex-col justify-between h-full min-h-[160px]">
            <div>
              <h5 className="font-display text-[10px] font-extrabold tracking-widest text-[#a8a8b3] mb-5 uppercase">
                CONNECT WITH ATELIER
              </h5>
              <div className="flex gap-4">
                {["Instagram", "Twitter", "Pinterest", "Linkedin"].map((s) => (
                  <a
                    key={s}
                    href="#"
                    className="hover:text-[#c5a880] transition-colors"
                    title={`Check Aura profile on ${s}`}
                  >
                    <span className="sr-only">{s}</span>
                    <Heart className="w-4.5 h-4.5 stroke-[1.5] fill-transparent hover:fill-current" />
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-4 mt-6">
              <span className="text-[9px] font-extrabold font-display text-gold-400 tracking-wider block uppercase mb-1">
                MEMBERSHIP SECURED
              </span>
              <p className="text-[10px] text-gray-500 font-sans tracking-normal leading-normal">
                Licensed under elite certification protocols. Certified by sustainable handloom unions of Gujarat and Rajasthan.
              </p>
            </div>
          </div>
        </div>

        {/* Lower copyright bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-medium text-gray-500">
          <div className="flex items-center gap-1">
            <span>© {new Date().getFullYear()} Aura Premium Fashion Ltd. Inspired by Indian Craft, constructed for the World.</span>
          </div>

          <div className="flex gap-6 text-[10px]">
            <a href="#" className="hover:text-white">TERMS OF CRAFT</a>
            <a href="#" className="hover:text-white">PRIVACY CODEX</a>
            <a href="#" className="hover:text-white">SHIPPING GEOMETRIES</a>
            <a href="#" className="hover:text-white">REVOCATION RIGHTS</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
