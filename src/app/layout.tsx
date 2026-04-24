import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://riyarohini.com"),
  title: {
    default: "Riya Rohini — Growth-Focused Social Media Manager",
    template: "%s · Riya Rohini",
  },
  description:
    "I help real estate & lifestyle brands turn content into conversions. 6.7M+ Meta Ads impressions, 464% Instagram growth, +23% bookings YoY.",
  keywords: [
    "Social Media Manager",
    "Meta Ads Specialist",
    "Real Estate Marketing",
    "Instagram Growth",
    "Content Strategy",
    "Performance Marketing India",
    "Riya Rohini",
  ],
  authors: [{ name: "Riya Rohini" }],
  openGraph: {
    title: "Riya Rohini — Growth-Focused Social Media Manager",
    description:
      "Real estate & lifestyle brand growth on Meta. 6.7M+ impressions delivered. +23% bookings YoY.",
    type: "website",
    locale: "en_IN",
    siteName: "Riya Rohini",
  },
  twitter: {
    card: "summary_large_image",
    title: "Riya Rohini — Social Media Manager",
    description:
      "Turning content into conversions for real estate & lifestyle brands.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#08070d",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
