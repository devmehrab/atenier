"use client";

import { motion } from "framer-motion";

export default function StaticImageGallery() {
  return (
    <section
      id="craftsmanship"
      className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-[#0c0a09] relative z-10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div>
            <p className="text-[#c2a383] uppercase tracking-[0.2em] text-xs font-semibold mb-3">
              Visual Archive
            </p>
            <h2 className="text-3xl md:text-5xl font-serif text-[#e7e5e4]">
              A closer look at <br className="hidden md:block" /> the
              craftsmanship.
            </h2>
          </div>
          {/* Decorative Line */}
          <div className="w-full md:w-1/3 h-[1px] bg-[#c2a383]/30 mb-2 md:mb-4" />
        </motion.div>

        {/* Gallery Wrapper */}
        <div className="flex flex-col gap-6 md:gap-8">
          {/* TIER 1: 3 Images (1 Large Left, 2 Stacked Right) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
            {/* Image 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className="md:col-span-7 lg:col-span-8 relative group overflow-hidden bg-[#120f0e] rounded-sm"
            >
              <div className="aspect-[4/5] md:aspect-auto md:h-[800px] w-full relative">
                <img
                  src="full.jpg"
                  alt="Full View"
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03] opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-black/10 transition-colors duration-700 group-hover:bg-transparent" />
              </div>
            </motion.div>

            {/* Images 2 & 3 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.2 }}
              className="md:col-span-5 lg:col-span-4 flex flex-col gap-6 md:gap-8"
            >
              <div className="relative group overflow-hidden bg-[#120f0e] rounded-sm h-[300px] md:h-[384px]">
                <img
                  src="zipper.jpg"
                  alt="Zipper Detail"
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03] opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
              </div>

              <div className="relative group overflow-hidden bg-[#120f0e] rounded-sm h-[300px] md:h-[384px] flex-grow">
                <img
                  src="close-leather.png"
                  alt="Leather Grain"
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03] opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
              </div>
            </motion.div>
          </div>

          {/* TIER 2: 2 Images (1 Portrait Left, 1 Landscape Right) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
            {/* Image 4 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className="md:col-span-5 lg:col-span-5 relative group overflow-hidden bg-[#120f0e] rounded-sm h-[400px] md:h-[600px]"
            >
              <img
                src="close.png"
                alt="Detail View"
                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03] opacity-90 group-hover:opacity-100"
              />
            </motion.div>

            {/* Image 5 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.2 }}
              className="md:col-span-7 lg:col-span-7 relative group overflow-hidden bg-[#120f0e] rounded-sm h-[400px] md:h-[600px]"
            >
              <img
                src="wide.png"
                alt="Landscape View"
                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03] opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
            </motion.div>
          </div>

          {/* TIER 3: 2 Images (Offset balance - Wide Left, Narrow Right) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
            {/* Image 6 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className="md:col-span-8 lg:col-span-8 relative group overflow-hidden bg-[#120f0e] rounded-sm h-[400px] md:h-[500px]"
            >
              <img
                src="tip.jpg"
                alt="Interior View"
                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03] opacity-90 group-hover:opacity-100"
              />
            </motion.div>

            {/* Image 7 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.2 }}
              className="md:col-span-4 lg:col-span-4 relative group overflow-hidden bg-[#120f0e] rounded-sm h-[400px] md:h-[500px]"
            >
              <img
                src="hand.png"
                alt="Final Detail"
                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03] opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
