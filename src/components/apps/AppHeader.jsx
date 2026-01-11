export const AppHeader = () => {
  return (
    <>
      {/* Header */}
      <header className="border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="text-2xl">📚</div>
            <h1 className="text-2xl font-bold text-slate-900">
              Designali Creative
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-slate-100 rounded-lg transition">
              🔔
            </button>
            <button className="p-2 hover:bg-slate-100 rounded-lg transition">
              💬
            </button>
            <button className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500"></button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <div className="border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <nav className="flex gap-8">
            <button className="px-4 py-2 bg-slate-100 rounded-full text-slate-900 font-medium">
              Home
            </button>
            <button className="text-slate-600 hover:text-slate-900 font-medium">
              Apps
            </button>
            <button className="text-slate-600 hover:text-slate-900 font-medium">
              Files
            </button>
            <button className="text-slate-600 hover:text-slate-900 font-medium">
              Projects
            </button>
            <button className="text-slate-600 hover:text-slate-900 font-medium">
              Learn
            </button>
          </nav>

          <div className="flex gap-3">
            <button className="px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg font-medium transition">
              📥 Install App
            </button>
            <button className="px-4 py-2 bg-slate-900 text-white rounded-full font-medium hover:bg-slate-800 transition flex items-center gap-2">
              + New Project
            </button>
          </div>
        </div>
      </div>
    </>
  );
};