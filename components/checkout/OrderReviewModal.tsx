"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, User, MapPin, Wallet } from "lucide-react";

interface OrderReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  formData: {
    fullName: string;
    phone: string;
    email: string;
    district: string;
    thana: string;
    address: string;
    landmark: string;
    trxId: string;
  };
  quantity: number;
  grandTotal: number;
  codDue: number;
  SHIPPING_DEPOSIT: number;
  isSubmitting: boolean;
  setIsReviewModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function OrderReviewModal({
  isOpen,
  onClose,
  onConfirm,
  formData,
  quantity,
  grandTotal,
  codDue,
  SHIPPING_DEPOSIT,
  isSubmitting,
  setIsReviewModalOpen,
}: OrderReviewModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          // CHANGED: items-center to items-start, added py-8 for mobile breathing room
          className="fixed inset-0 z-[100] flex items-start justify-center bg-[#0c0a09]/80 backdrop-blur-md px-4 py-8 md:py-12 overflow-y-auto"
          onClick={onClose}
        >
          {/* 2. INNER WRAPPER (The Modal Box) */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            onClick={(e) => e.stopPropagation()}
            // CHANGED: Added 'my-auto' to center it when there's extra space, but respect the top edge on mobile
            className="bg-[#120f0e] border border-white/10 p-6 md:p-10 rounded-sm max-w-2xl w-full relative shadow-2xl my-auto"
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-6">
              <div>
                <h3 className="text-2xl font-serif text-[#e7e5e4]">
                  Review Details
                </h3>
                <p className="text-xs text-[#78716c] tracking-widest uppercase mt-1">
                  Please verify before confirming
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                disabled={isSubmitting}
                className="text-[#78716c] hover:text-[#e7e5e4] transition-colors disabled:opacity-50"
              >
                <X strokeWidth={1.5} size={28} />
              </button>
            </div>

            <div className="flex flex-col gap-8 mb-10">
              {/* Contact Info */}
              <div className="flex gap-4">
                <User className="text-[#c2a383] shrink-0 mt-1" size={20} />
                <div className="flex flex-col gap-1 w-full">
                  <span className="text-[10px] text-[#78716c] uppercase tracking-widest">
                    Contact
                  </span>
                  <p className="text-[#e7e5e4]">{formData.fullName}</p>
                  <p className="text-[#a8a29e] font-mono text-sm">
                    {formData.phone}
                  </p>
                  {formData.email && (
                    <p className="text-[#a8a29e] text-sm">{formData.email}</p>
                  )}
                </div>
              </div>

              {/* Shipping Info */}
              <div className="flex gap-4">
                <MapPin className="text-[#c2a383] shrink-0 mt-1" size={20} />
                <div className="flex flex-col gap-1 w-full">
                  <span className="text-[10px] text-[#78716c] uppercase tracking-widest">
                    Shipping Address
                  </span>
                  <p className="text-[#e7e5e4] leading-relaxed">
                    {formData.address}
                  </p>
                  <p className="text-[#a8a29e] text-sm">
                    {formData.thana}, {formData.district}
                  </p>
                  {formData.landmark && (
                    <p className="text-[#78716c] text-xs italic mt-1">
                      Landmark: {formData.landmark}
                    </p>
                  )}
                </div>
              </div>

              {/* Payment Info */}
              <div className="flex gap-4">
                <Wallet className="text-[#c2a383] shrink-0 mt-1" size={20} />
                <div className="flex flex-col gap-1 w-full">
                  <span className="text-[10px] text-[#78716c] uppercase tracking-widest">
                    Payment Verification
                  </span>
                  <p className="text-[#e7e5e4] text-sm">
                    Advance Deposit:{" "}
                    <span className="font-mono text-[#c2a383]">
                      ৳{SHIPPING_DEPOSIT}
                    </span>
                  </p>
                  <p className="text-[#a8a29e] text-sm mt-1">
                    bKash TrxID:{" "}
                    <span className="font-mono bg-white/5 px-2 py-0.5 rounded-sm">
                      {formData.trxId}
                    </span>
                  </p>
                </div>
              </div>

              {/* Order Summary Box */}
              <div className="bg-[#0c0a09] border border-[#c2a383]/30 p-5 rounded-sm flex flex-col gap-3 mt-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-[#a8a29e]">Items (x{quantity})</span>
                  <span className="text-[#e7e5e4] font-serif">
                    ৳{grandTotal - SHIPPING_DEPOSIT}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm border-b border-white/5 pb-3">
                  <span className="text-[#a8a29e]">Delivery Deposit</span>
                  <span className="text-[#c2a383] font-serif">
                    ৳{SHIPPING_DEPOSIT}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-1">
                  <span className="text-[#e7e5e4] tracking-widest uppercase text-xs">
                    Total to pay on delivery
                  </span>
                  <span className="text-2xl font-serif text-[#e7e5e4]">
                    ৳{codDue}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                type="button"
                onClick={onClose}
                disabled={isSubmitting}
                className="w-full py-4 border border-white/10 text-[#a8a29e] hover:text-[#e7e5e4] hover:border-white/30 transition-colors uppercase tracking-widest text-xs font-semibold disabled:opacity-50"
              >
                Back to Edit
              </button>
              <button
                type="button"
                onClick={onConfirm}
                disabled={isSubmitting}
                className="w-full flex justify-center items-center gap-2 py-4 bg-[#c2a383] text-[#0c0a09] hover:bg-[#d4b595] transition-colors uppercase tracking-widest text-xs font-semibold disabled:opacity-70 disabled:hover:bg-[#c2a383]"
              >
                {isSubmitting ? (
                  "Processing..."
                ) : (
                  <>
                    <CheckCircle size={16} /> Place Final Order
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
