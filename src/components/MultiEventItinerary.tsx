"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Clock,
  MapPin,
  Navigation,
  Car,
  CalendarPlus,
  CheckCircle2,
} from "lucide-react";
import { WeddingEvent } from "@/data/weddingData";

interface MultiEventItineraryProps {
  events: WeddingEvent[];
}

export const MultiEventItinerary: React.FC<MultiEventItineraryProps> = ({ events }) => {
  const [activeTab, setActiveTab] = useState<string>(events[0].id);

  const currentEvent = events.find((e) => e.id === activeTab) || events[0];

  const generateGoogleCalendarUrl = (event: WeddingEvent) => {
    const startDate = new Date(event.isoDate);
    const endDate = new Date(startDate.getTime() + 4 * 60 * 60 * 1000);
    const formatGDate = (d: Date) => d.toISOString().replace(/-|:|\.\d\d\d/g, "");

    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: `${event.title} • Tahmid & Zunairah's Wedding`,
      dates: `${formatGDate(startDate)}/${formatGDate(endDate)}`,
      details: `${event.subtitle}\nDress Code: ${event.dressCode}\nVenue: ${event.venueName}, ${event.venueAddress}`,
      location: `${event.venueName}, ${event.venueAddress}`,
    });

    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  };

  const downloadIcsFile = (event: WeddingEvent) => {
    const startDate = new Date(event.isoDate);
    const endDate = new Date(startDate.getTime() + 4 * 60 * 60 * 1000);
    const formatIcsDate = (d: Date) => d.toISOString().replace(/-|:|\.\d\d\d/g, "");

    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Shehnai Luxury Wedding//EN",
      "BEGIN:VEVENT",
      `SUMMARY:${event.title} - Tahmid & Zunairah's Wedding`,
      `DESCRIPTION:${event.subtitle}\\nDress Code: ${event.dressCode}`,
      `LOCATION:${event.venueName}, ${event.venueAddress}`,
      `DTSTART:${formatIcsDate(startDate)}`,
      `DTEND:${formatIcsDate(endDate)}`,
      "STATUS:CONFIRMED",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${event.id}_wedding_event.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="itinerary" className="py-24 px-4 md:px-8 max-w-5xl mx-auto">
      {/* SECTION HEADER */}
      <div className="text-center space-y-2 mb-12">
        <span className="font-serif text-xs md:text-sm uppercase tracking-[0.3em] text-muhibbi-bronze font-medium">
          WEDDING ITINERARY
        </span>
        <h2 className="font-serif text-3xl md:text-5xl font-normal text-muhibbi-charcoal">
          The Celebrations &amp; Rituals
        </h2>
        <div className="w-16 h-0.5 bg-muhibbi-gold mx-auto mt-4" />
        <p className="font-serif italic text-sm md:text-base text-stone-600 max-w-md mx-auto pt-1">
          Four distinct celebrations uniting family and cherished friends across Dhaka.
        </p>
      </div>

      {/* EVENT TABS SELECTOR */}
      <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto pb-4 no-scrollbar">
        {events.map((evt) => {
          const isActive = evt.id === activeTab;
          return (
            <button
              key={evt.id}
              onClick={() => setActiveTab(evt.id)}
              className={`px-5 py-3 rounded-full whitespace-nowrap transition-all duration-300 flex-shrink-0 text-xs md:text-sm font-serif tracking-wider uppercase border ${
                isActive
                  ? "bg-muhibbi-bronze text-white border-muhibbi-bronze shadow-lg"
                  : "bg-white text-stone-600 border-stone-200 hover:border-muhibbi-gold hover:text-muhibbi-bronze shadow-sm"
              }`}
            >
              <span>{evt.title.split(" ")[0]} {evt.title.split(" ")[1] || ""}</span>
            </button>
          );
        })}
      </div>

      {/* ACTIVE EVENT CARD */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentEvent.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.4 }}
          className="mt-8 rounded-3xl overflow-hidden bg-white border border-muhibbi-gold/30 shadow-2xl"
        >
          {/* Visual Banner */}
          <div className="relative h-64 md:h-80 w-full overflow-hidden">
            <Image
              src={currentEvent.image}
              alt={currentEvent.title}
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 900px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

            <div className="absolute top-5 left-5">
              <span className="px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-muhibbi-bronze font-serif text-xs uppercase tracking-widest font-medium shadow-sm">
                {currentEvent.category}
              </span>
            </div>

            <div className="absolute bottom-5 left-5 right-5 text-white">
              <h3 className="font-serif text-2xl md:text-4xl font-normal drop-shadow">
                {currentEvent.title}
              </h3>
              <p className="text-white/90 text-xs md:text-sm font-serif italic mt-1 drop-shadow">
                {currentEvent.subtitle}
              </p>
            </div>
          </div>

          {/* Event Content Grid */}
          <div className="p-6 md:p-10 space-y-8">
            {/* Muhibbi-Style Date Badge & Timing Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center p-5 rounded-2xl bg-muhibbi-ivory border border-muhibbi-gold/30">
              {/* Date Block */}
              <div className="flex items-center gap-4 border-b md:border-b-0 md:border-r border-muhibbi-gold/30 pb-3 md:pb-0 md:pr-4">
                <div className="w-14 h-14 rounded-2xl bg-muhibbi-bronze text-white flex flex-col items-center justify-center shrink-0 shadow-md">
                  <span className="text-[10px] font-sans uppercase tracking-widest">
                    {currentEvent.dayName.slice(0, 3)}
                  </span>
                  <span className="font-serif text-xl font-bold leading-none">
                    {currentEvent.dayNumber}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-sans uppercase tracking-widest text-stone-500 block">
                    DATE
                  </span>
                  <p className="font-serif text-sm font-semibold text-muhibbi-charcoal">
                    {currentEvent.dayName}, {currentEvent.dayNumber} {currentEvent.monthYear}
                  </p>
                </div>
              </div>

              {/* Time Block */}
              <div className="flex items-center gap-3 border-b md:border-b-0 md:border-r border-muhibbi-gold/30 pb-3 md:pb-0 md:pr-4">
                <Clock className="w-5 h-5 text-muhibbi-bronze shrink-0" />
                <div>
                  <span className="text-[10px] font-sans uppercase tracking-widest text-stone-500 block">
                    TIME
                  </span>
                  <p className="font-serif text-sm font-semibold text-muhibbi-charcoal">
                    {currentEvent.time}
                  </p>
                </div>
              </div>

              {/* Venue Block */}
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-muhibbi-bronze shrink-0" />
                <div>
                  <span className="text-[10px] font-sans uppercase tracking-widest text-stone-500 block">
                    VENUE
                  </span>
                  <p className="font-serif text-sm font-semibold text-muhibbi-charcoal leading-tight">
                    {currentEvent.venueName}
                  </p>
                  <p className="text-[11px] text-stone-500 mt-0.5">{currentEvent.venueAddress}</p>
                </div>
              </div>
            </div>

            {/* Dress Code Palette Recommendation */}
            <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div
                  className={`w-9 h-9 rounded-full bg-gradient-to-r ${currentEvent.dressColorHighlight} border-2 border-white shadow-md shrink-0`}
                />
                <div>
                  <span className="text-[10px] font-sans uppercase tracking-widest text-stone-500 block">
                    Suggested Attire &amp; Palette
                  </span>
                  <p className="font-serif text-sm md:text-base text-muhibbi-charcoal font-medium">
                    {currentEvent.dressCode}
                  </p>
                </div>
              </div>
              <span className="text-xs px-4 py-1.5 rounded-full bg-muhibbi-sand text-muhibbi-bronze font-serif font-medium">
                Traditional Festive
              </span>
            </div>

            {/* Ceremony Highlights */}
            <div className="space-y-3">
              <span className="text-xs font-sans uppercase tracking-widest text-stone-500 block font-medium">
                Ceremony Itinerary Highlights:
              </span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {currentEvent.details.map((detail, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-muhibbi-ivory/80 border border-muhibbi-gold/20 flex items-start gap-2.5 text-xs font-serif text-stone-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-muhibbi-bronze shrink-0 mt-0.5" />
                    <span className="leading-snug">{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ACTION BUTTONS: NAVIGATION & CALENDAR SYNC */}
            <div className="pt-6 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4">
              {/* Maps & Uber buttons */}
              <div className="flex items-center gap-2.5 flex-wrap">
                <a
                  href={currentEvent.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-muhibbi-bronze text-white font-serif text-xs uppercase tracking-wider shadow-sm hover:bg-muhibbi-bronze-dark active:scale-95 transition-all"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Google Maps</span>
                </a>
                <a
                  href={currentEvent.uberDestinationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-stone-300 text-stone-700 font-serif text-xs uppercase tracking-wider hover:bg-stone-50 active:scale-95 transition-all shadow-sm"
                >
                  <Car className="w-3.5 h-3.5 text-muhibbi-bronze" />
                  <span>Ride via Uber</span>
                </a>
              </div>

              {/* 1-Click Calendar Sync */}
              <div className="flex items-center gap-2">
                <a
                  href={generateGoogleCalendarUrl(currentEvent)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-muhibbi-ivory border border-muhibbi-gold/40 text-muhibbi-bronze text-xs font-serif hover:bg-muhibbi-sand transition-colors"
                  title="Add to Google Calendar"
                >
                  <CalendarPlus className="w-3.5 h-3.5 text-muhibbi-bronze" />
                  <span>Google Cal</span>
                </a>
                <button
                  type="button"
                  onClick={() => downloadIcsFile(currentEvent)}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-muhibbi-ivory border border-muhibbi-gold/40 text-muhibbi-bronze text-xs font-serif hover:bg-muhibbi-sand transition-colors"
                  title="Download Apple / Outlook .ics file"
                >
                  <Calendar className="w-3.5 h-3.5 text-muhibbi-bronze" />
                  <span>Apple iCal</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
};
