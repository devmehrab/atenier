"use client";

import { motion } from "framer-motion";
import { X, Loader2 } from "lucide-react";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import PreOrderModal from "../checkout/PreOrderModal";

export default function CheckoutDrawer({
  isCartOpen,
  setIsCartOpen,
}: {
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
}) {
  const [settings, setSettings] = useState({
    currentPrice: 1250,
    isPreOrder: true,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch live pricing and fulfillment mode when the drawer opens
  useEffect(() => {
    if (isCartOpen) {
      const fetchSettings = async () => {
        try {
          const res = await fetch("/api/admin/product");
          if (res.ok) {
            const data = await res.json();
            setSettings({
              currentPrice: data.currentPrice,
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
    }
  }, [isCartOpen]);

  // Handler to open modal and close drawer simultaneously
  const handlePreOrderClick = () => {
    setIsCartOpen(false);
    setIsModalOpen(true);
  };

  return (
    <>
      {isCartOpen && (
        <motion.div
          key="cart-drawer"
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed top-0 right-0 h-full w-full md:w-[450px] bg-[#120f0e] z-[70] border-l border-white/5 p-8 md:p-12 flex flex-col"
        >
          <div className="flex justify-between items-center mb-12">
            <span className="text-sm tracking-widest uppercase text-[#c2a383]">
              {settings.isPreOrder ? "Pre-Order Allocation" : "Your Collection"}
            </span>
            <button
              onClick={() => setIsCartOpen(false)}
              className="text-[#e7e5e4] hover:text-[#c2a383] transition-colors"
            >
              <X strokeWidth={1.5} size={28} />
            </button>
          </div>

          {/* Dummy Cart Item */}
          <div className="flex gap-6 items-center mb-8 pb-8 border-b border-white/5">
            <img
              src="hero.png" // Make sure this path is correct for your project
              alt="Wallet"
              className="w-24 h-24 object-cover rounded-sm bg-[#0c0a09]"
            />
            <div className="flex flex-col">
              <h4 className="text-lg font-serif text-[#e7e5e4] mb-1">
                Chain Wallet
              </h4>
              <p className="text-xs text-[#78716c] mb-3">Dark Brown</p>
              <div className="flex justify-between items-center w-full">
                {isLoading ? (
                  <span className="text-sm font-medium text-[#c2a383] animate-pulse">
                    Loading...
                  </span>
                ) : (
                  <span className="text-sm font-medium text-[#c2a383]">
                    ৳{settings.currentPrice} BDT
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Cart Footer / Checkout */}
          <div className="mt-auto pt-8">
            <div className="flex justify-between items-center mb-6 text-[#e7e5e4]">
              <span className="text-sm uppercase tracking-widest">
                Subtotal
              </span>
              <span className="text-xl font-serif">
                {isLoading ? (
                  <Loader2 size={20} className="animate-spin text-[#c2a383]" />
                ) : (
                  `৳${settings.currentPrice} BDT`
                )}
              </span>
            </div>

            {/* Dynamic Helper Text */}
            <p className="text-xs text-[#78716c] mb-8 leading-relaxed">
              {settings.isPreOrder
                ? "Secure your piece today. No payment is required until production is complete and ready to ship."
                : "Customer must pay 70 taka delivery charge advance on cash on delivery."}
            </p>

            {/* Dynamic Action Button */}
            {isLoading ? (
              <button
                disabled
                className="w-full py-4 bg-[#c2a383]/50 text-[#0c0a09] font-medium tracking-widest uppercase text-sm cursor-not-allowed flex justify-center items-center"
              >
                <Loader2 size={16} className="animate-spin mr-2" /> Loading
              </button>
            ) : settings.isPreOrder ? (
              <button
                onClick={handlePreOrderClick}
                className="w-full py-4 bg-[#c2a383] hover:bg-[#d4b595] text-[#0c0a09] font-medium tracking-widest uppercase text-sm transition-colors duration-300 block text-center"
              >
                Join Waitlist
              </button>
            ) : (
              <Link
                href="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="w-full py-4 bg-[#c2a383] hover:bg-[#d4b595] text-[#0c0a09] font-medium tracking-widest uppercase text-sm transition-colors duration-300 block text-center"
              >
                Proceed to Checkout
              </Link>
            )}
          </div>
        </motion.div>
      )}

      {/* Render the Portal Modal completely outside the drawer flow */}
      <PreOrderModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
