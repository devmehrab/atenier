import React from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
export default function MenuDrawer({
  isMenuOpen,
  setIsMenuOpen,
}: {
  isMenuOpen: boolean;
  setIsMenuOpen: (isOpen: boolean) => void;
}) {
  return (
    <>
      {" "}
      {isMenuOpen && (
        <motion.div
          key="menu-drawer" // <-- ADDED KEY HERE
          initial={{ x: "-100%" }}
          animate={{ x: 0 }}
          exit={{ x: "-100%" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed top-0 left-0 h-full w-full md:w-[400px] bg-[#120f0e] z-[70] border-r border-white/5 p-8 md:p-12 flex flex-col"
        >
          {/* ... rest of your menu drawer code ... */}
          <div className="flex justify-between items-center mb-16">
            <span className="text-sm tracking-widest uppercase text-[#c2a383]">
              Navigation
            </span>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="text-[#e7e5e4] hover:text-[#c2a383] transition-colors"
            >
              <X strokeWidth={1.5} size={28} />
            </button>
          </div>

          <div className="flex flex-col gap-8 text-3xl font-serif text-[#e7e5e4]">
            <a
              href="#heritage"
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-[#c2a383] transition-colors"
            >
              Our Heritage
            </a>
            <a
              href="#craftsmanship"
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-[#c2a383] transition-colors"
            >
              Craftsmanship
            </a>
            <a
              href="#anatomy"
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-[#c2a383] transition-colors"
            >
              Anatomy
            </a>
            <a
              href="#purchase"
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-[#c2a383] transition-colors"
            >
              Purchase
            </a>
          </div>

          <div className="mt-auto flex gap-6 text-sm text-[#78716c] uppercase tracking-widest">
            <a
              href="https://www.instagram.com/ateniershop/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#e7e5e4] transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61585076325424"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#e7e5e4] transition-colors"
            >
              Facebook
            </a>
          </div>
        </motion.div>
      )}
    </>
  );
}
