import Link from "next/link";

export default function MinimalFooter() {
  return (
    <footer className="bg-[#0c0a09] pt-24 pb-12 px-6 md:px-12 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
        {/* Brand */}
        <div>
          <h2 className="text-3xl font-serif tracking-widest text-[#e7e5e4] uppercase mb-4">
            Atenier
          </h2>
          <p className="text-xs text-[#78716c] max-w-xs leading-relaxed">
            Crafting heirlooms for the modern era. European minimalism meets
            American heritage.
          </p>
        </div>

        {/* Links */}
        <div className="flex gap-12 text-sm text-[#a8a29e]">
          <div className="flex gap-4">
            <a
              href="https://www.instagram.com/ateniershop/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#c2a383] transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61585076325424"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#c2a383] transition-colors"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t z-[-100] border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#57534e]">
        <p>&copy; {new Date().getFullYear()} Atenier. All rights reserved.</p>
        <div className="flex gap-6">
          <Link
            href="/privacy-policy" // UPDATED HERE
            className="hover:text-[#e7e5e4] transition-colors"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms-of-service" // UPDATED HERE
            className="hover:text-[#e7e5e4] transition-colors"
          >
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
