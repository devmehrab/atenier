"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function PrivacyPolicyPage() {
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
        <div className="text-xl text-center font-serif tracking-widest text-[#e7e5e4] uppercase">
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
              Privacy Policy
            </h1>
            <p className="text-sm text-[#78716c] uppercase tracking-widest border-b border-white/10 pb-8">
              Last Updated: March 2026
            </p>
          </div>

          <div className="flex flex-col gap-8 text-[#a8a29e] font-light leading-relaxed">
            <section>
              <h2 className="text-xl font-serif text-[#c2a383] mb-4">
                1. Information We Collect
              </h2>
              <p>
                When you purchase a product from Atenier, we collect the
                personal information you provide to us, including your full
                name, phone number, delivery address, and bKash transaction ID
                (TrxID). This information is necessary to fulfill your order and
                prevent fraudulent transactions.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-serif text-[#c2a383] mb-4">
                2. How We Use Your Data
              </h2>
              <p>
                Your personal data is strictly used for order fulfillment,
                delivery logistics, and customer support. We use your phone
                number to coordinate delivery via our trusted courier partners
                and to verify your advance shipping deposit.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-serif text-[#c2a383] mb-4">
                3. Data Sharing & Third Parties
              </h2>
              <p>
                We respect your privacy. Atenier does not sell, rent, or trade
                your personal information. Your data is only shared with
                essential third parties required to complete your order,
                specifically our courier delivery partners and payment gateway
                (bKash) for transaction verification.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-serif text-[#c2a383] mb-4">
                4. Security
              </h2>
              <p>
                We take reasonable precautions and follow industry best
                practices to ensure your personal information is not
                inappropriately lost, misused, accessed, disclosed, or altered.
                Financial transactions are securely verified through the bKash
                network.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-serif text-[#c2a383] mb-4">
                5. Contact Us
              </h2>
              <p>
                If you would like to access, correct, amend, or delete any
                personal information we have about you, please contact our
                support team at{" "}
                <a
                  href="mailto:hello.atenier@gmail.com"
                  className="text-[#e7e5e4] hover:text-[#c2a383] transition-colors"
                >
                  hello.atenier@gmail.com
                </a>
                .
              </p>
            </section>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
