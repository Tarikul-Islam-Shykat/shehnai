"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, Clock, Heart } from "lucide-react";
import { WeddingData } from "@/data/weddingData";

interface HeroSectionProps {
  data: WeddingData;
  onScrollToItinerary: () => void;
  onScrollToSalami: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  data,
  onScrollToItinerary,
  onScrollToSalami,
}) => {
  const targetDate = new Date(data.events[0].isoDate).getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-between pt-16 pb-20 px-4 md:px-8 text-center bg-muhibbi-ivory overflow-hidden">
      {/* Delicate background ambiance */}
      <div className="absolute inset-0 bg-[radial-gradient(#E8D8C3_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />

      {/* TOP HEADER: BISMILLAH & INVITATION BANNER */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl mx-auto flex flex-col items-center space-y-3"
      >
        {/* Arabic Bismillah Calligraphy */}
        <div className="space-y-1">
          <p className="font-arabic text-2xl md:text-3xl text-muhibbi-bronze tracking-wide font-normal">
            {data.bismillahArabic}
          </p>
          <p className="font-serif italic text-xs md:text-sm text-stone-500 tracking-wider">
            &ldquo;{data.bismillahEnglish}&rdquo;
          </p>
        </div>

        {/* Decorative Divider */}
        <div className="flex items-center gap-3 py-1">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-muhibbi-gold" />
          <span className="w-1.5 h-1.5 rotate-45 bg-muhibbi-gold" />
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-muhibbi-gold" />
        </div>

        <p className="font-serif text-[11px] md:text-xs tracking-[0.3em] uppercase text-muhibbi-bronze-light font-medium">
          WE REQUEST THE HONOR OF YOUR PRESENCE
        </p>

        {/* Majestic Editorial Couple Names */}
        <div className="space-y-1 pt-1">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-wide text-muhibbi-charcoal">
            {data.groom.name.split(" ")[0]}{" "}
            <span className="italic font-serif font-light text-muhibbi-bronze">&amp;</span>{" "}
            {data.bride.name.split(" ")[0]}
          </h1>
          <p className="font-serif text-sm md:text-base text-stone-500 tracking-[0.25em] uppercase mt-2">
            {data.weddingDateRange} • {data.locationHeader}
          </p>
        </div>
      </motion.div>

      {/* EDITORIAL HIGH-FASHION COUPLE PORTRAIT */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="relative my-10 w-full max-w-sm md:max-w-md aspect-[3/4] mx-auto"
      >
        {/* Soft shadow & minimalist frame */}
        <div className="absolute -inset-3 bg-gradient-to-b from-muhibbi-gold/20 via-muhibbi-sand to-transparent rounded-[2.5rem] filter blur-xl opacity-70" />

        <div className="relative w-full h-full rounded-[2.2rem] p-3 bg-white shadow-2xl border border-muhibbi-gold/30">
          <div className="relative w-full h-full rounded-[1.8rem] overflow-hidden">
            <Image
              src={data.heroImage}
              alt="Tahmid & Zunairah"
              fill
              priority
              className="object-cover object-top hover:scale-105 transition-transform duration-700 ease-out"
              sizes="(max-width: 768px) 90vw, 440px"
            />
            {/* Subtle bottom vignette for names */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-5 inset-x-4 text-center">
              <span className="font-serif text-xl md:text-2xl font-normal text-white tracking-widest drop-shadow">
                Tahmid &amp; Zunairah
              </span>
              <p className="text-[11px] font-sans text-white/90 tracking-[0.2em] uppercase mt-1">
                Dhaka Celebration
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* FORMAL FAMILY INVITATION & BLESSINGS */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="max-w-xl mx-auto space-y-4 px-4"
      >
        <p className="font-serif italic text-sm md:text-base text-stone-700 leading-relaxed max-w-lg mx-auto">
          &ldquo;{data.invitationNote}&rdquo;
        </p>

        {/* Parentage details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-serif border-y border-muhibbi-gold/30 py-4 max-w-lg mx-auto">
          <div className="border-b md:border-b-0 md:border-r border-muhibbi-gold/30 pb-3 md:pb-0 md:pr-3 text-center md:text-right">
            <span className="text-muhibbi-charcoal font-semibold text-sm block">
              {data.groom.name}
            </span>
            <span className="text-stone-500 mt-0.5 block">{data.groom.parents}</span>
          </div>
          <div className="pt-1 md:pt-0 md:pl-3 text-center md:text-left">
            <span className="text-muhibbi-charcoal font-semibold text-sm block">
              {data.bride.name}
            </span>
            <span className="text-stone-500 mt-0.5 block">{data.bride.parents}</span>
          </div>
        </div>
      </motion.div>

      {/* MINIMALIST LUXURY COUNTDOWN TIMER */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="w-full max-w-md mx-auto mt-8 px-4"
      >
        <div className="p-5 rounded-2xl bg-white/90 backdrop-blur-md border border-muhibbi-gold/40 shadow-xl">
          <div className="flex items-center justify-center gap-2 mb-3 text-muhibbi-bronze">
            <Clock className="w-3.5 h-3.5 text-muhibbi-gold" />
            <span className="font-serif text-[11px] uppercase tracking-[0.25em] font-medium">
              Celebration Begins In
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2 text-center">
            {[
              { label: "DAYS", value: timeLeft.days },
              { label: "HOURS", value: timeLeft.hours },
              { label: "MINS", value: timeLeft.minutes },
              { label: "SECS", value: timeLeft.seconds },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center justify-center p-2.5 rounded-xl bg-muhibbi-sand/40 border border-muhibbi-gold/20"
              >
                <span className="font-serif text-2xl md:text-3xl font-light text-muhibbi-charcoal">
                  {String(item.value).padStart(2, "0")}
                </span>
                <span className="text-[9px] font-sans tracking-[0.2em] uppercase text-stone-500 mt-1">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Action CTAs */}
        <div className="flex items-center justify-center gap-3 mt-6">
          <button
            onClick={onScrollToItinerary}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-muhibbi-bronze text-white font-serif text-xs md:text-sm tracking-wider uppercase shadow-md hover:bg-muhibbi-bronze-dark active:scale-95 transition-all"
          >
            <Calendar className="w-3.5 h-3.5 text-muhibbi-gold-light" />
            <span>Event Schedule</span>
          </button>
          <button
            onClick={onScrollToSalami}
            className="flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-muhibbi-gold/60 text-muhibbi-bronze font-serif text-xs md:text-sm tracking-wider uppercase hover:bg-muhibbi-sand active:scale-95 transition-all shadow-sm"
          >
            <Heart className="w-3.5 h-3.5 text-rose-500" />
            <span>Digital Salami</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
};
