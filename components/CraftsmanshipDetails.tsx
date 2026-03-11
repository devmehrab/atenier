"use client";

import { motion } from "framer-motion";

const details = [
  {
    id: "01",
    title: "Signature Vintage Embossing",
    description:
      "Drawing inspiration from classic European and American retro aesthetics, the rich brown polyurethane leather features a deeply embossed equestrian motif, adding timeless character to your everyday carry.",
  },
  {
    id: "02",
    title: "Horizontal Zip-Around Security",
    description:
      "Engineered for the modern pace with a nod to classic utility. The sturdy horizontal zipper closure ensures your valuables stay completely secure, while the smooth lining protects your cards and cash.",
  },
  {
    id: "03",
    title: "Rugged Retro Craftsmanship",
    description:
      "Meticulously detailed with bold contrast stitching and distinct vintage-inspired branding. Crafted from premium polyurethane leather, it delivers rugged durability and a sophisticated, textured finish right out of the box.",
  },
];

export default function CraftsmanshipDetails() {
  return (
    <section
      id="anatomy"
      className="py-32 px-6 md:px-12 lg:px-24 bg-[#0c0a09] relative z-10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="mb-24"
        >
          <h2 className="text-sm tracking-[0.3em] uppercase text-[#c2a383] mb-4">
            The Anatomy
          </h2>
          <div className="w-12 h-[1px] bg-[#c2a383]/50" />
        </motion.div>

        {/* Staggered Details List */}
        <div className="flex flex-col gap-24 md:gap-32">
          {details.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 1.2,
                delay: index * 0.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`flex flex-col md:flex-row gap-6 md:gap-12 items-start ${index % 2 !== 0 ? "md:flex-row-reverse" : ""}`}
            >
              {/* Large Outline Number */}
              <div
                className="text-6xl md:text-8xl font-serif text-transparent"
                style={{ WebkitTextStroke: "1px #3a322d" }}
              >
                {item.id}
              </div>

              {/* Text Content */}
              <div className="max-w-md pt-2 md:pt-6">
                <h3 className="text-2xl md:text-3xl font-serif text-[#e7e5e4] mb-4">
                  {item.title}
                </h3>
                <p className="text-[#a8a29e] leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
