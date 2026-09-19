import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tahmid & Zunairah | The Wedding Celebration",
  description:
    "Join us in celebrating the wedding union of Tahmid & Zunairah across Dhaka. Complete event schedule, venue navigation, and digital gift registry.",
  openGraph: {
    title: "Tahmid & Zunairah's Wedding Celebration",
    description: "December 18 – 23, 2026 • Dhaka, Bangladesh",
    images: ["/images/modern_couple.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&family=Amiri:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-muhibbi-ivory text-muhibbi-charcoal antialiased selection:bg-muhibbi-gold selection:text-white">
        {children}
      </body>
    </html>
  );
}
