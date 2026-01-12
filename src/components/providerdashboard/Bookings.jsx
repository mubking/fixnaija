"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Mail, MoreHorizontal, CheckCircle, XCircle, MessageSquare } from "lucide-react";

/* ------------------ DUMMY DATA ------------------ */
const initialBookings = [
  {
    id: "1",
    customerName: "Alice Johnson",
    customerAvatar: "https://i.pravatar.cc/100?img=1",
    serviceName: "Professional Portrait",
    date: "2026-01-15",
    time: "14:00",
    status: "pending",
    amount: 150,
    notes: "Please bring props.",
  },
  {
    id: "2",
    customerName: "Bob Smith",
    customerAvatar: "https://i.pravatar.cc/100?img=2",
    serviceName: "Home Deep Cleaning",
    date: "2026-01-16",
    time: "09:00",
    status: "accepted",
    amount: 50,
  },
  {
    id: "3",
    customerName: "Clara Lee",
    customerAvatar: "https://i.pravatar.cc/100?img=3",
    serviceName: "Hair Styling",
    date: "2026-01-17",
    time: "11:00",
    status: "completed",
    amount: 80,
  },
  {
    id: "4",
    customerName: "Daniel Kim",
    customerAvatar: "https://i.pravatar.cc/100?img=4",
    serviceName: "Carpet Cleaning",
    date: "2026-01-18",
    time: "16:00",
    status: "cancelled",
    amount: 60,
  },
];

/* ------------------ COMPONENT ------------------ */
export default function BookingsPage() {
  const [bookings, setBookings] = useState(initialBookings);
  const [activeTab, setActiveTab] = useState("all");

  const handleUpdateStatus = (id, status) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
  };

  const filtered = (status) => {
    if (status === "all") return bookings;
    return bookings.filter((b) => b.status === status);
  };

  const statusColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-200 text-yellow-800";
      case "accepted":
        return "bg-blue-200 text-blue-800";
      case "completed":
        return "bg-green-200 text-green-800";
      case "cancelled":
        return "bg-red-200 text-red-800";
      default:
        return "bg-gray-200 text-gray-800";
    }
  };

  const stats = ["pending", "accepted", "completed", "cancelled"].map((status) => ({
    status,
    count: bookings.filter((b) => b.status === status).length,
  }));

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold">Bookings</h1>
        <p className="text-gray-500">Manage your service bookings</p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {stats.map((s) => (
          <div key={s.status} className="border p-4 rounded shadow text-center">
            <div className="text-2xl font-bold">{s.count}</div>
            <p className="text-sm capitalize">{s.status}</p>
          </div>
        ))}
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 border-b mb-4">
        {["all", "pending", "accepted", "completed", "cancelled"].map((tab) => (
          <button
            key={tab}
            className={`px-4 py-2 capitalize ${
              activeTab === tab ? "border-b-2 border-black font-semibold" : "text-gray-500"
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab} ({filtered(tab).length})
          </button>
        ))}
      </div>

      {/* Bookings List */}
      <div className="space-y-4">
        {filtered(activeTab).length === 0 && (
          <div className="border p-6 text-center text-gray-500 rounded">No bookings in this category</div>
        )}
        {filtered(activeTab).map((b) => (
          <motion.div
            key={b.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="border rounded p-4 shadow flex justify-between items-start gap-4"
          >
            <div className="flex items-start gap-4">
              <img src={b.customerAvatar} className="w-12 h-12 rounded-full" alt={b.customerName} />
              <div>
                <h3 className="font-semibold">{b.customerName}</h3>
                <p className="text-gray-500 text-sm">{b.serviceName}</p>
                <div className="flex gap-2 text-gray-500 text-sm mt-1">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{b.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{b.time}</span>
                  </div>
                </div>
                {b.notes && (
                  <div className="flex items-start gap-1 mt-1 text-gray-500 text-sm">
                    <MessageSquare className="w-4 h-4 mt-0.5" />
                    <span>{b.notes}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col items-end gap-2">
              <span className={`px-2 py-1 rounded text-xs ${statusColor(b.status)}`}>{b.status}</span>
              <span className="font-bold">${b.amount}</span>
              <div className="flex gap-1">
                {b.status === "pending" && (
                  <>
                    <button
                      onClick={() => handleUpdateStatus(b.id, "accepted")}
                      className="px-2 py-1 text-green-700 border rounded text-xs flex items-center gap-1"
                    >
                      <CheckCircle size={14} /> Accept
                    </button>
                    <button
                      onClick={() => handleUpdateStatus(b.id, "cancelled")}
                      className="px-2 py-1 text-red-700 border rounded text-xs flex items-center gap-1"
                    >
                      <XCircle size={14} /> Decline
                    </button>
                  </>
                )}
                {b.status === "accepted" && (
                  <button
                    onClick={() => handleUpdateStatus(b.id, "completed")}
                    className="px-2 py-1 text-green-700 border rounded text-xs flex items-center gap-1"
                  >
                    <CheckCircle size={14} /> Complete
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
