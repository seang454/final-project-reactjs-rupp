import { Heart, MessageCircle, Eye, TrendingUp } from "lucide-react"
import { generateProjects } from "../../libs/gernerate-data"

const projects = generateProjects(6)

export default function TrendingProjects() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <h3 className="text-3xl font-bold">Trending Projects</h3>
          <a href="#" className="text-violet-600 hover:text-violet-700 font-medium text-sm">
            View all →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-card rounded-xl border border-border overflow-hidden hover:border-violet-500/50 hover:shadow-lg transition group cursor-pointer"
            >
              {/* Project Image */}
              <div className="relative h-40 overflow-hidden bg-muted">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition"
                />
                {project.trending && (
                  <div className="absolute top-3 right-3 bg-violet-600 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    Trending
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="mb-3">
                  <span className="inline-block px-2 py-1 bg-violet-500/10 text-violet-600 rounded-md text-xs font-semibold">
                    {project.category}
                  </span>
                </div>

                <h4 className="text-lg font-semibold mb-2 group-hover:text-violet-600 transition">{project.title}</h4>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{project.description}</p>

                {/* Creator */}
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-border">
                  <img
                    src={project.avatar || "/placeholder.svg"}
                    alt={project.creator}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="text-sm font-medium">{project.creator}</span>
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-1 hover:text-violet-600 transition">
                      <Heart className="w-4 h-4" />
                      {project.likes}
                    </button>
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      {project.views}
                    </div>
                  </div>
                  <button className="flex items-center gap-1 hover:text-violet-600 transition">
                    <MessageCircle className="w-4 h-4" />
                    {project.comments}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
