import type { Metadata } from "next";
import { Kaisei_Decol, Figtree } from "next/font/google";
import "./globals.css";

// Premium Serif for Headings (Elegant, High-Contrast, Editorial)
const playfair = Kaisei_Decol({
  weight: "400",
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

// Clean Sans-Serif for Body & UI (Modern, Legible, Great for wide-tracking uppercase)
const montserrat = Figtree({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

// Comprehensive Luxury SEO Metadata
export const metadata: Metadata = {
  title: {
    default: "Atenier | The Retro Chain Wallet",
    template: "%s | Atenier",
  },
  description:
    "Discover Atenier. Born from the rugged elegance of classic Americana and the tailored refinement of European design. Premium men's leather chain wallets crafted for the modern era.",
  keywords: [
    "Atenier",
    "men's leather wallet",
    "chain wallet",
    "vintage wallet",
    "horizontal zipper wallet",
    "biker wallet",
    "premium PU leather",
    "polyurethane leather",
    "retro Americana wallet",
  ],
  authors: [{ name: "Atenier" }],
  creator: "Atenier",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.atenier.com", // Replace with your actual domain
    title: "Atenier | The Artisan Chain Wallet",
    description:
      "A nod to the golden era. Premium men's polyurethane leather chain wallets combining Americana heritage with European minimalism.",
    siteName: "Atenier",
    images: [
      {
        url: "/full.png", // Make sure this image exists in your public folder for social sharing
        width: 1200,
        height: 630,
        alt: "Atenier Chain Wallet",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Atenier | The Artisan Chain Wallet",
    description:
      "Premium men's polyurethane leather chain wallets crafted for the modern era.",
    images: ["/full.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${montserrat.variable} antialiased bg-[#0c0a09]`}
      >
        {children}
      </body>
    </html>
  );
}
