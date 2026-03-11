"use client";

import { Suspense, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle,
  ArrowRight,
  Package,
  Clock,
  XCircle,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import DigitalCertificate from "@/components/checkout/DigitalCertificate";

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("id");

  // Secure States
  const [isVerifying, setIsVerifying] = useState(true);
  const [isValid, setIsValid] = useState(false);
  const [isPreOrder, setIsPreOrder] = useState(false);
  const [orderDate, setOrderDate] = useState("");
  const [customerName, setCustomerName] = useState("");

  useEffect(() => {
    const verifyOrder = async () => {
      if (!orderId) {
        setIsValid(false);
        setIsVerifying(false);
        return;
      }

      try {
        const res = await fetch(`/api/verify-order?id=${orderId}`);
        if (!res.ok) throw new Error("Invalid Order");

        const data = await res.json();

        setIsValid(true);
        setIsPreOrder(data.isPreOrder);
        setCustomerName(data.fullName || "Esteemed Client"); // Set the name

        const dateObj = new Date(data.createdAt);
        setOrderDate(
          dateObj.toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          }),
        );
      } catch (error) {
        setIsValid(false);
      } finally {
        setIsVerifying(false);
      }
    };

    verifyOrder();
  }, [orderId]);

  // --- STATE 1: VERIFYING ---
  if (isVerifying) {
    return (
      <div className="flex flex-col items-center gap-4 text-[#c2a383]">
        <Loader2 className="animate-spin" size={32} />
        <p className="uppercase tracking-widest text-xs">
          Verifying Acquisition...
        </p>
      </div>
    );
  }

  // --- STATE 2: FAKE/INVALID ORDER ---
  if (!isValid) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md mx-auto flex flex-col items-center text-center"
      >
        <div className="w-16 h-16 bg-[#e01a59]/10 text-[#e01a59] rounded-full flex items-center justify-center mb-6">
          <XCircle size={32} strokeWidth={1.5} />
        </div>
        <h1 className="text-2xl font-serif text-[#e7e5e4] mb-4">
          Invalid Record
        </h1>
        <p className="text-[#a8a29e] text-sm leading-relaxed mb-8">
          We could not locate this acquisition number in our secure ledger. If
          you believe this is an error, please contact support.
        </p>
        <Link
          href="/"
          className="px-8 py-3 bg-white/5 text-[#e7e5e4] hover:text-[#c2a383] border border-white/10 hover:border-[#c2a383]/50 transition-all uppercase tracking-widest text-xs"
        >
          Return to Collection
        </Link>
      </motion.div>
    );
  }

  // --- STATE 3: VERIFIED SUCCESS ---
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-2xl mx-auto flex flex-col items-center text-center"
    >
      {/* Success Icon */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 20 }}
        className="w-20 h-20 bg-[#c2a383]/10 text-[#c2a383] rounded-full flex items-center justify-center mb-8"
      >
        <CheckCircle size={40} strokeWidth={1.5} />
      </motion.div>

      {/* Headings */}
      <p className="text-[#c2a383] uppercase tracking-[0.3em] text-xs font-semibold mb-4">
        {isPreOrder ? "Pre-Order Confirmed" : "Acquisition Confirmed"}
      </p>
      <h1 className="text-4xl md:text-6xl font-serif text-[#e7e5e4] mb-6 leading-tight">
        Thank you for <br className="hidden md:block" />
        choosing Atenier.
      </h1>

      {/* Dynamic Narrative Text */}
      <p className="text-[#a8a29e] font-light leading-relaxed max-w-lg mx-auto mb-12">
        {isPreOrder
          ? "Your pre-order has been securely received. Thank you for your trust in our product. The artisans are meticulously preparing this exclusive piece, and we will keep you updated on its journey."
          : "Your order has been securely received. Thank you for your trust in our brand. Our artisans are currently preparing your piece for swift dispatch to your location. (Note: Providing false Bkash Transaction ID will result in order cancellation )"}
      </p>

      {/* Order Details Card */}
      <div className="w-full bg-[#120f0e] border border-white/10 p-8 rounded-sm flex flex-col gap-6 text-left mb-12 shadow-2xl">
        <h3 className="text-sm font-serif text-[#e7e5e4] border-b border-white/5 pb-4">
          Order Overview
        </h3>

        <div className="flex flex-col sm:flex-row justify-between gap-6">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] uppercase tracking-widest text-[#78716c]">
              Order Number
            </span>
            <span className="text-sm font-mono text-[#e7e5e4] bg-white/5 px-2 py-1 rounded-sm w-fit">
              {orderId}
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[10px] uppercase tracking-widest text-[#78716c]">
              Date
            </span>
            <span className="text-sm text-[#e7e5e4]">{orderDate}</span>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[10px] uppercase tracking-widest text-[#78716c]">
              {isPreOrder ? "Status" : "Est. Delivery"}
            </span>
            <span className="text-sm text-[#e7e5e4]">
              {isPreOrder ? "In Production" : "2 - 5 Business Days"}
            </span>
          </div>
        </div>

        {/* Dynamic Info Box */}
        <div className="bg-[#0c0a09] p-4 flex gap-4 items-start rounded-sm border border-white/5 mt-2">
          {isPreOrder ? (
            <Clock className="text-[#c2a383] shrink-0 mt-0.5" size={18} />
          ) : (
            <Package className="text-[#c2a383] shrink-0 mt-0.5" size={18} />
          )}

          <p className="text-xs text-[#a8a29e] leading-relaxed">
            {isPreOrder
              ? "As this is an exclusive pre-order, crafting and fulfillment require time. We will personally notify you on your email the moment your order is ready to ship."
              : "You will receive a call from our delivery partner on your primary phone number once the rider is near your location. Please keep your phone reachable."}
          </p>
        </div>
      </div>
      <DigitalCertificate
        customerName={customerName}
        orderNumber={orderId as string}
        isPreOrder={isPreOrder}
        date={orderDate}
      />
      <Link
        href="/"
        className="group flex items-center gap-3 text-sm text-[#e7e5e4] uppercase tracking-widest hover:text-[#c2a383] transition-colors"
      >
        <span>Return to Collection</span>
        <ArrowRight
          size={16}
          className="group-hover:translate-x-1 transition-transform"
        />
      </Link>
    </motion.div>
  );
}

export default function OrderSuccessPage() {
  return (
    <div className="min-h-screen bg-[#0c0a09] text-[#e7e5e4] font-sans flex items-center justify-center px-6 py-24 selection:bg-[#c2a383] selection:text-[#0c0a09]">
      <div className="relative z-10 w-full">
        <Suspense
          fallback={
            <div className="flex flex-col items-center gap-4 text-[#c2a383]">
              <Loader2 className="animate-spin" size={32} />
              <p className="uppercase tracking-widest text-xs">
                Initializing...
              </p>
            </div>
          }
        >
          <SuccessContent />
        </Suspense>
      </div>
    </div>
  );
}
