import React from "react";
import Sidebar from "@/components/Sidebar";

export default function FilesPage() {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-slate-900">📁 Files</h1>
        <p className="text-slate-600 mt-2">Manage your project files and assets</p>
        {/* Add Files Page Content */}
      </main>
    </div>
  );
}