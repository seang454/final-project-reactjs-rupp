import { Globe, Smartphone, Zap, Palette, Code2, Package, Sparkles } from "lucide-react"

const categories = [
  { icon: Globe, label: "Web Apps", count: 1240, gradient: "from-blue-500 to-cyan-500", bg: "from-blue-50 to-cyan-50" },
  { icon: Smartphone, label: "Mobile Apps", count: 856, gradient: "from-purple-500 to-pink-500", bg: "from-purple-50 to-pink-50" },
  { icon: Zap, label: "SaaS", count: 432, gradient: "from-yellow-500 to-orange-500", bg: "from-yellow-50 to-orange-50" },
  { icon: Palette, label: "Design Systems", count: 298, gradient: "from-green-500 to-emerald-500", bg: "from-green-50 to-emerald-50" },
  { icon: Code2, label: "Templates", count: 567, gradient: "from-indigo-500 to-purple-500", bg: "from-indigo-50 to-purple-50" },
  { icon: Package, label: "Tools & Libraries", count: 389, gradient: "from-red-500 to-rose-500", bg: "from-red-50 to-rose-50" },
]

export default function Categories() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-full mb-4 border border-indigo-200">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <span className="text-sm font-semibold text-indigo-600">Explore Categories</span>
          </div>
          <h3 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Browse by Category
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto font-medium">
            Discover amazing projects organized by type and purpose
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
          {categories.map((cat, idx) => {
            const Icon = cat.icon
            return (
              <button
                key={idx}
                className="group relative p-8 bg-white rounded-3xl border-2 border-gray-200 hover:border-transparent hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${cat.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                
                {/* Content */}
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center mb-5 mx-auto transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h4 className="text-sm font-bold text-gray-900 mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-indigo-600 group-hover:to-purple-600 transition-all">
                    {cat.label}
                  </h4>
                  
                  <div className="flex items-center justify-center gap-1.5">
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-br ${cat.gradient} animate-pulse`}></div>
                    <p className="text-xs text-gray-500 font-semibold">
                      {cat.count.toLocaleString()} projects
                    </p>
                  </div>
                </div>

                {/* Shine effect */}
                <div className="absolute inset-0 -left-full group-hover:left-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-all duration-700 ease-out"></div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}