"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Users, Mail, Phone, Clock } from "lucide-react";
import { Toaster, toast } from "react-hot-toast";

interface PreOrderType {
  _id: string;
  orderNumber: string;
  fullName: string;
  phone: string;
  email?: string;
  status: "Pending" | "Notified" | "Purchased";
  createdAt: string;
}

export default function WaitlistPage() {
  const [leads, setLeads] = useState<PreOrderType[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      const res = await fetch("/api/admin/pre-orders");
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setLeads(data);
    } catch (error) {
      toast.error("Could not load waitlist data.", {
        style: {
          background: "#120f0e",
          color: "#e01a59",
          border: "1px solid #e01a59",
        },
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const res = await fetch("/api/admin/pre-orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });

      if (!res.ok) throw new Error("Update failed");

      setLeads((prev) =>
        prev.map((lead) =>
          lead._id === id
            ? { ...lead, status: newStatus as PreOrderType["status"] }
            : lead,
        ),
      );

      toast.success("Lead status updated.", {
        style: {
          background: "#120f0e",
          color: "#c2a383",
          border: "1px solid #c2a383",
        },
        iconTheme: { primary: "#c2a383", secondary: "#0c0a09" },
      });
    } catch (error) {
      toast.error("Status update failed.");
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending":
        return "text-[#c2a383] bg-[#c2a383]/10 border-[#c2a383]/20";
      case "Notified":
        return "text-blue-400 bg-blue-400/10 border-blue-400/20";
      case "Purchased":
        return "text-green-400 bg-green-400/10 border-green-400/20";
      default:
        return "text-[#a8a29e] bg-white/5 border-white/10";
    }
  };

  return (
    <div className="p-6 md:p-12 max-w-[1600px] mx-auto w-full flex flex-col min-h-screen">
      <Toaster position="top-center" />

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-serif text-[#e7e5e4] mb-2 flex items-center gap-3">
            <Users className="text-[#c2a383]" size={28} />
            Waitlist Ledger
          </h2>
          <p className="text-sm text-[#78716c] font-light">
            Monitor prospective clients awaiting allocation.
          </p>
        </div>
        <div className="text-left sm:text-right">
          <p className="text-[10px] uppercase tracking-widest text-[#a8a29e]">
            Total Leads
          </p>
          <p className="text-2xl font-mono text-[#c2a383]">{leads.length}</p>
        </div>
      </div>

      <div className="bg-[#120f0e] border border-white/5 rounded-sm overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#1a1614] border-b border-white/5 text-[10px] uppercase tracking-widest text-[#a8a29e]">
                <th className="p-5 font-medium">Registration Time</th>
                <th className="p-5 font-medium">Waitlist ID</th>
                <th className="p-5 font-medium">Client Info</th>
                <th className="p-5 font-medium">Contact Details</th>
                <th className="p-5 font-medium">Lead Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm font-light">
              {isLoading ? (
                <tr>
                  <td
                    colSpan={5}
                    className="p-12 text-center text-[#78716c] italic tracking-widest uppercase text-xs"
                  >
                    Syncing database...
                  </td>
                </tr>
              ) : leads.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="p-12 text-center text-[#78716c] italic tracking-widest uppercase text-xs"
                  >
                    No leads recorded yet.
                  </td>
                </tr>
              ) : (
                leads.map((lead) => (
                  <motion.tr
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    key={lead._id}
                    className="hover:bg-white/[0.02] transition-colors"
                  >
                    {/* Date & Time */}
                    <td className="p-5 text-[#a8a29e] whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <Clock size={14} className="text-[#78716c]" />
                        {new Date(lead.createdAt).toLocaleString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit",
                          hour12: true,
                        })}
                      </div>
                    </td>

                    {/* Order Number */}
                    <td className="p-5">
                      <span className="font-mono text-xs text-[#c2a383] bg-[#c2a383]/10 px-2 py-1 rounded-sm border border-[#c2a383]/20">
                        {lead.orderNumber}
                      </span>
                    </td>

                    {/* Client Info */}
                    <td className="p-5">
                      <span className="text-[#e7e5e4] font-medium">
                        {lead.fullName}
                      </span>
                    </td>

                    {/* Contact Info */}
                    <td className="p-5">
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-2 text-[#a8a29e]">
                          <Mail size={12} className="text-[#78716c]" />
                          <span className="font-mono text-xs">
                            {lead.email}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Status Control */}
                    <td className="p-5">
                      <select
                        value={lead.status}
                        onChange={(e) =>
                          handleStatusChange(lead._id, e.target.value)
                        }
                        className={`appearance-none outline-none border rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-widest cursor-pointer transition-colors ${getStatusColor(lead.status)}`}
                      >
                        <option
                          value="Pending"
                          className="bg-[#0c0a09] text-[#e7e5e4]"
                        >
                          Pending
                        </option>
                        <option
                          value="Notified"
                          className="bg-[#0c0a09] text-[#e7e5e4]"
                        >
                          Notified
                        </option>
                        <option
                          value="Purchased"
                          className="bg-[#0c0a09] text-[#e7e5e4]"
                        >
                          Purchased
                        </option>
                      </select>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
