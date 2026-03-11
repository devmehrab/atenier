"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Lock, X, Info } from "lucide-react";

export default function Payment({
  formData,
  handleInputChange,
  errors,
  codDue,
  handleCopy,
  isCopied,
  isModalOpen,
  setIsModalOpen,
}: any) {
  return (
    <section className="relative">
      <h2 className="text-2xl font-serif text-[#e7e5e4] mb-6 flex items-center gap-3">
        <span className="text-[#c2a383] text-sm tracking-widest font-sans uppercase">
          03
        </span>{" "}
        Payment Verification
      </h2>

      <div className="bg-[#120f0e] border border-[#c2a383]/30 p-6 md:p-8 rounded-sm flex flex-col gap-6">
        <div className="flex items-start gap-4">
          <div className="bg-[#c2a383]/10 p-3 rounded-full text-[#c2a383]">
            <Lock size={20} />
          </div>
          <div>
            <h3 className="text-[#e7e5e4] font-medium mb-1">
              Shipping Confirmation Deposit
            </h3>
            <p className="text-sm text-[#a8a29e] leading-relaxed">
              To secure your order and prevent fraudulent requests, we require
              the <strong className="text-[#c2a383]">৳70 delivery fee</strong>{" "}
              to be paid in advance via bKash. The remaining ৳{codDue} will be
              collected as Cash on Delivery.
            </p>

            {/* Trigger Button for Modal */}
            <button
              onClick={(e) => {
                e.preventDefault();
                setIsModalOpen(true);
              }}
              className="mt-3 flex items-center gap-2 text-xs text-[#c2a383] uppercase tracking-widest hover:text-[#d4b595] transition-colors"
            >
              <Info size={14} /> How to complete this payment?
            </button>
          </div>
        </div>

        {/* bKash Copy Number Block */}
        <div
          onClick={handleCopy}
          className="bg-[#0c0a09] p-4 rounded-sm border border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 cursor-pointer hover:border-[#c2a383]/50 transition-colors group"
          title="Click to copy number"
        >
          <div className="flex items-center gap-3">
            <img src="bkash.svg" alt="bKash Logo" className="h-8 w-8" />
            <span className="text-[#e7e5e4] font-mono tracking-wider group-hover:text-[#c2a383] transition-colors">
              01896226483
            </span>
          </div>

          <span
            className={`text-xs uppercase tracking-widest px-3 py-1 rounded-full transition-all duration-300 ${
              isCopied
                ? "bg-[#c2a383] text-[#0c0a09] font-bold shadow-[0_0_10px_rgba(194,163,131,0.5)]"
                : "text-[#78716c] bg-white/5 group-hover:bg-white/10"
            }`}
          >
            {isCopied ? "Number Copied!" : "Send Money 70৳"}
          </span>
        </div>

        {/* TrxID Input */}
        <div className="flex flex-col gap-2">
          <label className="text-xs text-[#a8a29e] uppercase tracking-widest">
            Enter bKash Transaction ID (TrxID)
          </label>
          <input
            type="text"
            name="trxId"
            value={formData.trxId}
            onChange={handleInputChange}
            placeholder="e.g. 8JL4B9X2V"
            className={`w-full bg-transparent border-b ${errors.trxId ? "border-[#e01a59]" : "border-white/10"} text-[#e7e5e4] font-mono focus:border-[#c2a383] px-2 py-3 outline-none transition-all placeholder:text-[#57534e]`}
          />
          {errors.trxId && (
            <span className="text-[10px] text-[#e01a59] px-1">
              {errors.trxId}
            </span>
          )}
        </div>
      </div>

      {/* --- The Instructional Modal --- */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              e.preventDefault();
              setIsModalOpen(false);
            }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0c0a09]/80 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the box
              className="bg-[#120f0e] border border-white/10 p-8 md:p-10 rounded-sm max-w-lg w-full relative shadow-2xl"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 text-[#78716c] hover:text-[#e7e5e4] transition-colors"
              >
                <X strokeWidth={1.5} size={24} />
              </button>

              <h3 className="text-2xl font-serif text-[#e7e5e4] mb-8">
                Payment Guide
              </h3>

              {/* The 3 Steps */}
              <div className="flex flex-col gap-6 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-[#c2a383] text-[#0c0a09] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    1
                  </div>
                  <p className="text-sm text-[#e7e5e4] leading-relaxed">
                    Open your bKash app or dial *247# and select{" "}
                    <strong className="text-[#c2a383] font-medium">
                      Send Money
                    </strong>
                    .
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-[#c2a383] text-[#0c0a09] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    2
                  </div>
                  <p className="text-sm text-[#e7e5e4] leading-relaxed">
                    Enter our number{" "}
                    <strong className="font-mono tracking-widest text-[#c2a383]">
                      01896226483
                    </strong>{" "}
                    and send exactly{" "}
                    <strong className="text-[#c2a383]">৳70</strong>.
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-[#c2a383] text-[#0c0a09] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    3
                  </div>
                  <p className="text-sm text-[#e7e5e4] leading-relaxed">
                    Copy the{" "}
                    <strong className="text-[#c2a383] font-medium">
                      Transaction ID (TrxID)
                    </strong>{" "}
                    from your confirmation screen and paste it into the form.
                  </p>
                </div>
              </div>

              {/* Explanatory Note */}
              <div className="bg-[#0c0a09] p-5 border-l-2 border-[#c2a383] flex flex-col gap-2">
                <span className="text-xs uppercase tracking-widest text-[#c2a383]">
                  Why is this required?
                </span>
                <p className="text-xs text-[#a8a29e] leading-relaxed font-light">
                  We craft and package each piece with uncompromising care. This
                  minimal deposit ensures genuine buyer commitment, protecting
                  us from fraudulent orders and allowing us to maintain our high
                  standards of service.
                </p>
              </div>

              {/* Got it button */}
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setIsModalOpen(false);
                }}
                className="w-full mt-8 py-4 border border-[#c2a383] text-[#c2a383] hover:bg-[#c2a383] hover:text-[#0c0a09] transition-colors uppercase tracking-widest text-xs font-semibold"
              >
                I Understand
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
