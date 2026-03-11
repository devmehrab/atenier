"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, User, MapPin, Wallet, Calendar } from "lucide-react";

// Matches your updated MongoDB Schema
export interface OrderDetails {
  _id: string;
  orderNumber: string; // <-- Added this
  fullName: string;
  phone: string;
  email?: string;
  district: string;
  thana: string;
  address: string;
  landmark?: string;
  trxId: string;
  quantity: number;
  itemTotal: number;
  shippingDeposit: number;
  codDue: number;
  grandTotal: number;
  status: string;
  createdAt: string;
}

interface OrderDetailsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  order: OrderDetails | null;
}

export default function OrderDetailsDrawer({
  isOpen,
  onClose,
  order,
}: OrderDetailsDrawerProps) {
  if (!order) return null;

  const orderDate = new Date(order.createdAt).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-[#0c0a09]/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 z-[101] w-full max-w-md bg-[#120f0e] border-l border-white/10 shadow-2xl overflow-y-auto flex flex-col"
          >
            <div className="sticky top-0 bg-[#120f0e]/95 backdrop-blur-md z-10 border-b border-white/5 px-8 py-6 flex justify-between items-center">
              <div>
                <h2 className="text-xl font-serif text-[#e7e5e4]">
                  Order Breakdown
                </h2>
                <p className="text-[10px] text-[#78716c] uppercase tracking-widest mt-1">
                  ID: {/* Updated to display the crypto orderNumber directly */}
                  <span className="font-mono text-[#c2a383]">
                    {order.orderNumber}
                  </span>
                </p>
              </div>
              <button
                onClick={onClose}
                className="text-[#78716c] hover:text-[#e7e5e4] transition-colors bg-white/5 p-2 rounded-full"
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            <div className="p-8 flex flex-col gap-10">
              {/* Meta Info */}
              <div className="flex gap-4 items-start">
                <Calendar
                  className="text-[#c2a383] shrink-0 mt-0.5"
                  size={20}
                />
                <div className="flex flex-col gap-1 w-full">
                  <span className="text-[10px] text-[#78716c] uppercase tracking-widest">
                    Time of Acquisition
                  </span>
                  <p className="text-sm text-[#e7e5e4]">{orderDate}</p>
                  <div className="mt-2">
                    <span className="text-[10px] text-[#c2a383] uppercase tracking-widest border border-[#c2a383]/30 bg-[#c2a383]/10 px-2 py-1 rounded-sm">
                      Status: {order.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Customer Info */}
              <div className="flex gap-4 items-start">
                <User className="text-[#c2a383] shrink-0 mt-0.5" size={20} />
                <div className="flex flex-col gap-1 w-full">
                  <span className="text-[10px] text-[#78716c] uppercase tracking-widest">
                    Customer Directives
                  </span>
                  <p className="text-[#e7e5e4] font-medium">{order.fullName}</p>
                  <p className="text-[#a8a29e] font-mono text-sm">
                    {order.phone}
                  </p>
                  {order.email && (
                    <p className="text-[#a8a29e] text-sm">{order.email}</p>
                  )}
                </div>
              </div>

              {/* Shipping Details */}
              <div className="flex gap-4 items-start">
                <MapPin className="text-[#c2a383] shrink-0 mt-0.5" size={20} />
                <div className="flex flex-col gap-1 w-full">
                  <span className="text-[10px] text-[#78716c] uppercase tracking-widest">
                    Shipping Destination
                  </span>
                  <p className="text-[#e7e5e4] text-sm leading-relaxed">
                    {order.address}
                  </p>
                  <p className="text-[#a8a29e] text-sm">
                    {order.thana}, {order.district}
                  </p>
                  {order.landmark && (
                    <div className="mt-2 bg-[#0c0a09] border border-white/5 p-3 rounded-sm">
                      <span className="text-[10px] text-[#c2a383] uppercase tracking-widest block mb-1">
                        Landmark
                      </span>
                      <p className="text-xs text-[#a8a29e] italic">
                        {order.landmark}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Financial Breakdown */}
              <div className="flex gap-4 items-start">
                <Wallet className="text-[#c2a383] shrink-0 mt-0.5" size={20} />
                <div className="flex flex-col gap-1 w-full">
                  <span className="text-[10px] text-[#78716c] uppercase tracking-widest mb-2">
                    Financial Ledger
                  </span>

                  <div className="bg-[#0c0a09] border border-[#c2a383]/30 rounded-sm p-5 flex flex-col gap-3">
                    <div className="flex justify-between items-center mb-2 pb-3 border-b border-white/5">
                      <span className="text-xs text-[#a8a29e]">
                        bKash TrxID
                      </span>
                      <span className="font-mono text-xs text-[#c2a383] bg-[#c2a383]/10 px-2 py-1 rounded-sm border border-[#c2a383]/20">
                        {order.trxId}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-sm">
                      <span className="text-[#a8a29e]">
                        Item Total (x{order.quantity})
                      </span>
                      <span className="text-[#e7e5e4] font-serif">
                        ৳{order.itemTotal}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-sm">
                      <span className="text-[#a8a29e]">Delivery Deposit</span>
                      <span className="text-[#c2a383] font-serif">
                        + ৳{order.shippingDeposit}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-sm font-semibold border-t border-white/10 pt-3 mt-1">
                      <span className="text-[#e7e5e4] uppercase tracking-widest text-[10px]">
                        Grand Total
                      </span>
                      <span className="text-[#e7e5e4] font-serif">
                        ৳{order.grandTotal}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 bg-[#e01a59]/10 border border-[#e01a59]/20 p-4 rounded-sm flex items-center justify-between">
                    <span className="text-xs text-[#e01a59] uppercase tracking-widest font-semibold">
                      Collect via COD
                    </span>
                    <span className="text-xl font-serif text-[#e01a59]">
                      ৳{order.codDue}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
