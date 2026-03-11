"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Package,
  LogOut,
  Clock,
  CheckCircle,
  Truck,
  XCircle,
  Eye,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { Toaster, toast } from "react-hot-toast";
import OrderDetailsDrawer, {
  OrderDetails,
} from "@/components/admin/OrderDetailsDrawer";

// Define the shape of our Order data based on the Mongoose model
interface OrderType {
  _id: string;
  fullName: string;
  phone: string;
  district: string;
  trxId: string;
  quantity: number;
  codDue: number;
  status: "Pending" | "Confirmed" | "Shipped" | "Delivered" | "Cancelled";
  createdAt: string;
}

export default function AdminDashboard() {
  const [orders, setOrders] = useState<OrderType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<OrderDetails | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Helper to open drawer
  const openDrawer = (order: OrderType) => {
    // Map OrderType to OrderDetails expected by OrderDetailsDrawer,
    // providing sensible defaults for fields not present in OrderType.
    const details: OrderDetails = {
      _id: order._id,
      orderNumber: (order as any).orderNumber ?? "",
      fullName: order.fullName,
      phone: order.phone,
      district: order.district,
      trxId: order.trxId,
      quantity: order.quantity,
      codDue: order.codDue,
      status: order.status,
      createdAt: order.createdAt,
      // fields required by OrderDetails that aren't in OrderType:
      thana: (order as any).thana ?? "",
      address: (order as any).address ?? "",
      landmark: (order as any).landmark ?? "",
      itemTotal: (order as any).itemTotal ?? 0,
      shippingDeposit: (order as any).shippingDeposit ?? 0,
      grandTotal: (order as any).grandTotal ?? order.codDue ?? 0,
    };
    setSelectedOrder(details);
    setIsDrawerOpen(true);
  };
  const router = useRouter();

  // Fetch orders on load
  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await fetch("/api/admin/orders");
      if (!res.ok) throw new Error("Failed to fetch orders");
      const data = await res.json();
      setOrders(data);
    } catch (error) {
      toast.error("Could not load orders.", {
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

  // Handle Status Change
  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const res = await fetch("/api/admin/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });

      if (!res.ok) throw new Error("Failed to update status");

      // Update local state to reflect the change immediately
      setOrders((prev) =>
        prev.map((order) =>
          order._id === id
            ? { ...order, status: newStatus as OrderType["status"] }
            : order,
        ),
      );

      toast.success("Status updated.", {
        style: {
          background: "#120f0e",
          color: "#c2a383",
          border: "1px solid #c2a383",
        },
        iconTheme: { primary: "#c2a383", secondary: "#0c0a09" },
      });
    } catch (error) {
      toast.error("Update failed.");
    }
  };

  // Handle Logout
  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      router.push("/admin/login");
    } catch (error) {
      toast.error("Logout failed.");
    }
  };

  // Helper function for status colors
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending":
        return "text-[#c2a383] bg-[#c2a383]/10 border-[#c2a383]/20";
      case "Confirmed":
        return "text-blue-400 bg-blue-400/10 border-blue-400/20";
      case "Shipped":
        return "text-purple-400 bg-purple-400/10 border-purple-400/20";
      case "Delivered":
        return "text-green-400 bg-green-400/10 border-green-400/20";
      case "Cancelled":
        return "text-[#e01a59] bg-[#e01a59]/10 border-[#e01a59]/20";
      default:
        return "text-[#a8a29e] bg-white/5 border-white/10";
    }
  };

  return (
    <div className="min-h-screen bg-[#0c0a09] text-[#e7e5e4] font-sans selection:bg-[#c2a383] selection:text-[#0c0a09] flex flex-col">
      <Toaster position="top-center" />
      <OrderDetailsDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        order={selectedOrder}
      />

      {/* Main Content */}
      <main className="flex-grow p-6 md:p-12 max-w-[1600px] mx-auto w-full">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-serif text-[#e7e5e4] mb-2">
              Order Ledger
            </h2>
            <p className="text-sm text-[#78716c] font-light">
              Monitor and manage all incoming acquisitions.
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-widest text-[#a8a29e]">
              Total Entries
            </p>
            <p className="text-2xl font-mono text-[#c2a383]">{orders.length}</p>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-[#120f0e] border border-white/5 rounded-sm overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#1a1614] border-b border-white/5 text-[10px] uppercase tracking-widest text-[#a8a29e]">
                  <th className="p-5 font-medium">Date</th>
                  <th className="p-5 font-medium">Customer & TrxID</th>
                  <th className="p-5 font-medium">Destination</th>
                  <th className="p-5 font-medium">Qty / Due</th>
                  <th className="p-5 font-medium">Status Control</th>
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
                ) : orders.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="p-12 text-center text-[#78716c] italic tracking-widest uppercase text-xs"
                    >
                      No records found.
                    </td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <motion.tr
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      key={order._id}
                      className="hover:bg-white/[0.02] transition-colors"
                    >
                      {/* Date */}
                      <td className="p-5 text-[#a8a29e] whitespace-nowrap">
                        {new Date(order.createdAt).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </td>

                      {/* Customer & TrxID */}
                      <td className="p-5">
                        <div className="flex flex-col gap-1">
                          <span className="text-[#e7e5e4] font-medium">
                            {order.fullName}
                          </span>
                          <span className="text-[#78716c] font-mono text-xs">
                            {order.phone}
                          </span>
                          <span className="text-[#c2a383] font-mono text-[10px] uppercase tracking-widest bg-[#c2a383]/10 w-fit px-1.5 py-0.5 rounded-sm mt-1">
                            Trx: {order.trxId}
                          </span>
                        </div>
                      </td>

                      {/* Destination */}
                      <td className="p-5 text-[#a8a29e] capitalize">
                        {order.district}
                      </td>

                      {/* Finances */}
                      <td className="p-5">
                        <div className="flex flex-col">
                          <span className="text-[#e7e5e4]">
                            x{order.quantity}
                          </span>
                          <span className="text-[#78716c] font-mono text-xs mt-1">
                            Due: ৳{order.codDue}
                          </span>
                        </div>
                      </td>

                      {/* Status Control & Actions */}
                      <td className="p-5">
                        <div className="flex items-center gap-4">
                          <select
                            value={order.status}
                            onChange={(e) =>
                              handleStatusChange(order._id, e.target.value)
                            }
                            className={`appearance-none outline-none border rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-widest cursor-pointer transition-colors ${getStatusColor(order.status)}`}
                          >
                            <option
                              value="Pending"
                              className="bg-[#0c0a09] text-[#e7e5e4]"
                            >
                              Pending
                            </option>
                            <option
                              value="Confirmed"
                              className="bg-[#0c0a09] text-[#e7e5e4]"
                            >
                              Confirmed
                            </option>
                            <option
                              value="Shipped"
                              className="bg-[#0c0a09] text-[#e7e5e4]"
                            >
                              Shipped
                            </option>
                            <option
                              value="Delivered"
                              className="bg-[#0c0a09] text-[#e7e5e4]"
                            >
                              Delivered
                            </option>
                            <option
                              value="Cancelled"
                              className="bg-[#0c0a09] text-[#e7e5e4]"
                            >
                              Cancelled
                            </option>
                          </select>

                          {/* The new View Details Button */}
                          <button
                            onClick={() => openDrawer(order)}
                            className="p-2 text-[#78716c] hover:text-[#c2a383] bg-white/5 hover:bg-white/10 rounded-full transition-colors group"
                            title="View Full Details"
                          >
                            <Eye
                              size={16}
                              className="group-hover:scale-110 transition-transform"
                            />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
