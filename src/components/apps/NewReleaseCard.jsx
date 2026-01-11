export const NewReleaseCard = ({ app }) => {
  return (
    <div className="border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition">
      <div className="flex items-start justify-between mb-4">
        <div className="text-4xl">{app.icon}</div>
        <span className="px-3 py-1 bg-orange-400 text-white text-xs font-bold rounded-full">
          {app.badge}
        </span>
      </div>

      <h3 className="text-xl font-bold text-slate-900 mb-1">{app.name}</h3>
      <p className="text-slate-600 text-sm mb-4">{app.description}</p>

      <div className="mb-4">
        <div className="flex justify-between text-sm text-slate-600 mb-2">
          <span>Installation</span>
          <span>{app.installation}%</span>
        </div>
        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-slate-900 transition"
            style={{ width: `${app.installation}%` }}
          />
        </div>
      </div>

      <button className="w-full px-4 py-2 bg-slate-100 text-slate-900 rounded-lg font-medium hover:bg-slate-200 transition">
        Continue Install
      </button>
    </div>
  );
};
