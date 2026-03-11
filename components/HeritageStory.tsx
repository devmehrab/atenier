"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function HeritageStory() {
  const sectionRef = useRef<HTMLElement>(null);

  // Creates a subtle parallax effect for the right column as the user scrolls
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const yParallax = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section
      ref={sectionRef}
      id="heritage"
      className="relative py-32 md:py-48 px-6 md:px-12 lg:px-24 bg-[#0c0a09] overflow-hidden flex items-center"
    >
      {/* Animated Vertical Line from Hero */}
      <motion.div
        initial={{ height: 0 }}
        whileInView={{ height: "120px" }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-0 left-8 md:left-24 w-[1px] bg-gradient-to-b from-[#c2a383]/50 to-transparent"
      />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 relative z-10">
        {/* --- LEFT COLUMN: Editorial Title & Badge --- */}
        <div className="lg:col-span-5 flex flex-col justify-center relative">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-[#c2a383] uppercase tracking-[0.3em] text-xs font-semibold mb-6"
          >
            The Ethos
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="text-5xl md:text-7xl font-serif text-[#e7e5e4] leading-[1.1] tracking-tight"
          >
            A Nod to <br />
            <span className="italic text-[#78716c] font-light">
              the Golden
            </span>{" "}
            <br />
            Era.
          </motion.h2>

          {/* Rotating Brand Seal (SVG) */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="hidden md:block absolute -bottom-16 -right-8 w-32 h-32 opacity-30 pointer-events-none"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full fill-[#c2a383]">
              <path
                id="circlePath"
                d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                fill="transparent"
              />
              <text fontSize="10" letterSpacing="3.5" fontWeight="600">
                <textPath href="#circlePath">
                  CRAFTED FOR THE MODERN ERA • ATENIER •
                </textPath>
              </text>
            </svg>
          </motion.div>
        </div>

        {/* --- RIGHT COLUMN: The Narrative (with Parallax) --- */}
        <motion.div
          style={{ y: yParallax }}
          className="lg:col-span-7 flex flex-col justify-center pt-8 lg:pt-24"
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="relative pl-6 md:pl-12 border-l border-[#1a1614]"
          >
            {/* Giant subtle decorative quote mark */}
            <span className="absolute -top-12 -left-5 text-7xl md:text-[120px] font-serif text-[#1a1614] leading-none pointer-events-none select-none">
              "
            </span>

            {/* Primary Catchphrase */}
            <p className="text-2xl md:text-4xl font-serif text-[#e7e5e4] leading-snug mb-8">
              Born from the{" "}
              <span className="text-[#c2a383] italic">rugged elegance</span> of
              classic Americana and the tailored refinement of European design.
            </p>

            {/* Secondary Details */}
            <p className="text-sm md:text-base text-[#a8a29e] leading-loose font-light max-w-xl">
              Focused purely on form and function. Richly textured brown
              polyurethane leather with striking vintage embossing, ensuring
              every detail is secured by an uncompromising heavy-duty zipper
              finish.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
