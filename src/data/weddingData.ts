export interface WeddingEvent {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  dayName: string;
  dayNumber: string;
  monthYear: string;
  time: string;
  isoDate: string;
  venueName: string;
  venueAddress: string;
  dressCode: string;
  dressColorHighlight: string;
  image: string;
  mapsUrl: string;
  uberDestinationUrl: string;
  details: string[];
}

export interface WeddingData {
  bismillahArabic: string;
  bismillahEnglish: string;
  groom: {
    name: string;
    parents: string;
  };
  bride: {
    name: string;
    parents: string;
  };
  monogram: string;
  weddingDateRange: string;
  locationHeader: string;
  invitationNote: string;
  heroImage: string;
  events: WeddingEvent[];
  salamiAccounts: {
    bkash: {
      number: string;
      name: string;
      type: string;
      note: string;
    };
    nagad: {
      number: string;
      name: string;
      type: string;
      note: string;
    };
  };
}

export const weddingData: WeddingData = {
  bismillahArabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  bismillahEnglish: "In the Name of Allah, the Most Beneficent, the Most Merciful",
  groom: {
    name: "Tahmid Rahman",
    parents: "Son of Engr. Shafiqur Rahman & Begum Sultana",
  },
  bride: {
    name: "Zunairah Khan",
    parents: "Daughter of Dr. Tariqul Islam Khan & Rasheda Khanam",
  },
  monogram: "T & Z",
  weddingDateRange: "December 18 – 23, 2026",
  locationHeader: "Dhaka, Bangladesh",
  invitationNote:
    "With the divine blessings of Almighty Allah and the love of our families, we joyfully invite you to share in our happiness as we unite in marriage.",
  heroImage: "/images/modern_couple.jpg",
  events: [
    {
      id: "holud",
      category: "Celebration of Colors",
      title: "Gaye Holud Soirée",
      subtitle: "An evening of turmeric blessings, vibrant marigolds & live acoustic music",
      dayName: "Friday",
      dayNumber: "18",
      monthYear: "December 2026",
      time: "06:30 PM Onwards",
      isoDate: "2026-12-18T18:30:00+06:00",
      venueName: "The Glass House, Gulshan Club Lawn",
      venueAddress: "House 24, Road 113/A, Gulshan-2, Dhaka",
      dressCode: "Festive Shades of Mustard, Marigold & Olive Zari",
      dressColorHighlight: "from-amber-400 to-yellow-600",
      image: "/images/gaye_holud.jpg",
      mapsUrl: "https://maps.google.com/?q=Gulshan+Club+Dhaka",
      uberDestinationUrl:
        "https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[formatted_address]=Gulshan%20Club%2C%20Dhaka",
      details: [
        "Traditional turmeric blessing ceremony by elders & family",
        "Bengali sweetmeat banquet & artisanal street food stalls",
        "Family acoustic performances & folk dhol rhythms",
      ],
    },
    {
      id: "mehendi",
      category: "Henna & Sangeet",
      title: "Mehendi & Sangeet Night",
      subtitle: "Intimate henna artistry, sufi melodies & candlelit terrace dining",
      dayName: "Saturday",
      dayNumber: "19",
      monthYear: "December 2026",
      time: "07:00 PM Onwards",
      isoDate: "2026-12-19T19:00:00+06:00",
      venueName: "Skyline Terrace, Le Méridien Dhaka",
      venueAddress: "79/A Commercial Area, Airport Road, Nikunja-2, Dhaka",
      dressCode: "Pastel Florals, Emerald Green & Contemporary Lucknowi",
      dressColorHighlight: "from-emerald-500 to-teal-700",
      image: "/images/gaye_holud.jpg",
      mapsUrl: "https://maps.google.com/?q=Le+Meridien+Dhaka",
      uberDestinationUrl:
        "https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[formatted_address]=Le%20Meridien%20Dhaka",
      details: [
        "Master Henna artists for all guests throughout the night",
        "Sufi musical troupe & interactive acoustic session",
        "Live gourmet kebab stations & Kashmiri chai bar",
      ],
    },
    {
      id: "reception",
      category: "The Grand Union",
      title: "Nikah & Grand Royal Reception",
      subtitle: "The sacred vows, exchange of rings & grand celebratory banquet",
      dayName: "Monday",
      dayNumber: "21",
      monthYear: "December 2026",
      time: "07:30 PM Onwards",
      isoDate: "2026-12-21T19:30:00+06:00",
      venueName: "Palm View Grand Ballroom, Army Golf Club",
      venueAddress: "Airport Road, Dhaka Cantonment, Dhaka",
      dressCode: "Black Tie & Regal Traditional (Crimson Jamdani / Sherwani)",
      dressColorHighlight: "from-rose-600 to-red-950",
      image: "/images/reception_ballroom.jpg",
      mapsUrl: "https://maps.google.com/?q=Army+Golf+Club+Dhaka",
      uberDestinationUrl:
        "https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[formatted_address]=Army%20Golf%20Club%2C%20Dhaka",
      details: [
        "Solemn Nikah ceremony & prayer of marital blessing",
        "Formal couple entrance under floral canopy",
        "Signature Royal Nawabi Kacchi feast & dessert lounge",
      ],
    },
    {
      id: "boubhaat",
      category: "Walima Feast",
      title: "Bou Bhaat & Walima Banquet",
      subtitle: "Welcoming the bride and celebrating lifelong companionship",
      dayName: "Wednesday",
      dayNumber: "23",
      monthYear: "December 2026",
      time: "01:00 PM Afternoon Banquet",
      isoDate: "2026-12-23T13:00:00+06:00",
      venueName: "Senakunja Grand Hall",
      venueAddress: "Dhaka Cantonment, Mohakhali, Dhaka",
      dressCode: "Formal Traditional & Contemporary Suiting",
      dressColorHighlight: "from-amber-600 to-amber-900",
      image: "/images/reception_ballroom.jpg",
      mapsUrl: "https://maps.google.com/?q=Senakunja+Dhaka",
      uberDestinationUrl:
        "https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[formatted_address]=Senakunja%2C%20Dhaka",
      details: [
        "Traditional Walima feast welcoming Zunairah to the Rahman family",
        "Family photography portraits & farewell blessings",
        "Traditional Dhaka Borhani, Roast, and Firni bar",
      ],
    },
  ],
  salamiAccounts: {
    bkash: {
      number: "01711-234567",
      name: "Tahmid Rahman",
      type: "Personal Account",
      note: "Ref: Salami / Couple Wish",
    },
    nagad: {
      number: "01819-876543",
      name: "Tahmid Rahman",
      type: "Personal Account",
      note: "Ref: Blessings",
    },
  },
};
