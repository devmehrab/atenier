import { ShieldCheck } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";

interface OrderSummaryProps {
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
  STOCK_LIMIT: number;
  BASE_PRICE: number;
  SHIPPING_DEPOSIT: number;
  codDue: number;
  itemTotal: number;
  handleIncrement: (e: React.MouseEvent<HTMLButtonElement>) => void;
  handleDecrement: (e: React.MouseEvent<HTMLButtonElement>) => void;
  grandTotal: number;
  isSubmitting: boolean;
}

export default function OrderSummary({
  formData,
  quantity,
  STOCK_LIMIT,
  BASE_PRICE,
  SHIPPING_DEPOSIT,
  codDue,
  itemTotal,
  handleIncrement,
  handleDecrement,
  grandTotal,
  isSubmitting,
}: OrderSummaryProps) {
  // Add this near the top of your CheckoutPage component

  return (
    <div className="sticky top-32 bg-[#120f0e] border border-white/5 p-8 rounded-sm shadow-2xl shadow-black/50">
      <h3 className="text-sm tracking-widest uppercase text-[#c2a383] mb-8">
        Order Summary
      </h3>

      {/* Item */}
      <div className="flex gap-6 items-start pb-8 border-b border-white/5">
        <div className="w-20 h-20 bg-[#0c0a09] flex-shrink-0 relative overflow-hidden rounded-sm">
          <img
            src="/hero.jpg"
            alt="Chain Wallet"
            className="w-full h-full object-cover opacity-90"
          />
          <span className="absolute top-0 right-0 bg-[#c2a383] text-[#0c0a09] text-[10px] font-bold px-2 py-1 z-10">
            {quantity}
          </span>
        </div>
        <div className="flex-grow pt-1">
          <h4 className="font-serif text-lg text-[#e7e5e4] mb-1 leading-none">
            Chain Wallet
          </h4>
          <p className="text-xs text-[#78716c] mb-4">
            Vintage Embossed PU Leather
          </p>

          {/* Minimalist Quantity Selector */}
          <div className="flex items-center gap-4">
            <div className="flex items-center border border-white/10 rounded-sm bg-[#0c0a09]">
              <button
                onClick={handleDecrement}
                disabled={quantity <= 1}
                className="px-3 py-1 text-[#a8a29e] hover:text-[#c2a383] disabled:opacity-30 disabled:hover:text-[#a8a29e] transition-colors"
              >
                -
              </button>
              <span className="text-sm text-[#e7e5e4] w-6 text-center font-mono">
                {quantity}
              </span>
              <button
                onClick={handleIncrement}
                disabled={quantity >= STOCK_LIMIT}
                className="px-3 py-1 text-[#a8a29e] hover:text-[#c2a383] disabled:opacity-30 disabled:hover:text-[#a8a29e] transition-colors"
              >
                +
              </button>
            </div>
            {/* Stock Warning Label */}
            {quantity >= STOCK_LIMIT && (
              <span className="text-[10px] text-[#e01a59] uppercase tracking-widest">
                Max Limit
              </span>
            )}
          </div>
        </div>
        <span className="font-serif text-[#e7e5e4] pt-1">৳{itemTotal}</span>
      </div>

      {/* Calculations */}
      <div className="py-6 flex flex-col gap-4 text-sm text-[#a8a29e] border-b border-white/5">
        <div className="flex justify-between items-center">
          <span>Shipping Deposit (Advance pay)</span>
          <span className="text-[#c2a383] font-mono">
            - ৳{SHIPPING_DEPOSIT}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span>Cash on Delivery (Due)</span>
          <span className="text-[#e7e5e4]">৳{codDue}</span>
        </div>
      </div>

      {/* Total */}
      <div className="py-8 flex justify-between items-end">
        <div className="flex flex-col">
          <span className="text-sm tracking-widest uppercase text-[#e7e5e4]">
            Total Order Value
          </span>
          <span className="text-xs text-[#78716c] mt-1">
            Including Delivery
          </span>
        </div>

        <div className="text-right">
          <span className="text-xs text-[#78716c] mr-2">BDT</span>
          <span className="text-3xl font-serif text-[#e7e5e4]">
            ৳{grandTotal}
          </span>
        </div>
      </div>

      {/* Checkout Button */}
      <button
        type="submit" // Crucial for triggering the form submission
        disabled={isSubmitting}
        className="w-full group relative px-8 py-5 bg-[#c2a383] text-[#0c0a09] font-medium tracking-widest uppercase text-sm overflow-hidden transition-all hover:bg-[#d4b595] disabled:opacity-70 disabled:hover:bg-[#c2a383] flex justify-center items-center gap-3"
      >
        {isSubmitting ? (
          <span className="relative z-10 transition-colors duration-300">
            Processing...
          </span>
        ) : (
          <>
            <ShieldCheck size={18} />
            <span className="relative z-10 transition-colors duration-300">
              Confirm Order
            </span>
          </>
        )}
      </button>
      <p className="text-center text-[10px] text-[#57534e] mt-4 uppercase tracking-widest">
        By confirming, you agree to our{" "}
        <Link href="/terms-of-service" className="text-[#c2a383] underline">
          Terms of Service
        </Link>
        .
      </p>
    </div>
  );
}
