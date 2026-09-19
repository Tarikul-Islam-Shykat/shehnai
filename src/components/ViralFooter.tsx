"use client";

import React from "react";
import { Sparkles, PhoneCall, Heart } from "lucide-react";

export const ViralFooter: React.FC = () => {
  return (
    <footer className="border-t border-stone-200 bg-white pt-16 pb-12 px-4 md:px-8 text-center text-muhibbi-charcoal relative overflow-hidden">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Brand Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-muhibbi-ivory border border-muhibbi-gold/40 text-muhibbi-bronze text-xs font-serif uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5 text-muhibbi-gold" />
          <span>Shehnai • Bespoke Wedding Portals</span>
        </div>

        {/* Lead CTA */}
        <div className="space-y-3">
          <h3 className="font-serif text-2xl md:text-4xl font-normal text-muhibbi-charcoal tracking-wide">
            Celebrate Your Love Story with Shehnai
          </h3>
          <p className="font-serif italic text-sm md:text-base text-stone-600 max-w-lg mx-auto leading-relaxed">
            Eliminate compressed WhatsApp images, traffic confusion, and chaotic scheduling. Give your guests an unforgettable 1-second loading luxury wedding portal with the 3D Grand Entrance experience.
          </p>
        </div>

        {/* Action Link */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://wa.me/8801700000000?text=Hello%20Shehnai%2C%20I%20saw%20Tahmid%20%26%20Zunairah's%20wedding%20portal%20and%20would%20love%20to%20inquire%20for%20my%20own%20wedding!"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-7 py-3 rounded-full bg-muhibbi-bronze text-white font-serif text-xs uppercase tracking-widest font-medium shadow-md hover:bg-muhibbi-bronze-dark active:scale-95 transition-all"
          >
            <PhoneCall className="w-3.5 h-3.5 text-muhibbi-gold-light" />
            <span>Consult Wedding Concierge (WhatsApp)</span>
          </a>
          <span className="text-xs text-stone-400 font-serif">
            Exclusivity Guaranteed • Limited Season Slots
          </span>
        </div>

        {/* Copyright */}
        <div className="pt-10 border-t border-stone-200 text-xs font-serif text-stone-500 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>&copy; 2026 Shehnai. Exclusive Event Hubs for Dhaka &amp; Chittagong.</span>
          <span className="flex items-center gap-1">
            Crafted with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for Timeless Celebrations
          </span>
        </div>
      </div>
    </footer>
  );
};
