import { Button } from "@/components/ui/button";
import { Sparkles, Zap } from "lucide-react";

export const HeroBanner = () => {
  return (
    <div className="relative rounded-3xl p-10 md:p-16 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white shadow-2xl overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full -ml-40 -mb-40 blur-3xl" />

      <div className="relative flex items-start justify-between gap-8">
        <div className="flex-1">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-4 py-2 rounded-full text-xs font-semibold mb-6 border border-white/20 hover:bg-white/20 transition-colors">
            <Sparkles className="w-3 h-3" />
            Premium Design Suite
          </div>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            Welcome to DesignAli Creative Suite
          </h1>
          <p className="text-lg text-white/85 max-w-2xl mb-8 leading-relaxed">
            Unleash your creativity with our comprehensive suite of professional
            design tools and resources. Transform your ideas into stunning
            visuals.
          </p>
          <div className="flex items-center gap-4">
            <Button className="bg-white text-indigo-600 hover:bg-gray-100 font-semibold px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Explore Plans
            </Button>
            <Button
              variant="outline"
              className="border-2 border-white text-white hover:bg-white/10 font-semibold px-8 py-3 rounded-full backdrop-blur-sm transition-all duration-300"
            >
              Take a Tour
            </Button>
          </div>
        </div>

        {/* Enhanced decorative circle with gradient */}
        <div className="hidden lg:flex items-center justify-center">
          <div className="relative w-64 h-64">
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-white/5 rounded-full blur-2xl" />
            <div className="absolute inset-8 border-2 border-white/30 rounded-full" />
            <div className="absolute inset-16 border border-white/20 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
};
