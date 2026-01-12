"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useSession, signOut } from "next-auth/react";
import {
  LayoutDashboard,
  Briefcase,
  CalendarCheck,
  User,
  Star,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: LayoutDashboard, label: "Overview", path: "/providerdashboard" },
  { icon: Briefcase, label: "Services", path: "/providerdashboard/Services" },
  {
    icon: CalendarCheck,
    label: "Bookings",
    path: "/providerdashboard/bookings",
  },
  { icon: User, label: "Profile", path: "/providerdashboard/profile" },
  { icon: Star, label: "Reviews", path: "/providerdashboard/reviews" },
  { icon: Settings, label: "Settings", path: "/providerdashboard/settings" },
];

export function DashboardSidebar({ collapsed, onToggle }) {
  const pathname = usePathname();
  const { data: session } = useSession();

  const providerName = session?.user?.name || "Provider Name";
  const providerEmail = session?.user?.email || "provider@example.com";
  const providerAvatar = session?.user?.image || "/avatar-placeholder.png";

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 80 : 280 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
className="fixed left-0 top-0 z-40 flex h-screen min-h-dvh md:min-h-screen flex-col bg-[#181D25] text-[#D1D9E0] border-r overflow-hidden"
    >
      {/* Header */}
      <div className="flex h-16 items-center justify-between px-4 border-b">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 flex items-center justify-center rounded-lg bg-[#17CFAA]">
            <span className="text-white font-bold">P</span>
          </div>

          <motion.span
            initial={false}
            animate={{
              opacity: collapsed ? 0 : 1,
              width: collapsed ? 0 : "auto",
            }}
            transition={{ duration: 0.2 }}
            className="text-lg font-semibold whitespace-nowrap overflow-hidden"
          >
            Provider Hub
          </motion.span>
        </div>

        <button onClick={onToggle}>
          {collapsed ? <ChevronRight /> : <ChevronLeft />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  href={item.path}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 transition",
                    isActive ? "bg-[#17CFAA] text-white" : "hover:bg-white/10"
                  )}
                >
                  <item.icon className="h-5 w-5 shrink-0" />

                  <motion.span
                    initial={false}
                    animate={{
                      opacity: collapsed ? 0 : 1,
                      width: collapsed ? 0 : "auto",
                    }}
                    transition={{ duration: 0.2 }}
                    className="whitespace-nowrap overflow-hidden"
                  >
                    {item.label}
                  </motion.span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User */}
      <div className="border-t p-3">
        <div className="flex items-center gap-3">
          <img
            src={providerAvatar}
            className="h-9 w-9 rounded-full object-cover"
          />

          <motion.div
            initial={false}
            animate={{
              opacity: collapsed ? 0 : 1,
              width: collapsed ? 0 : "auto",
            }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="text-sm font-medium truncate">{providerName}</p>
            <p className="text-xs truncate">{providerEmail}</p>
          </motion.div>
        </div>

        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="mt-2 flex items-center gap-2 p-2 rounded-lg hover:bg-white/10"
        >
          <LogOut className="h-4 w-4" />
          <motion.span
            initial={false}
            animate={{
              opacity: collapsed ? 0 : 1,
              width: collapsed ? 0 : "auto",
            }}
            className="overflow-hidden whitespace-nowrap"
          >
            Log out
          </motion.span>
        </button>
      </div>
    </motion.aside>
  );
}
