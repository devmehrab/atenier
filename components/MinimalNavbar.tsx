"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X, Check } from "lucide-react";
import Link from "next/link";
import CheckoutDrawer from "./navbar/CheckoutDrawer";
import MenuDrawer from "./navbar/MenuDrawer";

export default function MinimalNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      {/* --- Main Navbar --- */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
        className="fixed top-0 left-0 w-full z-50 px-6 py-6 md:px-12 flex justify-between items-center bg-[#0c0a09]/30 backdrop-blur-md border-b border-white/5"
      >
        {/* Menu Toggle */}
        <button
          key="menu"
          onClick={() => setIsMenuOpen(true)}
          className="text-[#e7e5e4] hover:text-[#c2a383] transition-colors duration-300"
        >
          <Menu strokeWidth={1.5} size={24} />
        </button>

        {/* Brand Name */}
        <div className="text-xl font-serif tracking-widest text-[#e7e5e4] uppercase cursor-pointer">
          Atenier
        </div>

        {/* Cart Toggle */}
        <button
          key="cart"
          onClick={() => setIsCartOpen(true)}
          className="relative text-[#e7e5e4] hover:text-[#c2a383] transition-colors duration-300"
        >
          <ShoppingBag strokeWidth={1.5} size={24} />
          {/* Subtle indicator dot for an item in cart */}
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#c2a383] rounded-full"></span>
        </button>
      </motion.nav>

      {/* --- Overlay & Drawers --- */}
      <AnimatePresence>
        {/* Dark blurred background overlay */}
        {(isMenuOpen || isCartOpen) && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setIsMenuOpen(false);
              setIsCartOpen(false);
            }}
            className="fixed inset-0 bg-[#0c0a09]/80 backdrop-blur-sm z-[60]"
          />
        )}

        {/* --- MENU DRAWER --- */}
        <MenuDrawer
          key={"menu"}
          isMenuOpen={isMenuOpen}
          setIsMenuOpen={setIsMenuOpen}
        />

        {/* --- CART DRAWER --- */}
        <CheckoutDrawer
          key={"cart"}
          isCartOpen={isCartOpen}
          setIsCartOpen={setIsCartOpen}
        />
      </AnimatePresence>
    </>
  );
}
