import React from "react";
import Sidebar from "../components/Sidebar";
import Dashboard from "../page/Dashboard";
import ErrorBoundary from "../components/ErrorBoundary";
import { Outlet } from "react-router-dom";
import { useState } from "react"
import { MobileSidebarOverlay } from "../components/MobileSidebarOverlay";
import { MobileTopBar } from "../components/MobileTopBar";

export default function RootLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-white">
      {/* Desktop Sidebar */}
      <Sidebar appCount={12} projectCount={8} />
      {/* Mobile Sidebar Overlay */}
      <MobileSidebarOverlay
        isOpen={isSidebarOpen}
        appCount={12}
        projectCount={8}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Top Bar */}
        <MobileTopBar onMenuClick={() => setIsSidebarOpen(true)} />
        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
