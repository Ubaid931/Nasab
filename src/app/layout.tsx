import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nasab — Kashmiri Surname & Lineage Card",
  description:
    "Trace the historical etymology, traditional lineage, stronghold districts, and cultural notes behind your Kashmiri surname. Download a refined 9:16 Story card instantly.",
  keywords: [
    "Kashmiri surnames",
    "Kashmiri lineage",
    "Koshur kram",
    "Nasab",
    "Kashmir heritage",
    "Kashmiri roots",
  ],
  openGraph: {
    title: "Nasab — Kashmiri Surname & Lineage Card",
    description:
      "Trace the lineage and roots behind your Kashmiri surname and share a refined 9:16 Story card.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nasab — Kashmiri Surname & Lineage Card",
    description:
      "Trace the lineage and roots behind your Kashmiri surname and share a refined 9:16 Story card.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF7F2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-parchment text-charcoal font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
