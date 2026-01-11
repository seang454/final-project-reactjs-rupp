// components/Sidebar.jsx
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Grid,
  FileText,
  Layers,
  BookOpen,
  Users,
  Bookmark,
  Settings,
  X,
  LogOut,
  ChevronRight,
} from "lucide-react";

const Sidebar = ({
  appCount = 0,
  projectCount = 0,
  mobile = false,
  onClose = () => {},
}) => {
  const location = useLocation();
  const [expandSettings, setExpandSettings] = useState(false);

  const isActive = (path) => location.pathname === path;

  const asideClass = mobile
    ? "h-full w-full p-4 overflow-auto bg-white"
    : "hidden md:flex md:w-72 flex-col border-r border-slate-200 bg-white min-h-screen";

  const navItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Grid, label: "Apps", path: "/apps", badge: appCount },
    { icon: FileText, label: "Files", path: "/files" },
    { icon: Layers, label: "Projects", path: "/projects", badge: projectCount },
    { icon: BookOpen, label: "Learn", path: "/learn" },
    { icon: Users, label: "Community", path: "/community" },
    { icon: Bookmark, label: "Resources", path: "/resources" },
  ];

  return (
    <aside className={`${asideClass} relative transition-all duration-300`}>
      {/* Mobile Close Button */}
      {mobile && (
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-lg transition"
          aria-label="Close menu"
        >
          <X className="h-5 w-5 text-slate-600" />
        </button>
      )}

      {/* Logo Section */}
      <div className="p-6 flex items-center gap-3 mb-2">
        <div className="rounded-full bg-gradient-to-br from-blue-600 to-purple-600 w-10 h-10 flex items-center justify-center text-white font-bold text-sm">
          DA
        </div>
        <div>
          <div className="font-bold text-slate-900">Designali</div>
          <div className="text-xs text-slate-500">Creative Suite</div>
        </div>
      </div>

      {/* Search Box */}
      <div className="px-4 pb-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search..."
            className="w-full px-4 py-2.5 bg-slate-100 rounded-full text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
          <span className="absolute right-3 top-2.5 text-slate-400">🔍</span>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 overflow-auto px-2 py-2">
        <div className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center justify-between gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                  active
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`h-5 w-5 transition-all ${
                      active
                        ? "text-white"
                        : "text-slate-600 group-hover:text-blue-600"
                    }`}
                  />
                  <span className="text-sm font-medium">{item.label}</span>
                </div>

                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold transition-all ${
                      active
                        ? "bg-white/30 text-white"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Divider */}
      <div className="border-t border-slate-200" />

      {/* Settings Section */}
      <div className="px-2 py-3">
        <button
          onClick={() => setExpandSettings(!expandSettings)}
          className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg text-slate-700 hover:bg-slate-100 transition-all duration-200 group"
        >
          <div className="flex items-center gap-3">
            <Settings className="h-5 w-5 text-slate-600 group-hover:text-blue-600" />
            <span className="text-sm font-medium">Settings</span>
          </div>
          <ChevronRight
            className={`h-4 w-4 transition-transform ${
              expandSettings ? "rotate-90" : ""
            }`}
          />
        </button>

        {/* Settings Submenu */}
        {expandSettings && (
          <div className="ml-4 mt-1 space-y-1 pl-2 border-l-2 border-slate-200">
            <a
              href="#"
              className="block px-4 py-2 text-sm text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition"
            >
              Account
            </a>
            <a
              href="#"
              className="block px-4 py-2 text-sm text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition"
            >
              Preferences
            </a>
            <a
              href="#"
              className="block px-4 py-2 text-sm text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition"
            >
              Notifications
            </a>
            <a
              href="#"
              className="block px-4 py-2 text-sm text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition"
            >
              Privacy
            </a>
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="border-t border-slate-200" />

      {/* User Profile Section */}
      <div className="px-4 py-4">
        <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition cursor-pointer group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
            JD
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold text-slate-900">John Doe</div>
            <div className="text-xs text-slate-500">Pro Account</div>
          </div>
        </div>
      </div>

      {/* Logout Button */}
      <div className="px-2 pb-4">
        <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-700 hover:bg-red-50 hover:text-red-600 rounded-lg transition-all duration-200 font-medium border border-slate-200 hover:border-red-200">
          <LogOut className="h-5 w-5" />
          <span className="text-sm">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;