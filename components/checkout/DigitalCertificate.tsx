"use client";

import { useRef, useState } from "react";
import { toJpeg } from "html-to-image";
import { Download, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

interface CertificateProps {
  customerName: string;
  orderNumber: string;
  isPreOrder: boolean;
  date: string;
}

export default function DigitalCertificate({
  customerName,
  orderNumber,
  isPreOrder,
  date,
}: CertificateProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    if (!cardRef.current) return;
    setIsDownloading(true);

    try {
      const dataUrl = await toJpeg(cardRef.current, {
        quality: 1.0,
        pixelRatio: 3,
        filter: (node) => {
          if (node.nodeName === "BR") return false;
          return true;
        },
      });

      const link = document.createElement("a");
      link.download = `Atenier-${orderNumber}.jpg`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("Failed to generate certificate", error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 w-full mt-8 mb-4 sm:px-0">
      {/* THE CARD */}
      <div
        ref={cardRef}
        className="relative w-full max-w-[500px] overflow-hidden rounded-sm shadow-2xl p-[1px] bg-gradient-to-br from-[#c2a383]/40 via-[#120f0e] to-[#c2a383]/10"
        style={{ fontFamily: "sans-serif" }}
      >
        <div className="relative w-full h-full bg-[#120f0e] flex flex-col justify-between p-5 sm:p-8 md:p-10 z-10">
          {/* Subtle noise texture overlay */}
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage:
                'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
            }}
          />

          {/* Top Row: Brand & Mode */}
          <div className="flex justify-between items-start z-10 border-b border-[#c2a383]/20 pb-3 sm:pb-4">
            <div>
              <h2 className="text-lg sm:text-2xl font-serif text-[#e7e5e4] tracking-widest uppercase leading-none">
                Atenier
              </h2>
              <p className="text-[6px] sm:text-[8px] text-[#c2a383] uppercase tracking-[0.3em] mt-1.5">
                Vintage Goods
              </p>
            </div>
            <div className="text-right">
              <p className="text-[6px] sm:text-[8px] text-[#78716c] uppercase tracking-[0.2em] mb-1">
                Document Type
              </p>
              <p className="text-[10px] sm:text-xs font-serif text-[#c2a383] uppercase tracking-widest">
                {isPreOrder ? "Waitlist Entry" : "Acquisition Request"}
              </p>
            </div>
          </div>

          {/* Middle Row: The Safe & Premium Statement */}
          <div className="z-10 py-4 sm:py-6 text-center">
            <p className="text-[8px] w-full sm:text-[10px] text-[#a8a29e] uppercase tracking-widest leading-relaxed px-4">
              We acknowledge the request from
              <span className="text-sm sm:text-base font-serif text-[#e7e5e4] font-bold normal-case block mb-2 my-1 sm:my-2">
                {customerName || "Est. Patron"}
              </span>
              for The Retro Chain Wallet.
              <span className="block h-1"></span>
              {isPreOrder
                ? "Your place on our waitlist is warmly reserved."
                : "Your piece will be prepared upon final confirmation."}
            </p>
          </div>

          {/* Bottom Row: Details & Signatures */}
          <div className="flex justify-between items-end z-10 pt-3 sm:pt-4">
            <div className="flex flex-col gap-1">
              <span className="text-[6px] sm:text-[7px] text-[#78716c] uppercase tracking-[0.2em]">
                Allocation Code
              </span>
              <span className="font-mono text-xs sm:text-sm tracking-widest text-[#e7e5e4]">
                {orderNumber}
              </span>
            </div>

            <div className="flex flex-col gap-1 text-right">
              <span className="text-[6px] sm:text-[7px] text-[#78716c] uppercase tracking-[0.2em]">
                Date of Entry
              </span>
              <span className="font-mono text-[10px] sm:text-xs text-[#a8a29e]">
                {date}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Download Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleDownload}
        disabled={isDownloading}
        className="group relative px-8 py-4 bg-[#c2a383] text-[#0c0a09] font-medium tracking-widest uppercase text-xs overflow-hidden transition-all hover:bg-[#d4b595] disabled:opacity-70 disabled:hover:bg-[#c2a383] flex items-center gap-3"
      >
        {isDownloading ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Generating Asset...
          </>
        ) : (
          <>
            <Download size={16} />
            Save Digital Card
          </>
        )}
      </motion.button>
    </div>
  );
}
