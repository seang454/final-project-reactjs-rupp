"use client"

import { Search, Bell, User, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

export default function Header({ onMenuClick = () => {} }) {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={onMenuClick}
              className="md:hidden rounded-lg hover:bg-indigo-100"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </Button>

            <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Community
            </h1>
            
            <nav className="hidden md:flex gap-2">
              <a 
                href="#" 
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-gray-700 hover:bg-gradient-to-r hover:from-indigo-100 hover:to-purple-100 hover:text-indigo-600 transition-all duration-200 group"
              >
                Projects
              </a>
              <a 
                href="#" 
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-gray-700 hover:bg-gradient-to-r hover:from-indigo-100 hover:to-purple-100 hover:text-indigo-600 transition-all duration-200 group"
              >
                Discussions
                <Badge className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full text-xs">
                  3
                </Badge>
              </a>
              <a 
                href="#" 
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-gray-700 hover:bg-gradient-to-r hover:from-indigo-100 hover:to-purple-100 hover:text-indigo-600 transition-all duration-200 group"
              >
                Creators
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {/* Search Bar */}
            <div className="hidden sm:flex relative">
              <Input
                type="text"
                placeholder="Search projects..."
                className="rounded-xl pl-10 pr-4 w-64 border-gray-200 bg-white hover:border-indigo-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            </div>

            {/* Notification Button */}
            <Button
              variant="ghost"
              size="icon"
              className="relative rounded-lg hover:bg-indigo-100 hover:text-indigo-600 transition-all"
              title="Notifications"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </Button>

            {/* User Profile Button */}
            <Button
              variant="ghost"
              size="icon"
              className="rounded-lg hover:bg-indigo-100 hover:text-indigo-600 transition-all"
              title="Profile"
            >
              <User className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}