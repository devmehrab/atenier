"use client";

import OrderSummary from "@/components/checkout/OrderSummary";
import toast, { Toaster } from "react-hot-toast";
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react"; // Added X and Info
import Contact from "@/components/checkout/Contact";
import Shipping from "@/components/checkout/Shipping";
import Payment from "@/components/checkout/Payment";
import OrderReviewModal from "@/components/checkout/OrderReviewModal";

export default function CheckoutPage() {
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [storeSettings, setStoreSettings] = useState({
    currentPrice: 1250,
    stockAmount: 6,
    isPreOrder: false,
  });
  const [isLoadingSettings, setIsLoadingSettings] = useState(true);

  const SHIPPING_DEPOSIT = 70; // This stays constant

  // Fetch live pricing and stock limits on load
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch("/api/admin/product");
        if (res.ok) {
          const data = await res.json();
          setStoreSettings({
            currentPrice: data.currentPrice,
            stockAmount: data.stockAmount,
            isPreOrder: data.isPreOrder,
          });
        }
      } catch (error) {
        console.error("Failed to load store settings", error);
      } finally {
        setIsLoadingSettings(false);
      }
    };
    fetchSettings();
  }, []);

  // Use the dynamic settings
  const BASE_PRICE = storeSettings.currentPrice;
  const STOCK_LIMIT = storeSettings.stockAmount;

  const handleIncrement = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (quantity < STOCK_LIMIT) setQuantity((prev) => prev + 1);
  };

  const handleDecrement = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (quantity > 1) setQuantity((prev) => prev - 1);
  };

  // Dynamic Calculations
  const itemTotal = BASE_PRICE * quantity;
  const codDue = itemTotal; // COD is the item cost since the 70tk delivery is paid upfront
  const grandTotal = itemTotal + SHIPPING_DEPOSIT;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("01896226483");
      setIsCopied(true);
      // Reset the text back to "SEND MONEY" after 2 seconds
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };
  // --- Form State ---
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    district: "Dhaka",
    thana: "",
    address: "",
    landmark: "",
    trxId: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Name is required";
    if (!formData.phone.trim() || formData.phone.length < 10)
      newErrors.phone = "Valid phone required";
    if (!formData.district.trim()) newErrors.district = "District is required";
    if (!formData.thana.trim()) newErrors.thana = "Thana is required";
    if (!formData.address.trim()) newErrors.address = "Address is required";
    if (!formData.trxId.trim())
      newErrors.trxId = "TrxID is required to confirm deposit";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // --- FUNCTION 1: Triggered by the main form's "Confirm Order" button ---
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Check validation and trigger toast if it fails
    if (!validateForm()) {
      toast.error("Please fill in all required fields.", {
        style: {
          background: "#120f0e", // Atenier dark background
          color: "#e7e5e4", // Off-white text
          border: "1px solid #c2a383", // Luxury gold border
          fontSize: "14px",
          letterSpacing: "0.05em",
        },
        iconTheme: {
          primary: "#e01a59", // A subtle red/pink for errors
          secondary: "#e7e5e4",
        },
      });
      return;
    }

    // 2. If no errors, JUST open the modal. Stop here. Do not submit to API yet!
    setIsReviewModalOpen(true);
  };

  // --- FUNCTION 2: Triggered by the Modal's "Place Final Order" button ---
  const executeOrder = async () => {
    setIsSubmitting(true);

    try {
      // 1. Group the exact data your MongoDB model expects
      const payload = {
        ...formData,
        quantity,
        itemTotal,
        shippingDeposit: SHIPPING_DEPOSIT,
        codDue,
        grandTotal,
      };

      // 2. Send the data to your new API route
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to submit order");
      }

      // 3. Success! Close modal and show toast
      toast.success("Order confirmed successfully!", {
        style: {
          background: "#120f0e",
          color: "#c2a383", // Gold text for success
          border: "1px solid #c2a383",
          fontSize: "14px",
          letterSpacing: "0.05em",
        },
        iconTheme: {
          primary: "#c2a383",
          secondary: "#0c0a09",
        },
      });
      setIsReviewModalOpen(false);

      // 4. Redirect to success page
      window.location.href = `/order-success?id=${data.orderId}&preorder=${storeSettings.isPreOrder}`;
    } catch (error: any) {
      console.error("Order failed", error);
      toast.error(error.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };
  // Wait to render the checkout form until the live price is confirmed
  if (isLoadingSettings) {
    return (
      <div className="min-h-screen bg-[#0c0a09] flex items-center justify-center text-[#c2a383] uppercase tracking-widest text-xs">
        <div className="flex items-center gap-3">
          <div className="w-4 h-4 border-2 border-[#c2a383] border-t-transparent rounded-full animate-spin" />
          Preparing Secure Checkout...
        </div>
      </div>
    );
  }
  if (storeSettings.isPreOrder) {
    window.location.href = "/";
  }
  return (
    <div className="min-h-screen bg-[#0c0a09] text-[#e7e5e4] font-sans selection:bg-[#c2a383] selection:text-[#0c0a09]">
      <Toaster position="top-center" reverseOrder={false} />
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
          Checkout
        </div>
        <div className="w-[100px] hidden md:block" />{" "}
        {/* Spacer for centering */}
      </header>
      <form
        onSubmit={handleSubmit}
        className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24"
      >
        {/* --- LEFT COLUMN: Form Fields --- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col gap-12"
        >
          {/* Contact Section */}
          <Contact
            formData={formData}
            handleInputChange={handleInputChange}
            errors={errors}
          />

          {/* Shipping Section */}
          <Shipping
            formData={formData}
            handleInputChange={handleInputChange}
            errors={errors}
          />

          {/* Payment Section (bKash) */}
          <Payment
            formData={formData}
            handleInputChange={handleInputChange}
            errors={errors}
            codDue={codDue}
            handleCopy={handleCopy}
            isCopied={isCopied}
            isModalOpen={isModalOpen}
            setIsModalOpen={setIsModalOpen}
          />
        </motion.div>

        {/* --- RIGHT COLUMN: Order Summary --- */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <OrderSummary
            formData={formData}
            quantity={quantity}
            STOCK_LIMIT={STOCK_LIMIT}
            BASE_PRICE={BASE_PRICE}
            SHIPPING_DEPOSIT={SHIPPING_DEPOSIT}
            codDue={codDue}
            itemTotal={itemTotal}
            grandTotal={grandTotal}
            handleIncrement={handleIncrement}
            handleDecrement={handleDecrement}
            isSubmitting={isSubmitting}
          />
          <OrderReviewModal
            isOpen={isReviewModalOpen}
            onClose={() => setIsReviewModalOpen(false)}
            onConfirm={executeOrder}
            formData={formData}
            quantity={quantity}
            grandTotal={grandTotal}
            codDue={codDue}
            SHIPPING_DEPOSIT={SHIPPING_DEPOSIT}
            isSubmitting={isSubmitting}
            setIsReviewModalOpen={setIsReviewModalOpen}
          />
        </motion.div>
      </form>
    </div>
  );
}
