import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, RotateCw, Download, Filter } from "lucide-react";

export const TableToolbar = ({
  globalFilter,
  onGlobalFilterChange,
  onRegenerate,
  onExport,
  filterCategory,
  onCategoryChange,
  filterStatus,
  onStatusChange,
}) => {
  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Applications</h2>
          <p className="text-sm text-gray-500 mt-1">
            Manage and organize your design applications
          </p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 p-5 bg-gradient-to-r from-gray-50 to-indigo-50 rounded-2xl border border-gray-200 hover:border-indigo-200 transition-colors">
        {/* Search Section */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            placeholder="Search applications..."
            value={globalFilter}
            onChange={(e) => onGlobalFilterChange(e.target.value)}
            className="pl-12 pr-4 py-2.5 rounded-xl border-gray-200 bg-white hover:border-indigo-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all text-sm"
          />
        </div>

        {/* Filter Section */}
        <div className="flex items-center gap-3">
          <Filter className="h-5 w-5 text-gray-400" />

          <select
            value={filterCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="h-11 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:border-indigo-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all cursor-pointer"
          >
            <option value="All">All categories</option>
            <option value="Image">Image</option>
            <option value="Vector">Vector</option>
            <option value="Video">Video</option>
            <option value="Audio">Audio</option>
          </select>

          <select
            value={filterStatus}
            onChange={(e) => onStatusChange(e.target.value)}
            className="h-11 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:border-indigo-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all cursor-pointer"
          >
            <option value="All">All statuses</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
            <option value="Archived">Archived</option>
          </select>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={onRegenerate}
            className="flex items-center gap-2 rounded-xl h-11 px-4 hover:bg-indigo-100 hover:text-indigo-600 text-gray-700 font-medium transition-all"
          >
            <RotateCw className="h-4 w-4" />
            Regenerate
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={onExport}
            className="flex items-center gap-2 rounded-xl h-11 px-4 hover:bg-indigo-100 hover:text-indigo-600 text-gray-700 font-medium transition-all"
          >
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </div>
    </div>
  );
};
