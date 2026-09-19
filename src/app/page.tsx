"use client";

import React, { useRef } from "react";
import { RoyalDoorOpening } from "@/components/RoyalDoorOpening";
import { HeroSection } from "@/components/HeroSection";
import { MultiEventItinerary } from "@/components/MultiEventItinerary";
import { DigitalSalamiRegistry } from "@/components/DigitalSalamiRegistry";
import { GuestBlessings } from "@/components/GuestBlessings";
import { ViralFooter } from "@/components/ViralFooter";
import { weddingData } from "@/data/weddingData";

export default function WeddingInvitationPage() {
  const itineraryRef = useRef<HTMLDivElement>(null);
  const salamiRef = useRef<HTMLDivElement>(null);

  const scrollToItinerary = () => {
    const el = document.getElementById("itinerary");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToSalami = () => {
    const el = document.getElementById("salami");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen relative bg-muhibbi-ivory text-muhibbi-charcoal">
      {/* 3D ARCHITECTURAL DOOR UNVEILING */}
      <RoyalDoorOpening
        monogram={weddingData.monogram}
        coupleNames={`${weddingData.groom.name.split(" ")[0]} & ${weddingData.bride.name.split(" ")[0]}`}
        dateStr="Dhaka, Bangladesh"
      />

      {/* EDITORIAL HERO SECTION */}
      <HeroSection
        data={weddingData}
        onScrollToItinerary={scrollToItinerary}
        onScrollToSalami={scrollToSalami}
      />

      {/* MULTI-DAY WEDDING ITINERARY */}
      <div ref={itineraryRef}>
        <MultiEventItinerary events={weddingData.events} />
      </div>

      {/* VERIFIED DIGITAL SALAMI REGISTRY */}
      <div ref={salamiRef}>
        <DigitalSalamiRegistry accounts={weddingData.salamiAccounts} />
      </div>

      {/* GUESTBOOK & WELL WISHES */}
      <GuestBlessings />

      {/* BOUTIQUE VIRAL FOOTER */}
      <ViralFooter />
    </main>
  );
}
