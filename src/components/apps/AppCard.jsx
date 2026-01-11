export const AppCard = ({ app, onFavorite, isFavorite }) => {
  return (
    <div className="border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition group">
      <div className="flex items-start justify-between mb-4">
        <div className="text-4xl">{app.icon}</div>
        <span className="text-sm text-slate-500">{app.category}</span>
      </div>

      <h3 className="text-lg font-bold text-slate-900 mb-1">{app.name}</h3>
      <p className="text-slate-600 text-sm mb-4 line-clamp-2">
        {app.description}
      </p>

      <div className="flex gap-2">
        <button className="flex-1 px-4 py-2 bg-slate-100 text-slate-900 rounded-lg font-medium hover:bg-slate-200 transition">
          {app.status}
        </button>
        <button
          onClick={() => onFavorite(app.id)}
          className={`px-4 py-2 rounded-lg border transition ${
            isFavorite
              ? "bg-yellow-100 border-yellow-300 text-yellow-600"
              : "border-slate-200 text-slate-400 hover:text-slate-600"
          }`}
        >
          {isFavorite ? "⭐" : "☆"}
        </button>
      </div>
    </div>
  );
};