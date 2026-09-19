"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, Copy, Check, QrCode, X, ShieldCheck } from "lucide-react";
import { WeddingData } from "@/data/weddingData";

interface DigitalSalamiRegistryProps {
  accounts: WeddingData["salamiAccounts"];
}

export const DigitalSalamiRegistry: React.FC<DigitalSalamiRegistryProps> = ({ accounts }) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeQrModal, setActiveQrModal] = useState<"bkash" | "nagad" | null>(null);

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  return (
    <section id="salami" className="py-20 px-4 md:px-8 max-w-4xl mx-auto">
      <div className="relative rounded-3xl p-8 md:p-12 bg-white border border-muhibbi-gold/30 shadow-xl overflow-hidden">
        {/* Subtle decorative corners */}
        <div className="absolute top-4 left-4 w-6 h-6 border-t border-l border-muhibbi-gold/60" />
        <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-muhibbi-gold/60" />
        <div className="absolute bottom-4 left-4 w-6 h-6 border-b border-l border-muhibbi-gold/60" />
        <div className="absolute bottom-4 right-4 w-6 h-6 border-b border-r border-muhibbi-gold/60" />

        {/* Header */}
        <div className="text-center space-y-2 mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-muhibbi-ivory border border-muhibbi-gold/30 text-muhibbi-bronze text-xs font-serif uppercase tracking-widest">
            <Gift className="w-3.5 h-3.5" />
            <span>Digital Gift Registry</span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-normal text-muhibbi-charcoal mt-1">
            Wedding Salami &amp; Blessings
          </h2>
          <p className="font-serif italic text-sm md:text-base text-stone-600 max-w-lg mx-auto leading-relaxed pt-1">
            Your heartfelt presence and prayers are our greatest blessings. Should you wish to honor the newlyweds with customary wedding Salami, you may utilize the verified digital channels below.
          </p>
        </div>

        {/* Payment Channels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {/* bKash Card */}
          <div className="rounded-2xl p-6 bg-muhibbi-ivory border border-pink-100 hover:border-pink-300 transition-all shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#E2136E] flex items-center justify-center font-bold text-white text-base shadow-sm">
                  bK
                </div>
                <div>
                  <h4 className="font-serif font-bold text-stone-900 text-base">bKash</h4>
                  <span className="text-[11px] text-pink-700 font-medium block">
                    {accounts.bkash.type}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveQrModal("bkash")}
                className="p-2 rounded-xl bg-white border border-stone-200 text-stone-600 hover:text-pink-600 hover:border-pink-300 transition-colors shadow-xs"
                title="View QR Code"
              >
                <QrCode className="w-4 h-4" />
              </button>
            </div>

            <div className="my-3 bg-white rounded-xl p-3.5 border border-stone-200 shadow-inner">
              <span className="text-[10px] uppercase font-sans tracking-widest text-stone-400 block mb-1">
                Account Number
              </span>
              <div className="flex items-center justify-between">
                <span className="font-mono text-base md:text-lg font-bold text-stone-900 tracking-wider">
                  {accounts.bkash.number}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy("bkash", accounts.bkash.number)}
                  className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-[#E2136E] text-white font-medium hover:bg-[#C2105E] active:scale-95 transition-all shadow-sm"
                >
                  {copiedKey === "bkash" ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="text-xs text-stone-500 flex items-center justify-between pt-1">
              <span>Account: {accounts.bkash.name}</span>
              <span className="text-stone-400">{accounts.bkash.note}</span>
            </div>
          </div>

          {/* Nagad Card */}
          <div className="rounded-2xl p-6 bg-muhibbi-ivory border border-amber-100 hover:border-amber-300 transition-all shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F7931E] flex items-center justify-center font-bold text-white text-base shadow-sm">
                  N
                </div>
                <div>
                  <h4 className="font-serif font-bold text-stone-900 text-base">Nagad</h4>
                  <span className="text-[11px] text-amber-700 font-medium block">
                    {accounts.nagad.type}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveQrModal("nagad")}
                className="p-2 rounded-xl bg-white border border-stone-200 text-stone-600 hover:text-amber-600 hover:border-amber-300 transition-colors shadow-xs"
                title="View QR Code"
              >
                <QrCode className="w-4 h-4" />
              </button>
            </div>

            <div className="my-3 bg-white rounded-xl p-3.5 border border-stone-200 shadow-inner">
              <span className="text-[10px] uppercase font-sans tracking-widest text-stone-400 block mb-1">
                Account Number
              </span>
              <div className="flex items-center justify-between">
                <span className="font-mono text-base md:text-lg font-bold text-stone-900 tracking-wider">
                  {accounts.nagad.number}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy("nagad", accounts.nagad.number)}
                  className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-[#F7931E] text-white font-medium hover:bg-[#D77E15] active:scale-95 transition-all shadow-sm"
                >
                  {copiedKey === "nagad" ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="text-xs text-stone-500 flex items-center justify-between pt-1">
              <span>Account: {accounts.nagad.name}</span>
              <span className="text-stone-400">{accounts.nagad.note}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-stone-200 flex items-center justify-center gap-2 text-center text-xs text-stone-500 font-serif">
          <ShieldCheck className="w-4 h-4 text-muhibbi-bronze shrink-0" />
          <span>Verified Family Recipient Accounts • Warmly Received by Tahmid &amp; Zunairah</span>
        </div>
      </div>

      {/* QR Modal */}
      <AnimatePresence>
        {activeQrModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setActiveQrModal(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm rounded-3xl p-6 bg-white border border-muhibbi-gold/40 shadow-2xl text-center"
            >
              <button
                type="button"
                onClick={() => setActiveQrModal(null)}
                className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-700"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-4">
                <h3 className="font-serif text-lg font-bold text-muhibbi-charcoal uppercase tracking-wider">
                  Scan to Send Salami
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  {activeQrModal === "bkash" ? "bKash" : "Nagad"} • {accounts[activeQrModal].name}
                </p>
              </div>

              {/* Styled QR placeholder canvas */}
              <div className="w-52 h-52 mx-auto rounded-2xl p-4 bg-stone-50 border border-stone-200 shadow-inner flex flex-col items-center justify-center">
                <div className="w-full h-full border-2 border-stone-800 p-3 flex flex-col justify-between">
                  <div className="flex justify-between">
                    <div className="w-9 h-9 border-4 border-stone-800 bg-stone-200" />
                    <div className="w-9 h-9 border-4 border-stone-800 bg-stone-200" />
                  </div>
                  <div className="font-mono text-center font-bold text-xs text-stone-800 tracking-widest my-auto">
                    {accounts[activeQrModal].number}
                  </div>
                  <div className="flex justify-between items-end">
                    <div className="w-9 h-9 border-4 border-stone-800 bg-stone-200" />
                    <div className="text-[9px] font-sans font-bold text-stone-700 uppercase">
                      {activeQrModal.toUpperCase()}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-2">
                <p className="text-xs font-mono text-stone-800 font-bold">
                  {accounts[activeQrModal].number}
                </p>
                <button
                  type="button"
                  onClick={() => handleCopy(activeQrModal, accounts[activeQrModal].number)}
                  className="w-full py-2.5 rounded-xl bg-muhibbi-bronze text-white font-serif text-xs uppercase tracking-wider font-semibold"
                >
                  {copiedKey === activeQrModal ? "Number Copied!" : "Copy Account Number"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
