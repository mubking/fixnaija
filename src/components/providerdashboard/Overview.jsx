"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Briefcase,
  CalendarCheck,
  DollarSign,
  Star,
  TrendingUp,
  Clock,
} from "lucide-react";

// Dummy components for example (replace with your actual components)
const StatsCard = ({ title, value, change, icon: Icon }) => (
  <div className="p-4 bg-white rounded-lg shadow flex flex-col items-start">
    <div className="flex items-center gap-2">
      <Icon className="h-5 w-5 text-blue-500" />
      <span className="font-semibold">{title}</span>
    </div>
    <p className="text-2xl font-bold mt-2">{value}</p>
    {change && <p className="text-sm text-gray-500">{change}</p>}
  </div>
);

const StatusBadge = ({ status }) => (
  <span
    className={`px-2 py-1 rounded text-xs font-semibold ${
      status === "pending"
        ? "bg-yellow-200 text-yellow-800"
        : status === "completed"
        ? "bg-green-200 text-green-800"
        : "bg-gray-200 text-gray-800"
    }`}
  >
    {status}
  </span>
);

export default function Overview() {
  // --- Dummy Data ---
  const provider = { name: "John Doe", email: "john@example.com" };
  const services = [
    { id: 1, name: "Haircut", rating: 4.5, status: "active" },
    { id: 2, name: "Massage", rating: 4.8, status: "active" },
  ];
  const bookings = [
    {
      id: 1,
      customerName: "Alice",
      customerAvatar: "/avatar-placeholder.png",
      serviceName: "Haircut",
      amount: 50,
      date: "2026-01-11",
      status: "pending",
    },
    {
      id: 2,
      customerName: "Bob",
      customerAvatar: "/avatar-placeholder.png",
      serviceName: "Massage",
      amount: 80,
      date: "2026-01-10",
      status: "completed",
    },
  ];
  const reviews = [
    {
      id: 1,
      customerName: "Charlie",
      customerAvatar: "/avatar-placeholder.png",
      serviceName: "Haircut",
      comment: "Great service!",
      rating: 5,
      date: "2026-01-09",
    },
  ];

  // --- Computed values ---
  const totalBookings = bookings.length;
  const pendingBookings = bookings.filter((b) => b.status === "pending").length;
  const totalRevenue = bookings
    .filter((b) => b.status === "completed")
    .reduce((sum, b) => sum + b.amount, 0);
  const avgRating =
    services.length > 0
      ? services.reduce((sum, s) => sum + s.rating, 0) / services.length
      : 0;
  const recentBookings = bookings.slice(0, 4);
  const recentReviews = reviews.slice(0, 3);

  return (
    <div className="space-y-8 p-6 bg-[#F9FAFB]">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-3xl font-bold text-foreground">
          Welcome back, {provider.name.split(" ")[0]}! 👋
        </h1>
        <p className="mt-1 text-muted-foreground">
          Here's what's happening with your business today.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Services"
          value={services.length}
          change={`${services.filter((s) => s.status === "active").length} active`}
          icon={Briefcase}
        />
        <StatsCard
          title="Total Bookings"
          value={totalBookings}
          change={`${pendingBookings} pending`}
          icon={CalendarCheck}
        />
        <StatsCard
          title="Revenue"
          value={`$${totalRevenue.toLocaleString()}`}
          change="+12% from last month"
          icon={DollarSign}
        />
        <StatsCard
          title="Average Rating"
          value={avgRating.toFixed(1)}
          change={`${reviews.length} reviews`}
          icon={Star}
        />
      </div>

      {/* Recent Bookings */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Recent Bookings</h2>
        {recentBookings.map((b) => (
          <div
            key={b.id}
            className="flex items-center justify-between rounded-lg border p-3"
          >
            <div className="flex items-center gap-3">
              <img
                src={b.customerAvatar}
                alt={b.customerName}
                className="h-10 w-10 rounded-full object-cover"
              />
              <div>
                <p className="font-medium">{b.customerName}</p>
                <p className="text-sm text-gray-500">{b.serviceName}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-medium">${b.amount}</p>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Clock className="h-3 w-3" />
                  {b.date}
                </div>
              </div>
              <StatusBadge status={b.status} />
            </div>
          </div>
        ))}
      </div>

      {/* Recent Reviews */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Recent Reviews</h2>
        {recentReviews.map((r) => (
          <div key={r.id} className="flex items-start gap-3 rounded-lg border p-3">
            <img
              src={r.customerAvatar}
              alt={r.customerName}
              className="h-10 w-10 rounded-full object-cover"
            />
            <div className="flex-1">
              <p className="font-medium">{r.customerName}</p>
              <p className="text-sm text-gray-500">{r.comment}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
