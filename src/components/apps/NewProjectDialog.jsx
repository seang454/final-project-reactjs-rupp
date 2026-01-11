// components/NewProjectDialog.jsx
import { useState } from "react";

export const NewProjectDialog = ({ isOpen, onOpenChange, onCreateProject }) => {
  const [formData, setFormData] = useState({
    projectName: "",
    description: "",
    category: "Creative",
    team: "",
    deadline: "",
    budget: "",
    visibility: "Private",
    collaborators: [],
    newCollaborator: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddCollaborator = () => {
    if (
      formData.newCollaborator.trim() &&
      !formData.collaborators.includes(formData.newCollaborator)
    ) {
      setFormData((prev) => ({
        ...prev,
        collaborators: [...prev.collaborators, prev.newCollaborator],
        newCollaborator: "",
      }));
    }
  };

  const handleRemoveCollaborator = (index) => {
    setFormData((prev) => ({
      ...prev,
      collaborators: prev.collaborators.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.projectName.trim()) {
      alert("Project name is required");
      return;
    }

    onCreateProject({
      id: Date.now(),
      ...formData,
      createdAt: new Date().toLocaleDateString(),
    });

    setFormData({
      projectName: "",
      description: "",
      category: "Creative",
      team: "",
      deadline: "",
      budget: "",
      visibility: "Private",
      collaborators: [],
      newCollaborator: "",
    });

    onOpenChange(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">Create New Project</h2>
            <p className="text-blue-100 text-sm mt-1">
              Start a new creative project
            </p>
          </div>
          <button
            onClick={() => onOpenChange(false)}
            className="text-white text-2xl hover:opacity-80 transition"
          >
            ✕
          </button>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {/* Project Name */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Project Name *
            </label>
            <input
              type="text"
              name="projectName"
              value={formData.projectName}
              onChange={handleInputChange}
              placeholder="e.g., Website Redesign 2024"
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Describe your project..."
              rows="4"
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
            />
          </div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Category */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              >
                <option>Creative</option>
                <option>Web Development</option>
                <option>Video Production</option>
                <option>3D Design</option>
                <option>Photography</option>
                <option>Animation</option>
                <option>Branding</option>
              </select>
            </div>

            {/* Team */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Team
              </label>
              <input
                type="text"
                name="team"
                value={formData.team}
                onChange={handleInputChange}
                placeholder="Team name"
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            {/* Deadline */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Deadline
              </label>
              <input
                type="date"
                name="deadline"
                value={formData.deadline}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            {/* Budget */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Budget
              </label>
              <div className="relative">
                <span className="absolute left-4 top-3 text-slate-500">$</span>
                <input
                  type="number"
                  name="budget"
                  value={formData.budget}
                  onChange={handleInputChange}
                  placeholder="0.00"
                  className="w-full px-4 py-3 pl-8 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>
            </div>
          </div>

          {/* Visibility */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              Visibility
            </label>
            <div className="flex gap-4">
              {["Private", "Team", "Public"].map((option) => (
                <label key={option} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="visibility"
                    value={option}
                    checked={formData.visibility === option}
                    onChange={handleInputChange}
                    className="w-4 h-4"
                  />
                  <span className="text-slate-700">{option}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Collaborators */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Add Collaborators
            </label>
            <div className="flex gap-2 mb-3">
              <input
                type="email"
                value={formData.newCollaborator}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    newCollaborator: e.target.value,
                  }))
                }
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddCollaborator();
                  }
                }}
                placeholder="Enter email address"
                className="flex-1 px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
              <button
                type="button"
                onClick={handleAddCollaborator}
                className="px-4 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition"
              >
                Add
              </button>
            </div>

            {/* Collaborators List */}
            {formData.collaborators.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.collaborators.map((collaborator, index) => (
                  <div
                    key={index}
                    className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-medium flex items-center gap-2"
                  >
                    <span>{collaborator}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveCollaborator(index)}
                      className="text-blue-700 hover:text-blue-900"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Buttons */}
          <div className="flex gap-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="flex-1 px-4 py-3 border border-slate-200 text-slate-700 rounded-xl font-medium hover:bg-slate-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-medium hover:shadow-lg transition"
            >
              Create Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};