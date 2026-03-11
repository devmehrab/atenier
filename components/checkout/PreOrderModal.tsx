"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom"; // Add this import
import { motion, AnimatePresence } from "framer-motion";
import { X, Clock, ArrowRight } from "lucide-react";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

interface PreOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PreOrderModal({ isOpen, onClose }: PreOrderModalProps) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false); // Add mounted state for Next.js
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
  });

  // Ensure portal only renders on the client side
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName.trim() || !formData.email.trim()) {
      toast.error("Please provide a valid name and email address.", {
        style: {
          background: "#120f0e",
          color: "#e7e5e4",
          border: "1px solid #e01a59",
        },
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/pre-orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to submit");

      const data = await res.json();

      toast.success("Details secured.", {
        style: {
          background: "#120f0e",
          color: "#c2a383",
          border: "1px solid #c2a383",
        },
        iconTheme: { primary: "#c2a383", secondary: "#0c0a09" },
      });

      // Redirect to the success page, passing the pre-order ID
      router.push(`/order-success?id=${data.id}&mode=preorder`);
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
      setIsSubmitting(false);
    }
  };

  // Prevent rendering on the server
  if (!mounted) return null;

  // Wrap the entire return inside createPortal
  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0c0a09]/80 backdrop-blur-md p-4"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#120f0e] border border-white/10 p-8 md:p-10 rounded-sm max-w-md w-full relative shadow-2xl"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="absolute top-6 right-6 text-[#78716c] hover:text-[#e7e5e4] transition-colors disabled:opacity-50"
            >
              <X strokeWidth={1.5} size={24} />
            </button>

            {/* Header */}
            <div className="mb-8">
              <div className="w-10 h-10 bg-[#c2a383]/10 text-[#c2a383] rounded-full flex items-center justify-center mb-4">
                <Clock size={20} />
              </div>
              <h3 className="text-2xl font-serif text-[#e7e5e4] mb-2">
                Secure Your Allocation
              </h3>
              <p className="text-xs text-[#a8a29e] leading-relaxed">
                This piece is currently in production. Leave your details below,
                and our artisans will contact you the moment stock becomes
                available. No payment is required today.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] text-[#a8a29e] uppercase tracking-widest px-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="e.g., Mahbub Islam"
                  className="w-full bg-[#0c0a09] border border-white/10 text-[#e7e5e4] focus:border-[#c2a383] rounded-sm px-4 py-3 outline-none transition-all placeholder:text-[#57534e]"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] text-[#a8a29e] uppercase tracking-widest px-1 flex justify-between">
                  <span>Email Address *</span>
                </label>
                <input
                  type="email"
                  required
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="hello@example.com"
                  className="w-full bg-[#0c0a09] border border-white/10 text-[#e7e5e4] focus:border-[#c2a383] rounded-sm px-4 py-3 outline-none transition-all placeholder:text-[#57534e]"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-4 group relative px-8 py-4 bg-[#c2a383] text-[#0c0a09] font-medium tracking-widest uppercase text-xs overflow-hidden transition-all hover:bg-[#d4b595] disabled:opacity-70 disabled:hover:bg-[#c2a383] flex justify-center items-center gap-2"
              >
                {isSubmitting ? (
                  "Registering..."
                ) : (
                  <>
                    Join the Waitlist{" "}
                    <ArrowRight
                      size={14}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body, // This is the magic part!
  );
}
