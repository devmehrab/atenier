"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  PackageSearch,
  LogOut,
  Menu,
  X,
  Package,
  Users,
} from "lucide-react";
import { toast } from "react-hot-toast";

export default function AdminSidebar({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Do not show the sidebar on the login page
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      toast.success("Disconnected successfully.", {
        style: {
          background: "#120f0e",
          color: "#c2a383",
          border: "1px solid #c2a383",
        },
        iconTheme: { primary: "#c2a383", secondary: "#0c0a09" },
      });
      router.push("/admin/login");
    } catch (error) {
      toast.error("Logout failed.");
    }
  };

  const navLinks = [
    { name: "Order Ledger", href: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Product Manage", href: "/admin/product", icon: PackageSearch },
    { name: "Waitlist", href: "/admin/waitlist", icon: Users },
  ];
  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-[#120f0e] border-r border-white/5 text-[#e7e5e4]">
      {/* Brand Header */}
      <div className="p-8 border-b border-white/5 flex items-center gap-4">
        <div className="w-10 h-10 bg-[#c2a383]/10 text-[#c2a383] rounded-sm flex items-center justify-center shrink-0">
          <Package size={20} />
        </div>
        <div>
          <h1 className="text-xl font-serif uppercase tracking-widest leading-none">
            Command
          </h1>
          <span className="text-[10px] text-[#c2a383] uppercase tracking-[0.2em]">
            Atenier System
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 py-8 px-4 flex flex-col gap-2">
        <span className="text-[10px] text-[#78716c] uppercase tracking-widest px-4 mb-2">
          Modules
        </span>
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-sm transition-all text-sm uppercase tracking-widest ${
                isActive
                  ? "bg-[#c2a383]/10 text-[#c2a383] border border-[#c2a383]/20"
                  : "text-[#a8a29e] hover:text-[#e7e5e4] hover:bg-white/5 border border-transparent"
              }`}
            >
              <Icon size={18} />
              {link.name}
            </Link>
          );
        })}
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-white/5">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-[#78716c] hover:text-[#e01a59] hover:bg-[#e01a59]/10 rounded-sm transition-all text-sm uppercase tracking-widest"
        >
          <LogOut size={18} />
          Disconnect
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0c0a09] flex selection:bg-[#c2a383] selection:text-[#0c0a09]">
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-72 fixed inset-y-0 left-0 z-50">
        <SidebarContent />
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-20 bg-[#120f0e] border-b border-white/5 z-40 flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#c2a383]/10 text-[#c2a383] rounded-sm flex items-center justify-center">
            <Package size={16} />
          </div>
          <h1 className="text-lg font-serif text-[#e7e5e4] uppercase tracking-widest">
            Command
          </h1>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="text-[#e7e5e4] hover:text-[#c2a383] transition-colors"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="md:hidden fixed inset-0 bg-[#0c0a09]/80 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="md:hidden fixed inset-y-0 left-0 w-3/4 max-w-sm bg-[#120f0e] z-[60] shadow-2xl"
            >
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="absolute top-6 right-6 text-[#78716c] hover:text-[#e7e5e4]"
              >
                <X size={24} />
              </button>
              <SidebarContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="flex-1 w-full md:ml-72 pt-20 md:pt-0">{children}</main>
    </div>
  );
}
