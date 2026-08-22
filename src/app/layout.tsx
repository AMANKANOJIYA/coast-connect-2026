import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Coast Connect Workshop 2026 — Coastal Shipping Act, 2025",
  description:
    "National Workshop on the Coastal Shipping Act, 2025. 22–23 August 2026 at Gujarat Maritime University, Gandhinagar. Organized by GMU and the Directorate General of Maritime Administration (DGMA).",
  keywords: [
    "Coastal Shipping Act 2025",
    "Coast Connect",
    "Gujarat Maritime University",
    "DGMA",
    "maritime workshop",
    "India coastal shipping",
    "blue economy",
  ],
  openGraph: {
    title: "Coast Connect Workshop 2026",
    description:
      "Coastal Shipping Act, 2025 — Navigating India's Maritime Future. 22–23 August 2026 at Gujarat Maritime University, Gandhinagar.",
    type: "website",
    locale: "en_IN",
    siteName: "Coast Connect Workshop 2026",
  },
  twitter: {
    card: "summary_large_image",
    title: "Coast Connect Workshop 2026",
    description:
      "National Workshop on the Coastal Shipping Act, 2025 — 22–23 August 2026, GMU Gandhinagar.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} h-full`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="flex min-h-full flex-col antialiased">
        <div className="bg-red-600 text-white text-center text-sm font-semibold py-2 px-4">
          Registration for Coast Connect Workshop 2026 is now closed. Thank you for your interest!
        </div>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
