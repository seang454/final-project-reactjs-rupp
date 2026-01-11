import React from "react";
import Sidebar from "@/components/Sidebar";

export default function LearnPage() {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-slate-900">📚 Learn</h1>
        <p className="text-slate-600 mt-2">Explore tutorials and educational resources</p>
        {/* Add Learn Page Content */}
      </main>
    </div>
  );
}