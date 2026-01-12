"use client";

import { useState } from "react";
import { DashboardSidebar } from "@/components/providerdashboard/DashboardSidebar";

export default function ProviderDashboardLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex">
      <DashboardSidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((prev) => !prev)}
      />

      <main
        className="flex-1 min-h-screen transition-all duration-300"
        style={{ marginLeft: collapsed ? 80 : 280 }}
      >
        {children}
      </main>
    </div>
  );
}
