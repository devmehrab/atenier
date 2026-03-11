"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Save, AlertCircle, RefreshCw } from "lucide-react";
import { Toaster, toast } from "react-hot-toast";

export default function ProductManagePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  const [formData, setFormData] = useState({
    isPreOrder: true,
    currentPrice: 1250,
    previousPrice: 1800,
    stockAmount: 6,
  });

  // 1. Fetch live data on load
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch("/api/admin/product");
        if (!res.ok) throw new Error("Failed to load settings");
        const data = await res.json();

        setFormData({
          isPreOrder: data.isPreOrder,
          currentPrice: data.currentPrice,
          previousPrice: data.previousPrice,
          stockAmount: data.stockAmount,
        });
      } catch (error) {
        toast.error("Could not connect to database.");
      } finally {
        setIsFetching(false);
      }
    };

    fetchSettings();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    // Ensure numbers are stored as numbers, not strings
    setFormData((prev) => ({ ...prev, [name]: Number(value) }));
  };

  const handleToggle = () => {
    setFormData((prev) => ({ ...prev, isPreOrder: !prev.isPreOrder }));
  };

  // 2. Save data to MongoDB
  const handleSave = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/admin/product", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to save settings");

      toast.success("Product settings synchronized.", {
        style: {
          background: "#120f0e",
          color: "#c2a383",
          border: "1px solid #c2a383",
        },
        iconTheme: { primary: "#c2a383", secondary: "#0c0a09" },
      });
    } catch (error) {
      toast.error("Failed to save changes.", {
        style: {
          background: "#120f0e",
          color: "#e01a59",
          border: "1px solid #e01a59",
        },
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isFetching) {
    return (
      <div className="flex h-screen items-center justify-center text-[#78716c] uppercase tracking-widest text-xs gap-3">
        <RefreshCw className="animate-spin" size={16} /> Establishing Uplink...
      </div>
    );
  }

  return (
    <div className="p-6 md:p-12 max-w-4xl w-full">
      <Toaster position="top-center" />

      <div className="mb-10 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h2 className="text-3xl font-serif text-[#e7e5e4] mb-2">
            Product Configurations
          </h2>
          <p className="text-sm text-[#78716c] font-light">
            Manage pricing, stock limits, and fulfillment modes.
          </p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-10"
      >
        {/* Fulfillment Mode Toggle */}
        <div className="bg-[#120f0e] border border-white/5 p-8 rounded-sm shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h3 className="text-lg font-serif text-[#e7e5e4] mb-1">
              Fulfillment Mode
            </h3>
            <p className="text-xs text-[#a8a29e] max-w-sm leading-relaxed">
              Switching to Pre-Order updates the storefront messaging to
              indicate the item is currently in production.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span
              className={`text-[10px] uppercase tracking-widest ${!formData.isPreOrder ? "text-[#c2a383]" : "text-[#78716c]"}`}
            >
              Live Stock
            </span>
            <button
              onClick={handleToggle}
              className={`relative inline-flex h-8 w-16 items-center rounded-full transition-colors focus:outline-none ${
                formData.isPreOrder ? "bg-[#c2a383]" : "bg-white/10"
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-[#0c0a09] transition-transform ${
                  formData.isPreOrder ? "translate-x-9" : "translate-x-1"
                }`}
              />
            </button>
            <span
              className={`text-[10px] uppercase tracking-widest ${formData.isPreOrder ? "text-[#c2a383]" : "text-[#78716c]"}`}
            >
              Pre-Order
            </span>
          </div>
        </div>

        {/* Pricing & Stock Settings */}
        <div className="bg-[#120f0e] border border-white/5 p-8 rounded-sm shadow-xl">
          <h3 className="text-lg font-serif text-[#c2a383] mb-6 border-b border-white/5 pb-4">
            Storefront Variables
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Current Price */}
            <div className="flex flex-col gap-2">
              <label className="text-[10px] text-[#a8a29e] uppercase tracking-widest px-1">
                Current Selling Price (৳)
              </label>
              <input
                type="number"
                name="currentPrice"
                value={formData.currentPrice}
                onChange={handleInputChange}
                className="w-full bg-[#0c0a09] border border-white/10 text-[#e7e5e4] focus:border-[#c2a383] rounded-sm px-4 py-3.5 outline-none transition-all font-mono"
              />
            </div>

            {/* Previous Price */}
            <div className="flex flex-col gap-2">
              <label className="text-[10px] text-[#a8a29e] uppercase tracking-widest px-1">
                Previous Price (Strikethrough) (৳)
              </label>
              <input
                type="number"
                name="previousPrice"
                value={formData.previousPrice}
                onChange={handleInputChange}
                className="w-full bg-[#0c0a09] border border-white/10 text-[#e7e5e4] focus:border-[#c2a383] rounded-sm px-4 py-3.5 outline-none transition-all font-mono"
              />
            </div>

            {/* Stock Amount */}
            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-[10px] text-[#a8a29e] uppercase tracking-widest px-1">
                Maximum Order Limit
              </label>
              <input
                type="number"
                name="stockAmount"
                value={formData.stockAmount}
                onChange={handleInputChange}
                className="w-full bg-[#0c0a09] border border-white/10 text-[#e7e5e4] focus:border-[#c2a383] rounded-sm px-4 py-3.5 outline-none transition-all font-mono"
              />
              <div className="flex items-center gap-2 mt-2 text-[#78716c]">
                <AlertCircle size={14} />
                <span className="text-[10px] uppercase tracking-widest">
                  Limits the maximum quantity a single user can add at checkout.
                </span>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="mt-10 pt-6 border-t border-white/5 flex justify-end">
            <button
              onClick={handleSave}
              disabled={isLoading}
              className="w-full md:w-auto px-8 py-4 bg-[#c2a383] text-[#0c0a09] font-medium tracking-widest uppercase text-xs hover:bg-[#d4b595] transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:hover:bg-[#c2a383]"
            >
              {isLoading ? (
                <>
                  <RefreshCw size={16} className="animate-spin" />{" "}
                  Synchronizing...
                </>
              ) : (
                <>
                  <Save size={16} /> Save Configurations
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
