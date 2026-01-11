import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";

export const RecentAppsSection = ({ apps, onEdit, getEmojiForCategory }) => {
  return (
    <>
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Recent Apps
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Discover your latest creations
          </p>
        </div>
        <a className="text-sm font-semibold text-indigo-600 hover:text-purple-600 cursor-pointer hover:underline transition-colors">
          View All →
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
        {apps.slice(0, 3).map((app) => (
          <Card
            key={app.id}
            className="group bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-indigo-200 cursor-pointer transform hover:scale-105"
            onClick={() => onEdit(app)}
          >
            <div className="relative h-64 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
              {app.image ? (
                <>
                  <img
                    src={app.image}
                    alt={app.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-8xl bg-gradient-to-br from-indigo-50 to-purple-50 group-hover:from-indigo-100 group-hover:to-purple-100 transition-colors duration-300">
                  {app.logo || getEmojiForCategory(app.category)}
                </div>
              )}

              {app.bestSeller && (
                <div className="absolute top-4 left-4 px-4 py-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold flex items-center gap-1 shadow-lg">
                  <Star className="w-3 h-3 fill-current" />
                  Best Seller
                </div>
              )}

              <div className="absolute top-4 right-4 w-14 h-14 rounded-2xl bg-white/95 backdrop-blur-md flex items-center justify-center text-2xl shadow-lg border border-white/50 group-hover:scale-110 transition-transform duration-300">
                {app.logo || getEmojiForCategory(app.category)}
              </div>

              {/* Progress indicator dots */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                <span className="w-3 h-3 rounded-full bg-white/90 shadow-md" />
                <span className="w-3 h-3 rounded-full bg-white/60" />
                <span className="w-3 h-3 rounded-full bg-white/60" />
              </div>
            </div>

            <CardContent className="p-6 space-y-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                  {app.name}
                </h3>
                <p className="text-sm text-gray-500 mt-1">{app.subtitle}</p>
              </div>

              <p className="text-sm text-gray-600 line-clamp-2">
                {app.description}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-50 to-purple-50 px-4 py-2 rounded-full border border-indigo-200">
                  <span className="text-lg font-bold text-indigo-600">
                    ${app.price}
                  </span>
                </div>

                <Button
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 rounded-full px-6 py-2 flex items-center gap-2 shadow-lg hover:shadow-xl transition-all duration-300 font-semibold"
                  onClick={(e) => {
                    e.stopPropagation();
                    alert("Buy " + app.name);
                  }}
                >
                  <span>Buy Now</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
};
