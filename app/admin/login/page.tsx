"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { Toaster, toast } from "react-hot-toast"; // Corrected imports

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        throw new Error("Invalid credentials.");
      }

      // Success!
      toast.success("Access Granted. Initializing portal...", {
        duration: 1500,
        style: {
          background: "#120f0e",
          color: "#c2a383",
          border: "1px solid #c2a383",
          fontSize: "14px",
          letterSpacing: "0.05em",
        },
        iconTheme: {
          primary: "#c2a383",
          secondary: "#0c0a09",
        },
      });

      // Redirect to the protected dashboard after a short delay
      setTimeout(() => {
        router.push("/admin/dashboard");
      }, 1500);
    } catch (error: any) {
      toast.error(error.message || "Authentication failed.", {
        duration: 3000,
        style: {
          background: "#120f0e",
          color: "#e7e5e4",
          border: "1px solid #e01a59",
          fontSize: "14px",
          letterSpacing: "0.05em",
        },
        iconTheme: {
          primary: "#e01a59",
          secondary: "#e7e5e4",
        },
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0c0a09] text-[#e7e5e4] font-sans flex flex-col items-center justify-center px-6 selection:bg-[#c2a383] selection:text-[#0c0a09]">
      {/* React Hot Toast Toaster */}
      <Toaster position="top-center" reverseOrder={false} />

      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#1a1614] rounded-full blur-[100px] opacity-40 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-md bg-[#120f0e] border border-white/10 p-8 md:p-12 rounded-sm shadow-2xl"
      >
        <div className="flex flex-col items-center mb-10">
          <div className="w-12 h-12 bg-[#c2a383]/10 text-[#c2a383] rounded-full flex items-center justify-center mb-6">
            <Lock size={20} />
          </div>
          <h1 className="text-2xl font-serif text-[#e7e5e4] tracking-wide uppercase">
            Atenier Command
          </h1>
          <p className="text-xs text-[#78716c] tracking-widest uppercase mt-2">
            Restricted Access
          </p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] text-[#a8a29e] uppercase tracking-widest px-1">
              Admin Directive (Email)
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@atenier.com"
              className="w-full bg-[#0c0a09] border border-white/10 text-[#e7e5e4] focus:border-[#c2a383] rounded-sm px-4 py-4 outline-none transition-all placeholder:text-[#57534e]"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] text-[#a8a29e] uppercase tracking-widest px-1">
              Passcode
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full bg-[#0c0a09] border border-white/10 text-[#e7e5e4] focus:border-[#c2a383] rounded-sm px-4 py-4 outline-none transition-all placeholder:text-[#57534e] tracking-widest"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-4 group relative px-8 py-4 bg-[#c2a383] text-[#0c0a09] font-medium tracking-widest uppercase text-sm overflow-hidden transition-all hover:bg-[#d4b595] disabled:opacity-70 disabled:hover:bg-[#c2a383] flex justify-center items-center gap-3"
          >
            {isLoading ? (
              "Authenticating..."
            ) : (
              <>
                Initiate Uplink
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </>
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
