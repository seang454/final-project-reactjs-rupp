"use client"

import { useState } from "react"
import { FileText, Clock, Users, Star, Trash2, Search } from "lucide-react"

const tabs = [
  { id: "all", label: "All Files", icon: <FileText className="w-4 h-4" /> },
  { id: "recent", label: "Recent", icon: <Clock className="w-4 h-4" /> },
  { id: "shared", label: "Shared", icon: <Users className="w-4 h-4" /> },
  { id: "favorites", label: "Favorites", icon: <Star className="w-4 h-4" /> },
  { id: "trash", label: "Trash", icon: <Trash2 className="w-4 h-4" /> },
]

export function NavTabs({ activeTab, setActiveTab, onSearch }) {
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearch = (e) => {
    const query = e.target.value
    setSearchQuery(query)
    onSearch(query)
  }

  return (
    <div className="flex items-center justify-between mb-8 gap-4">
      <div className="flex gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all ${
              activeTab === tab.id
                ? "border-[#4169e1] bg-[#f0f4ff] text-[#4169e1]"
                : "border-gray-200 text-gray-600 hover:border-gray-300"
            }`}
          >
            {tab.icon}
            <span className="text-sm font-medium">{tab.label}</span>
          </button>
        ))}
      </div>
      <div className="flex-1 max-w-sm">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearch}
            placeholder="Search files..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4169e1]/20 focus:border-[#4169e1]"
          />
        </div>
      </div>
    </div>
  )
}
