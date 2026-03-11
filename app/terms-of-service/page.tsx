"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-[#0c0a09] text-[#e7e5e4] font-sans selection:bg-[#c2a383] selection:text-[#0c0a09]">
      {/* Minimal Header */}
      <header className="px-6 py-8 md:px-12 border-b border-white/5 flex items-center justify-between bg-[#0c0a09]/80 backdrop-blur-md sticky top-0 z-50">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm text-[#a8a29e] hover:text-[#c2a383] transition-colors group"
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Back
        </Link>
        <div className="text-xl font-serif tracking-widest text-[#e7e5e4] uppercase">
          Atenier
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-12"
        >
          <div>
            <h1 className="text-4xl md:text-6xl font-serif text-[#e7e5e4] mb-6">
              Terms of Service
            </h1>
            <p className="text-sm text-[#78716c] uppercase tracking-widest border-b border-white/10 pb-8">
              Last Updated: March 2026
            </p>
          </div>

          <div className="flex flex-col gap-8 text-[#a8a29e] font-light leading-relaxed">
            <section>
              <h2 className="text-xl font-serif text-[#c2a383] mb-4">
                1. General Conditions
              </h2>
              <p>
                By visiting our site and purchasing our products, you engage in
                our "Service" and agree to be bound by the following terms and
                conditions. We reserve the right to refuse service to anyone for
                any reason at any time.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-serif text-[#c2a383] mb-4">
                2. Product Accuracy & Materials
              </h2>
              <p>
                Our Chain Wallets are crafted from high-quality Polyurethane
                leather with vintage embossing. While we make every effort to
                display colors and textures accurately on our website, we cannot
                guarantee that your device's display will be perfectly accurate.
                Slight variations in texture are a natural part of the vintage
                design process.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-serif text-[#c2a383] mb-4">
                3. Payment & Advance Deposit Policy
              </h2>
              <p>
                To secure your order, Atenier requires a non-refundable Shipping
                Confirmation Deposit of ৳70 BDT to be paid in advance via our
                authorized bKash Account.
              </p>
              <ul className="list-disc pl-5 mt-4 flex flex-col gap-2">
                <li>
                  The remaining balance will be collected via Cash on Delivery
                  (COD).
                </li>
                <li>
                  If the package is dispatched and you refuse delivery at your
                  doorstep, the ৳70 deposit is strictly non-refundable as it
                  covers the courier's attempted delivery fee.
                </li>
                <li>
                  Providing a false bKash Transaction ID (TrxID) will result in
                  immediate cancellation of your order.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-serif text-[#c2a383] mb-4">
                4. Shipping & Delivery
              </h2>
              <p>
                We strive to process and dispatch all orders promptly. Delivery
                times may vary depending on your location within Bangladesh.
                Atenier is not responsible for delays caused by the courier
                service or unforeseen circumstances beyond our control.
              </p>
            </section>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
