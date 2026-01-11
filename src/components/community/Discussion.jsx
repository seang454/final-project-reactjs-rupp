import { MessageCircle, ThumbsUp, Clock } from "lucide-react"
import { generateDiscussions } from "../../libs/gernerate-data"
const discussions = generateDiscussions(4)

export default function Discussions() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <h3 className="text-3xl font-bold">Community Discussions</h3>
          <a href="#" className="text-violet-600 hover:text-violet-700 font-medium text-sm">
            View all →
          </a>
        </div>

        <div className="space-y-4">
          {discussions.map((discussion) => (
            <div
              key={discussion.id}
              className="bg-card rounded-xl border border-border p-6 hover:border-violet-500/50 hover:shadow-lg transition cursor-pointer group"
            >
              <div className="flex gap-4">
                <img
                  src={discussion.avatar || "/placeholder.svg"}
                  alt={discussion.author}
                  className="w-12 h-12 rounded-lg flex-shrink-0 object-cover"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <h4 className="text-lg font-semibold group-hover:text-violet-600 transition mb-1">
                        {discussion.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        by <span className="font-medium">{discussion.author}</span>
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground flex items-center gap-1 flex-shrink-0">
                      <Clock className="w-3 h-3" />
                      {discussion.timeAgo}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {discussion.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-block px-3 py-1 bg-violet-500/10 text-violet-600 rounded-full text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <button className="flex items-center gap-2 hover:text-violet-600 transition">
                      <MessageCircle className="w-4 h-4" />
                      {discussion.replies} replies
                    </button>
                    <button className="flex items-center gap-2 hover:text-violet-600 transition">
                      <ThumbsUp className="w-4 h-4" />
                      {discussion.likes} likes
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
