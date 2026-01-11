

// pages/Apps.jsx (Updated with Project Management)
import { useState, useMemo } from "react";
import { AppHeader } from "@/components/apps/AppHeader";
import { HeroBanner } from "@/components/HeroBanner";
import { CategoryFilter } from "@/components/apps/CategoryFilter";
import { SearchBar } from "@/components/apps/SearchBar";
import { AppCard } from "@/components/apps/AppCard";
import { NewReleaseCard } from "@/components/apps/NewReleaseCard";
import { NewProjectDialog } from "@/components/apps/NewProjectDialog";
import { ProjectCard } from "@/components/apps/ProjectCard";
import { generateApps, generateNewReleases } from "@/utils/generateApps";

export default function AppsPage() {
  const [apps, setApps] = useState(() => generateApps(12));
  const [newReleases] = useState(() => generateNewReleases(3));
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [searchQuery, setSearchQuery] = useState("");
  const [isProjectDialogOpen, setIsProjectDialogOpen] = useState(false);
  const [projects, setProjects] = useState([]);

  const categories = useMemo(() => {
    const unique = [...new Set(apps.map((app) => app.category))];
    return ["All Categories", ...unique];
  }, [apps]);

  const filteredApps = useMemo(() => {
    return apps.filter((app) => {
      const categoryMatch =
        selectedCategory === "All Categories" ||
        app.category === selectedCategory;
      const searchMatch =
        searchQuery === "" ||
        app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.description.toLowerCase().includes(searchQuery.toLowerCase());
      return categoryMatch && searchMatch;
    });
  }, [apps, selectedCategory, searchQuery]);

  const handleFavorite = (id) => {
    setApps(
      apps.map((app) =>
        app.id === id ? { ...app, isFavorite: !app.isFavorite } : app
      )
    );
  };

  const handleCreateProject = (projectData) => {
    setProjects((prev) => [projectData, ...prev]);
  };

  const handleDeleteProject = (projectId) => {
    setProjects((prev) => prev.filter((p) => p.id !== projectId));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* <AppHeader /> */}

      {/* Updated HeroBanner with New Project Button */}
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white mx-6 mt-6 rounded-2xl p-8 text-white flex justify-between items-center">
        <div>
          <h2 className="text-4xl font-bold mb-2">Creative Apps Collection</h2>
          <p className="text-lg opacity-90">
            Discover our full suite of professional design and creative
            applications.
          </p>
        </div>
        <button
          onClick={() => setIsProjectDialogOpen(true)}
          className="px-6 py-3 bg-white text-red-600 rounded-full font-semibold hover:shadow-lg transition"
        >
          ➕ New Project
        </button>
      </div>

      {/* Projects Section */}
      {projects.length > 0 && (
        <div className="max-w-7xl mx-auto px-6 py-8 border-b border-slate-200">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            📁 My Projects ({projects.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onDelete={handleDeleteProject}
              />
            ))}
          </div>
        </div>
      )}

      {/* Category Filter & Search */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center gap-4 mb-8 flex-wrap">
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>

        {/* New Releases Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            New Releases
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {newReleases.map((app) => (
              <NewReleaseCard key={app.id} app={app} />
            ))}
          </div>
        </div>

        {/* All Apps Section */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">All Apps</h2>
          {filteredApps.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredApps.map((app) => (
                <AppCard
                  key={app.id}
                  app={app}
                  onFavorite={handleFavorite}
                  isFavorite={app.isFavorite}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-slate-600 text-lg">No apps found</p>
              <p className="text-slate-500">
                Try adjusting your search or filters
              </p>
            </div>
          )}
        </div>
      </div>

      {/* New Project Dialog */}
      <NewProjectDialog
        isOpen={isProjectDialogOpen}
        onOpenChange={setIsProjectDialogOpen}
        onCreateProject={handleCreateProject}
      />
    </div>
  );
}