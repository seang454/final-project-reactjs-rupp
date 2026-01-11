"use client"

import { Cloud, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeaderHero({ onUploadClick }) {
  return (
    <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white rounded-2xl p-8 mb-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Your Creative Files</h1>
          <p className="text-white/90 text-lg">Access, manage, and share all your design files in one place.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="bg-white/20 border-white/30 text-white hover:bg-white/30">
            <Cloud className="w-4 h-4 mr-2" />
            Cloud Storage
          </Button>
          <Button onClick={onUploadClick} className="bg-white text-[#4169e1] hover:bg-white/90">
            <Plus className="w-4 h-4 mr-2" />
            Upload Files
          </Button>
        </div>
      </div>
    </div>
  )
}
