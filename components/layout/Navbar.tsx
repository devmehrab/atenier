"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

const AtenierLogo = () => (
  <svg
    fill="none"
    height="28"
    viewBox="0 0 32 32"
    width="28"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      className="fill-primary"
      rx="8"
      width="32"
      height="32"
      fillOpacity="0.1"
      stroke="currentColor"
      strokeWidth="1"
    />
    <path
      d="M17.6482 10.1305L15.8785 7.02588L12.9295 10.1305H17.6482Z"
      className="fill-primary"
    />
    <path
      d="M19.6866 13.0641H14.1232L16.9049 18.0682L19.6866 13.0641Z"
      className="fill-primary"
    />
    <path
      d="M16.9049 20.3015L13.8443 15.3414H10.8953L16.9049 26.0658L22.9144 15.3414H19.9654L16.9049 20.3015Z"
      className="fill-primary"
    />
  </svg>
);

export default function Navbar() {
  return (
    <header className="sticky top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/40 transition-all duration-300">
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="group-hover:scale-105 transition-transform duration-300">
            <AtenierLogo />
          </div>
          <p className="font-semibold text-lg tracking-widest uppercase text-foreground">
            Atenier <span className="font-light text-primary">Tech</span>
          </p>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10">
          {["হোম", "টেমপ্লেট", "ফিচারস", "FAQ"].map((item, index) => (
            <li key={item}>
              <Link
                href={
                  index === 0
                    ? "#home"
                    : index === 1
                      ? "#templates"
                      : index === 2
                        ? "#features"
                        : "#faq"
                }
                className="text-sm font-light tracking-wide text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                {item}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <div>
          <Link href="#templates">
            <Button
              variant="outline"
              className="rounded-full border-border/60 text-foreground hover:border-primary hover:bg-primary/5 hover:text-primary tracking-wider text-xs px-6 h-10 transition-all duration-300"
            >
              শুরু করুন
            </Button>
          </Link>
        </div>
      </nav>
    </header>
  );
}
