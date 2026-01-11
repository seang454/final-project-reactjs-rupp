import { Button } from "@/components/ui/button";
import { Menu, Bell, Sparkles } from "lucide-react";

export const MobileTopBar = ({ onMenuClick }) => {
  return (
    <div className="md:hidden flex items-center justify-between mb-6 p-4 bg-white/80 backdrop-blur-lg rounded-2xl border border-gray-100 shadow-lg">
      <Button
        variant="ghost"
        size="icon"
        onClick={onMenuClick}
        aria-label="Open menu"
        className="hover:bg-indigo-100 hover:text-indigo-600 rounded-lg"
      >
        <Menu className="w-6 h-6" />
      </Button>

      <div className="flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-indigo-600" />
        <span className="text-lg font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          DesignAli
        </span>
      </div>

      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Notifications"
          className="hover:bg-indigo-100 hover:text-indigo-600 rounded-lg relative"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
        </Button>
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 shadow-lg" />
      </div>
    </div>
  );
};
