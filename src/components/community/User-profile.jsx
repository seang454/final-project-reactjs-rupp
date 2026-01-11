import { UserPlus, Star } from "lucide-react"
import { generateCreators } from "../../libs/gernerate-data"

const creators = generateCreators(8)

export default function UserProfiles() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-indigo-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold mb-3 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Featured Creators
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Connect with talented creators and discover amazing work from around the world
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {creators.map((creator, idx) => (
            <div
              key={creator.id}
              className="bg-white rounded-2xl border-2 border-gray-200 p-6 hover:border-indigo-400 hover:shadow-2xl transition-all duration-200 group text-center relative overflow-hidden"
            >
              {/* Top badge for featured creators */}
              {idx < 2 && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-amber-400 to-orange-500 text-white p-1.5 rounded-lg shadow-lg">
                  <Star className="w-3.5 h-3.5 fill-white" />
                </div>
              )}
              
              <div className="relative inline-block mb-4">
                <img
                  src={creator.avatar || "/placeholder.svg"}
                  alt={creator.name}
                  className="w-24 h-24 rounded-2xl mx-auto group-hover:scale-110 transition-transform duration-300 object-cover border-4 border-indigo-100"
                />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
              </div>
              
              <h4 className="text-lg font-bold mb-1 text-gray-900">{creator.name}</h4>
              <p className="text-sm font-semibold text-indigo-600 mb-3">{creator.title}</p>
              <p className="text-sm text-gray-600 mb-4 line-clamp-2 font-medium">{creator.bio}</p>

              <div className="flex justify-around mb-5 pb-5 border-b border-gray-200">
                <div>
                  <div className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    {creator.followers}
                  </div>
                  <div className="text-xs text-gray-500 font-semibold">Followers</div>
                </div>
                <div className="w-px bg-gray-200"></div>
                <div>
                  <div className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    {creator.projects}
                  </div>
                  <div className="text-xs text-gray-500 font-semibold">Projects</div>
                </div>
              </div>

              <button className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-200 font-semibold text-sm flex items-center justify-center gap-2 group/btn">
                <UserPlus className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                Follow
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}