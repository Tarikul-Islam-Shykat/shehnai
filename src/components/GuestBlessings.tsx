"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MessageSquareHeart, Send, Heart } from "lucide-react";
import confetti from "canvas-confetti";

interface Blessing {
  id: string;
  name: string;
  relation: string;
  message: string;
  time: string;
}

const INITIAL_BLESSINGS: Blessing[] = [
  {
    id: "1",
    name: "Tanvir Ahmed & Family",
    relation: "Cousin (Groom's Side)",
    message:
      "May Allah bless your new journey with endless barakah, happiness, and peace! Looking forward to celebrating with everyone at the Holud!",
    time: "2 hours ago",
  },
  {
    id: "2",
    name: "Dr. Farhana Yasmin",
    relation: "Aunt (Bride's Side)",
    message:
      "MashaAllah, warmest congratulations and heartfelt prayers for Tahmid and Zunairah. May this union bring immense joy to both families.",
    time: "Yesterday",
  },
  {
    id: "3",
    name: "Fahim & Samiha",
    relation: "University Friends",
    message:
      "From IBA days to this glorious milestone! Truly an exquisite wedding portal. Cannot wait for the Nikah banquet!",
    time: "2 days ago",
  },
];

export const GuestBlessings: React.FC = () => {
  const [blessings, setBlessings] = useState<Blessing[]>(INITIAL_BLESSINGS);
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newBlessing: Blessing = {
      id: Date.now().toString(),
      name: name.trim(),
      relation: relation.trim() || "Well-wisher",
      message: message.trim(),
      time: "Just now",
    };

    setBlessings([newBlessing, ...blessings]);
    setName("");
    setRelation("");
    setMessage("");
    setSubmitted(true);

    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ["#C5A880", "#73543B", "#FAF7F2", "#881A2B"],
      });
    } catch {
      // fallback
    }

    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section className="py-20 px-4 md:px-8 max-w-4xl mx-auto">
      <div className="text-center space-y-2 mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-muhibbi-sand text-muhibbi-bronze text-xs font-serif uppercase tracking-widest font-medium">
          <MessageSquareHeart className="w-3.5 h-3.5 text-muhibbi-bronze" />
          <span>Warm Prayers &amp; Wishes</span>
        </div>
        <h2 className="font-serif text-3xl md:text-5xl font-normal text-muhibbi-charcoal">
          Guestbook &amp; Well Wishes
        </h2>
        <p className="font-serif italic text-sm md:text-base text-stone-600 max-w-md mx-auto pt-1">
          Leave your heartfelt prayers and congratulations for Tahmid &amp; Zunairah.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Form Card */}
        <div className="rounded-3xl p-6 md:p-8 bg-white border border-muhibbi-gold/30 shadow-lg">
          <h3 className="font-serif text-lg font-semibold text-muhibbi-charcoal mb-4 flex items-center gap-2">
            <Heart className="w-4 h-4 text-rose-500" />
            <span>Send a Blessing</span>
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-sans uppercase tracking-widest text-stone-500 mb-1">
                Your Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Asif Mahmud"
                className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-stone-900 placeholder-stone-400 text-sm focus:outline-none focus:border-muhibbi-gold focus:bg-white transition-colors"
              />
            </div>

            <div>
              <label className="block text-[11px] font-sans uppercase tracking-widest text-stone-500 mb-1">
                Relationship / Side
              </label>
              <input
                type="text"
                value={relation}
                onChange={(e) => setRelation(e.target.value)}
                placeholder="e.g. Groom's Friend / Bride's Family"
                className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-stone-900 placeholder-stone-400 text-sm focus:outline-none focus:border-muhibbi-gold focus:bg-white transition-colors"
              />
            </div>

            <div>
              <label className="block text-[11px] font-sans uppercase tracking-widest text-stone-500 mb-1">
                Your Prayers or Message
              </label>
              <textarea
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your prayers, memories, or sweet message..."
                className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-stone-900 placeholder-stone-400 text-sm focus:outline-none focus:border-muhibbi-gold focus:bg-white transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-muhibbi-bronze text-white font-serif text-xs uppercase tracking-wider font-semibold shadow-md hover:bg-muhibbi-bronze-dark active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{submitted ? "Blessing Sent! ✨" : "Send Blessing"}</span>
            </button>
          </form>
        </div>

        {/* Live Messages List */}
        <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1">
          {blessings.map((b) => (
            <motion.div
              key={b.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-5 rounded-2xl bg-white border border-stone-200 shadow-sm space-y-2"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-serif font-bold text-sm text-muhibbi-charcoal">{b.name}</h4>
                  <span className="text-[11px] text-stone-400 font-sans">{b.relation}</span>
                </div>
                <span className="text-[10px] text-stone-400 font-sans">{b.time}</span>
              </div>
              <p className="text-xs text-stone-700 leading-relaxed font-serif italic">
                &ldquo;{b.message}&rdquo;
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
