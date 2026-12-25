import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { ReactLenis } from "lenis/react";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0E6B43",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://eldicoproperty.in"),
  title:
    "Eldeco 7 Peaks Residences | 3 & 4 BHK Luxury Homes in Sector Omicron I, Greater Noida",
  description:
    "Explore Eldeco 7 Peaks Residences at Sector Omicron I, Greater Noida. Spread across 8 acres with 7 grand towers, offering spacious 3 & 4 BHK luxury apartments starting ₹1.84 Cr*. RERA: UPRERAPRJ106523/01/2026.",
  keywords: [
    "Eldeco 7 Peaks Residences",
    "Eldeco 7 Peaks Greater Noida",
    "Eldeco Sector Omicron I",
    "Eldeco Sector Omicron 1A",
    "3 BHK Flats Greater Noida",
    "4 BHK Luxury Apartments Greater Noida",
    "Eldeco 7 Peaks Price List",
    "Eldeco 7 Peaks Floor Plan",
    "UPRERAPRJ106523/01/2026",
  ],
  authors: [{ name: "Authorised Channel Partner — Eldeco 7 Peaks" }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://eldicoproperty.in/7peaks",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://eldicoproperty.in/7peaks",
    siteName: "Eldeco 7 Peaks Residences",
    title: "Eldeco 7 Peaks Residences | 3 & 4 BHK Luxury Homes, Greater Noida",
    description:
      "8-acre luxury residential development in Sector Omicron I, Greater Noida. 7 standalone towers, 4 corner homes per floor. Starting ₹1.84 Cr*.",
    images: [
      {
        url: "/7peaks/banners/banner1.png",
        width: 1200,
        height: 630,
        alt: "Eldeco 7 Peaks Residences — Sector Omicron I, Greater Noida",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eldeco 7 Peaks Residences | Greater Noida",
    description:
      "Spacious 3 & 4 BHK luxury residences across 8 acres in Sector Omicron I, Greater Noida. Starting ₹1.84 Cr*.",
    images: ["/7peaks/banners/banner1.png"],
  },
  other: {
    "rera-registration": "UPRERAPRJ106523/01/2026",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans bg-canvas text-ink antialiased selection:bg-brand selection:text-white">
        <ReactLenis
          root
          options={{
            lerp: 0.09,
            duration: 1.2,
            smoothWheel: true,
          }}
        >
          {children}
        </ReactLenis>
      </body>
    </html>
  );
}