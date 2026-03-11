"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import PreOrderModal from "./checkout/PreOrderModal";

export default function LuxuryCheckout() {
  const [settings, setSettings] = useState({
    currentPrice: 1250,
    previousPrice: 3200,
    isPreOrder: true,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Fetch live pricing and fulfillment mode on load
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch("/api/admin/product");
        if (res.ok) {
          const data = await res.json();
          setSettings({
            currentPrice: data.currentPrice,
            previousPrice: data.previousPrice,
            isPreOrder: data.isPreOrder,
          });
        }
      } catch (error) {
        console.error("Failed to load store settings", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchSettings();
  }, []);

  return (
    <section
      id="purchase"
      className="relative py-40 px-6 bg-[#120f0e] border-t border-[#c2a383]/10 flex flex-col items-center justify-center text-center z-10"
    >
      <div className="max-w-xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-[#c2a383] tracking-[0.2em] uppercase text-xs font-semibold mb-6"
        >
          {settings.isPreOrder ? "Exclusive Allocation" : "Limited Allocation"}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-4xl md:text-5xl font-serif text-[#e7e5e4] mb-8"
        >
          The Retro Chain Wallet
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className={`mb-12 transition-opacity duration-500 ${
            isLoading ? "opacity-0" : "opacity-100"
          }`}
        >
          <span className="text-2xl text-[#a8a29e] font-serif line-through mr-4 font-light">
            ৳{settings.previousPrice}
          </span>
          <span className="text-3xl font-serif text-[#e7e5e4]">
            ৳{settings.currentPrice} BDT
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          {isLoading ? (
            <div className="px-12 py-5 bg-[#c2a383]/50 text-[#0c0a09] font-medium tracking-widest uppercase text-sm">
              Loading...
            </div>
          ) : settings.isPreOrder ? (
            // PRE-ORDER MODE: Opens the Modal
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-block group relative px-12 py-5 bg-[#c2a383] text-[#0c0a09] font-medium tracking-widest uppercase text-sm overflow-hidden transition-all hover:bg-[#d4b595]"
            >
              <span className="relative z-10 group-hover:text-black transition-colors duration-300">
                Pre Order Now
              </span>
              <div className="absolute inset-0 h-full w-full scale-0 rounded-2xl transition-all duration-300 group-hover:scale-100 group-hover:bg-white/20 z-0" />
            </button>
          ) : (
            // LIVE MODE: Goes to the normal checkout page
            <Link
              href="/checkout"
              className="inline-block group relative px-12 py-5 bg-[#c2a383] text-[#0c0a09] font-medium tracking-widest uppercase text-sm overflow-hidden transition-all hover:bg-[#d4b595]"
            >
              <span className="relative z-10 group-hover:text-black transition-colors duration-300">
                Acquire the Piece
              </span>
              <div className="absolute inset-0 h-full w-full scale-0 rounded-2xl transition-all duration-300 group-hover:scale-100 group-hover:bg-white/20 z-0" />
            </Link>
          )}
        </motion.div>
        <PreOrderModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </div>
    </section>
  );
}
