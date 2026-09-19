"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { KeyRound, RotateCcw, Volume2, VolumeX, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";

interface RoyalDoorOpeningProps {
  monogram: string;
  coupleNames: string;
  dateStr: string;
  onOpened?: () => void;
}

export const RoyalDoorOpening: React.FC<RoyalDoorOpeningProps> = ({
  monogram,
  coupleNames,
  dateStr,
  onOpened,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Soft luxury harmonic harp/chime tone
  const playChime = () => {
    if (!soundEnabled || typeof window === "undefined") return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof window.AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();

      // Delicate harp arpeggio (C major 9 chord)
      const frequencies = [523.25, 659.25, 783.99, 987.77, 1046.5];
      frequencies.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.1);

        gain.gain.setValueAtTime(0, ctx.currentTime + idx * 0.1);
        gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + idx * 0.1 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.1 + 1.2);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime + idx * 0.1);
        osc.stop(ctx.currentTime + idx * 0.1 + 1.3);
      });
    } catch {
      // Audio policy safe
    }
  };

  const handleOpenDoors = () => {
    if (isOpen) return;
    setIsOpen(true);
    playChime();

    // Elegant champagne and white confetti
    try {
      confetti({
        particleCount: 55,
        spread: 70,
        origin: { y: 0.55 },
        colors: ["#C5A880", "#E8D8C3", "#73543B", "#FAF7F2", "#FFFFFF"],
        disableForReducedMotion: true,
      });
    } catch {
      // fallback
    }

    if (onOpened) {
      setTimeout(onOpened, 1400);
    }
  };

  return (
    <>
      {/* Floating replay badge once opened */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="fixed top-4 right-4 z-40"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-md border border-muhibbi-gold/40 rounded-full text-xs font-serif text-muhibbi-bronze shadow-lg hover:bg-muhibbi-sand transition-all duration-300 group"
              title="Experience Entrance Ceremony Again"
            >
              <RotateCcw className="w-3.5 h-3.5 group-hover:-rotate-90 transition-transform duration-500 text-muhibbi-bronze" />
              <span className="tracking-wider uppercase text-[11px] font-medium">Replay Unveiling</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3D Gate Unveiling Overlay */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#0D0B0A] select-none perspective-1200"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              pointerEvents: "none",
              transition: { delay: 1.1, duration: 0.7 },
            }}
          >
            {/* Background ambiance */}
            <div
              className="absolute inset-0 bg-cover bg-center opacity-25 filter blur-md scale-105"
              style={{ backgroundImage: "url('/images/modern_doors.jpg')" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/90" />

            {/* Audio Toggle */}
            <div className="absolute top-6 left-6 z-50">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSoundEnabled(!soundEnabled);
                }}
                className="p-2.5 rounded-full bg-white/10 border border-white/20 text-muhibbi-gold hover:bg-white/20 transition-colors"
                title={soundEnabled ? "Mute Entrance Chime" : "Unmute Entrance Chime"}
              >
                {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>
            </div>

            {/* Top Minimalist Header */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute top-8 md:top-12 z-50 text-center px-4 pointer-events-none"
            >
              <p className="font-serif tracking-[0.3em] text-muhibbi-gold-light text-[11px] md:text-xs uppercase">
                An Invitation to Celebrate
              </p>
              <h2 className="font-serif tracking-widest text-white text-base md:text-xl font-light mt-1">
                The Wedding Union
              </h2>
            </motion.div>

            {/* 3D Grand Architectural Double Doors */}
            <div className="relative w-full max-w-4xl h-[78vh] md:h-[84vh] mx-4 my-auto flex shadow-2xl rounded-3xl overflow-visible preserve-3d">
              {/* LEFT DOOR PANEL */}
              <motion.div
                className="relative w-1/2 h-full rounded-l-3xl border-y border-l border-muhibbi-gold/50 shadow-[inset_-12px_0_30px_rgba(0,0,0,0.6)] overflow-hidden cursor-pointer bg-[#F7F4EF]"
                style={{
                  transformOrigin: "left center",
                  transformStyle: "preserve-3d",
                  willChange: "transform",
                }}
                animate={
                  isOpen
                    ? {
                        rotateY: -110,
                        transition: { duration: 1.4, ease: [0.25, 1, 0.5, 1] },
                      }
                    : { rotateY: 0 }
                }
                onClick={handleOpenDoors}
              >
                {/* Door Panel Graphic */}
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: "url('/images/modern_doors.jpg')",
                    backgroundPosition: "28% center",
                  }}
                />
                {/* Soft luxury ivory vignette */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/50" />

                {/* Left Minimalist Gold Molding */}
                <div className="absolute inset-4 md:inset-6 border border-muhibbi-gold/40 rounded-l-2xl pointer-events-none flex flex-col justify-between p-4">
                  <div className="w-6 h-6 border-t border-l border-muhibbi-gold" />
                  <div className="text-center transform -rotate-90 origin-center my-auto">
                    <span className="font-serif text-[10px] md:text-xs text-white/90 tracking-[0.35em] uppercase font-light drop-shadow">
                      Tahmid &amp; Zunairah
                    </span>
                  </div>
                  <div className="w-6 h-6 border-b border-l border-muhibbi-gold" />
                </div>

                {/* Left Sleek Gold Handle */}
                <div className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
                  <div className="w-3 md:w-4 h-3 md:h-4 rounded-full bg-gradient-to-br from-[#FFF0D0] to-muhibbi-gold border border-white/60 shadow-lg" />
                  <div className="w-1.5 md:w-2 h-16 md:h-24 bg-gradient-to-b from-[#FFF0D0] via-muhibbi-gold to-muhibbi-bronze rounded-full -mt-1 shadow-xl" />
                </div>
              </motion.div>

              {/* RIGHT DOOR PANEL */}
              <motion.div
                className="relative w-1/2 h-full rounded-r-3xl border-y border-r border-muhibbi-gold/50 shadow-[inset_12px_0_30px_rgba(0,0,0,0.6)] overflow-hidden cursor-pointer bg-[#F7F4EF]"
                style={{
                  transformOrigin: "right center",
                  transformStyle: "preserve-3d",
                  willChange: "transform",
                }}
                animate={
                  isOpen
                    ? {
                        rotateY: 110,
                        transition: { duration: 1.4, ease: [0.25, 1, 0.5, 1] },
                      }
                    : { rotateY: 0 }
                }
                onClick={handleOpenDoors}
              >
                {/* Door Panel Graphic */}
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: "url('/images/modern_doors.jpg')",
                    backgroundPosition: "72% center",
                  }}
                />
                {/* Soft luxury ivory vignette */}
                <div className="absolute inset-0 bg-gradient-to-l from-black/40 via-transparent to-black/50" />

                {/* Right Minimalist Gold Molding */}
                <div className="absolute inset-4 md:inset-6 border border-muhibbi-gold/40 rounded-r-2xl pointer-events-none flex flex-col justify-between p-4">
                  <div className="w-6 h-6 border-t border-r border-muhibbi-gold self-end" />
                  <div className="text-center transform rotate-90 origin-center my-auto">
                    <span className="font-serif text-[10px] md:text-xs text-white/90 tracking-[0.35em] uppercase font-light drop-shadow">
                      Dhaka • 2026
                    </span>
                  </div>
                  <div className="w-6 h-6 border-b border-r border-muhibbi-gold self-end" />
                </div>

                {/* Right Sleek Gold Handle */}
                <div className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
                  <div className="w-3 md:w-4 h-3 md:h-4 rounded-full bg-gradient-to-br from-[#FFF0D0] to-muhibbi-gold border border-white/60 shadow-lg" />
                  <div className="w-1.5 md:w-2 h-16 md:h-24 bg-gradient-to-b from-[#FFF0D0] via-muhibbi-gold to-muhibbi-bronze rounded-full -mt-1 shadow-xl" />
                </div>
              </motion.div>

              {/* CENTRAL LUXURY MONOGRAM WAX SEAL & UNVEIL BUTTON */}
              <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center cursor-pointer pointer-events-auto"
                animate={
                  isOpen
                    ? {
                        scale: 1.3,
                        opacity: 0,
                        transition: { duration: 0.5, ease: "easeOut" },
                      }
                    : {
                        scale: [1, 1.02, 1],
                        transition: { repeat: Infinity, duration: 3.2 },
                      }
                }
                onClick={handleOpenDoors}
              >
                {/* Soft Champagne Halo */}
                <div className="absolute inset-0 rounded-full bg-muhibbi-gold/30 filter blur-xl scale-125 animate-pulse-glow pointer-events-none" />

                {/* Minimalist Monogram Seal */}
                <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-full bg-gradient-to-br from-[#FFF5E6] via-[#E6D2B5] to-[#B08D64] p-1.5 shadow-[0_10px_35px_rgba(0,0,0,0.5)] flex items-center justify-center">
                  <div className="w-full h-full rounded-full border border-muhibbi-gold/60 p-2 flex flex-col items-center justify-center bg-[#FAF7F2] shadow-inner text-center">
                    <span className="font-serif text-2xl md:text-3xl font-light tracking-[0.2em] text-muhibbi-bronze">
                      {monogram}
                    </span>
                    <span className="text-[9px] font-sans uppercase tracking-[0.25em] text-muhibbi-bronze-light mt-0.5">
                      DECEMBER 2026
                    </span>
                  </div>
                </div>

                {/* Unveil Prompt CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mt-6 flex flex-col items-center gap-1.5"
                >
                  <button
                    type="button"
                    className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/95 backdrop-blur-md text-muhibbi-bronze border border-muhibbi-gold/60 font-serif font-medium text-xs md:text-sm tracking-[0.2em] uppercase shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:bg-muhibbi-sand active:scale-95 transition-all"
                  >
                    <KeyRound className="w-3.5 h-3.5 text-muhibbi-gold" />
                    <span>Unveil Invitation</span>
                  </button>
                  <p className="text-[10px] text-white/70 tracking-[0.2em] uppercase font-sans">
                    Tap anywhere to open doors
                  </p>
                </motion.div>
              </motion.div>
            </div>

            {/* Bottom Details */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="absolute bottom-6 md:bottom-8 z-50 text-center px-4"
            >
              <p className="text-xs text-white/80 font-serif tracking-widest uppercase">
                {coupleNames} • {dateStr}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
