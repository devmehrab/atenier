"use client";

import { motion } from "framer-motion";

export default function HeroCinematic() {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[#0c0a09]/60 z-10" />{" "}
        {/* Slightly darker overlay for text readability */}
        <img
          src="hero.jpg"
          alt="Vintage Wallet Texture"
          className="w-full h-full object-cover opacity-50 blur-[3px]"
        />
      </div>

      {/* Cinematic Text Reveal */}
      <div className="z-20 flex flex-col items-center text-center px-6 max-w-3xl">
        {/* Overline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="text-[#c2a383] tracking-widest uppercase text-xs md:text-sm font-semibold mb-6"
        >
          Classic European Design
        </motion.p>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif tracking-tight text-white mb-6"
        >
          Built for the Modern Road.
        </motion.h1>

        {/* Sub-headline / Narrative (New Addition) */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
          className="text-gray-300 text-lg md:text-xl font-light leading-relaxed max-w-xl mb-8"
        >
          Bridging vintage Americana with everyday utility. Bold equestrian
          embossing and a secure zip-around finish, crafted for those who
          appreciate rugged sophistication.
        </motion.p>

        {/* Aesthetic Line Divider */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 1.2 }}
          className="w-[1px] h-24 bg-gradient-to-b from-[#c2a383] to-transparent mt-4"
        />
      </div>
    </section>
  );
}
