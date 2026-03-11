"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { ReactNode } from "react";

interface SmoothScrollLayoutProps {
  children: ReactNode;
}

export default function SmoothScrollLayout({
  children,
}: SmoothScrollLayoutProps) {
  return (
    // Lenis wrapper for smooth scrolling
    <ReactLenis root options={{ lerp: 0.05, smoothWheel: true }}>
      {/* Global styling wrapper: Deep warm black/brown background, elegant off-white text */}
      <div className="min-h-screen bg-[#0c0a09] text-[#e7e5e4] selection:bg-[#c2a383] selection:text-[#0c0a09] font-sans">
        {children}
      </div>
    </ReactLenis>
  );
}
