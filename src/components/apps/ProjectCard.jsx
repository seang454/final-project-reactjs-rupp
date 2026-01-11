export const ProjectCard = ({ project, onDelete }) => {
  return (
    <div className="border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-lg font-bold text-slate-900">{project.projectName}</h3>
          <p className="text-sm text-slate-500">Created {project.createdAt}</p>
        </div>
        <button
          onClick={() => onDelete(project.id)}
          className="text-red-600 hover:bg-red-50 p-2 rounded-lg transition"
        >
          🗑️
        </button>
      </div>

      {project.description && (
        <p className="text-slate-600 text-sm mb-4 line-clamp-2">
          {project.description}
        </p>
      )}

      <div className="flex flex-wrap gap-2 mb-4">
        <span className="px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded-full font-medium">
          {project.category}
        </span>
        <span
          className={`px-2 py-1 text-xs rounded-full font-medium ${
            project.visibility === "Private"
              ? "bg-red-100 text-red-700"
              : project.visibility === "Team"
              ? "bg-blue-100 text-blue-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          {project.visibility}
        </span>
        {project.team && (
          <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full font-medium">
            👥 {project.team}
          </span>
        )}
      </div>

      {project.collaborators.length > 0 && (
        <div className="mb-4">
          <p className="text-xs text-slate-600 mb-2">
            👥 {project.collaborators.length} collaborator(s)
          </p>
          <div className="flex gap-1 flex-wrap">
            {project.collaborators.slice(0, 3).map((collab, i) => (
              <span
                key={i}
                className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-white text-xs flex items-center justify-center font-bold"
                title={collab}
              >
                {collab.charAt(0).toUpperCase()}
              </span>
            ))}
            {project.collaborators.length > 3 && (
              <span className="w-8 h-8 rounded-full bg-slate-300 text-slate-700 text-xs flex items-center justify-center font-bold">
                +{project.collaborators.length - 3}
              </span>
            )}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between text-sm">
        {project.deadline && (
          <span className="text-slate-600">📅 {project.deadline}</span>
        )}
        {project.budget && (
          <span className="text-slate-600 font-medium">${project.budget}</span>
        )}
      </div>

      <button className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition">
        View Project
      </button>
    </div>
  );
};