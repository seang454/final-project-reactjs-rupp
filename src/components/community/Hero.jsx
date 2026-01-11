import { ArrowRight } from "lucide-react"

export default function Hero() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 text-center">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl sm:text-6xl font-bold mb-6">
          Discover &amp; Share{" "}
          <span className="bg-gradient-to-r from-violet-500 to-violet-600 bg-clip-text text-transparent">
            Amazing Projects
          </span>
        </h2>
        <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
          Join thousands of creators building incredible web and app projects. Share your work, get feedback, and
          collaborate with the community.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <button className="px-8 py-3 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition font-medium flex items-center gap-2">
            Submit Project <ArrowRight className="w-4 h-4" />
          </button>
          <button className="px-8 py-3 border border-border hover:bg-muted rounded-lg transition font-medium">
            Browse Projects
          </button>
        </div>
      </div>
    </section>
  )
}
