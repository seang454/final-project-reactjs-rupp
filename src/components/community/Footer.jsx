import { Github, Twitter, Linkedin, Globe, Sparkles } from "lucide-react"

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 mt-20 bg-gradient-to-b from-white to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h5 className="font-bold text-gray-900 mb-4">Community</h5>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">
                  Explore Projects
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">
                  Discussions
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">
                  Creators
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-gray-900 mb-4">Resources</h5>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">
                  Guidelines
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">
                  Templates
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-gray-900 mb-4">Company</h5>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-gray-900 mb-4">Legal</h5>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">
                  Terms
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">
                  License
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <div className="flex items-center gap-3 justify-center md:justify-start mb-3">
                <div className="rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 w-10 h-10 flex items-center justify-center text-white shadow-lg">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Designali
                </h1>
              </div>
              <p className="text-sm text-gray-600 font-medium">© 2025 Designali. All rights reserved.</p>
            </div>
            <div className="flex items-center gap-2">
              <a 
                href="#" 
                className="p-3 rounded-xl hover:bg-gradient-to-r hover:from-indigo-100 hover:to-purple-100 transition-all group"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5 text-gray-600 group-hover:text-indigo-600 transition-colors" />
              </a>
              <a 
                href="#" 
                className="p-3 rounded-xl hover:bg-gradient-to-r hover:from-indigo-100 hover:to-purple-100 transition-all group"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5 text-gray-600 group-hover:text-indigo-600 transition-colors" />
              </a>
              <a 
                href="#" 
                className="p-3 rounded-xl hover:bg-gradient-to-r hover:from-indigo-100 hover:to-purple-100 transition-all group"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-gray-600 group-hover:text-indigo-600 transition-colors" />
              </a>
              <a 
                href="#" 
                className="p-3 rounded-xl hover:bg-gradient-to-r hover:from-indigo-100 hover:to-purple-100 transition-all group"
                aria-label="Website"
              >
                <Globe className="w-5 h-5 text-gray-600 group-hover:text-indigo-600 transition-colors" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}