import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { X, UploadCloud, Edit2, CheckCircle } from "lucide-react";
import { useState } from "react";

export const AppFormDialog = ({
  isOpen,
  onOpenChange,
  editingUser,
  formData,
  onFormChange,
  onSubmit,
  onAddTag,
  onRemoveTag,
  onFileChange,
  onFileRemove,
  onFileDrop,
  fileInputRef,
  onBrowseClick,
}) => {
  const [dragActive, setDragActive] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleDrop = (e) => {
    setDragActive(false);
    onFileDrop(e);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="p-0 bg-transparent w-[85vw] max-w-4xl">
        <div className="bg-gradient-to-br from-white to-slate-50 rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[90vh]">
          {/* Header */}
          <div className="px-8 py-6 border-b border-slate-200 bg-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {editingUser ? (
                  <Edit2 className="w-6 h-6 text-blue-600" />
                ) : (
                  <CheckCircle className="w-6 h-6 text-purple-600" />
                )}
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    {editingUser ? "Edit Application" : "Add New Application"}
                  </h3>
                  <p className="text-sm text-slate-500 mt-0.5">
                    {editingUser
                      ? "Update application details below."
                      : "Create a new application with all details"}
                  </p>
                </div>
              </div>
              <button
                onClick={() => onOpenChange(false)}
                className="p-2.5 rounded-lg hover:bg-slate-100 transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
          </div>

          {/* Form */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-8">
              <div className="space-y-6">
                {/* Row 1: Name & Subtitle */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-sm font-semibold text-slate-700 block mb-2">
                      Name
                    </label>
                    <Input
                      value={formData.name}
                      onChange={(e) =>
                        onFormChange({ ...formData, name: e.target.value })
                      }
                      placeholder="Application name"
                      className="h-11 rounded-xl border border-slate-200 px-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-slate-700 block mb-2">
                      Subtitle
                    </label>
                    <Input
                      value={formData.subtitle}
                      onChange={(e) =>
                        onFormChange({ ...formData, subtitle: e.target.value })
                      }
                      placeholder="Short description"
                      className="h-11 rounded-xl border border-slate-200 px-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Row 2: Category & Status */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-sm font-semibold text-slate-700 block mb-2">
                      Category
                    </label>
                    <select
                      className="w-full h-11 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all hover:border-slate-300"
                      value={formData.category || "Image"}
                      onChange={(e) =>
                        onFormChange({ ...formData, category: e.target.value })
                      }
                    >
                      <option>Image</option>
                      <option>Vector</option>
                      <option>Video</option>
                      <option>Audio</option>
                      <option>Utility</option>
                      <option>Design</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-slate-700 block mb-2">
                      Status
                    </label>
                    <select
                      className="w-full h-11 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all hover:border-slate-300"
                      value={formData.status || "Published"}
                      onChange={(e) =>
                        onFormChange({ ...formData, status: e.target.value })
                      }
                    >
                      <option>Published</option>
                      <option>Draft</option>
                      <option>Archived</option>
                    </select>
                  </div>
                </div>

                {/* Row 3: Price & Best Seller */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-sm font-semibold text-slate-700 block mb-2">
                      Price
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-3 text-slate-500 font-medium">
                        $
                      </span>
                      <Input
                        type="number"
                        value={formData.price || 0}
                        onChange={(e) =>
                          onFormChange({
                            ...formData,
                            price: parseFloat(e.target.value) || 0,
                          })
                        }
                        placeholder="0.00"
                        className="h-11 rounded-xl border border-slate-200 px-4 pl-8 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-slate-700 block mb-2">
                      Best Seller
                    </label>
                    <div className="flex items-center h-11 px-4 rounded-xl border border-slate-200 bg-white hover:border-slate-300">
                      <input
                        type="checkbox"
                        checked={formData.bestSeller || false}
                        onChange={(e) =>
                          onFormChange({
                            ...formData,
                            bestSeller: e.target.checked,
                          })
                        }
                        className="w-5 h-5 rounded border-slate-300 text-blue-600 cursor-pointer"
                      />
                      <label className="ml-3 text-sm text-slate-700 cursor-pointer flex-1">
                        Mark as best seller
                      </label>
                    </div>
                  </div>
                </div>

                {/* Row 4: Assign To & Lead Project */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-sm font-semibold text-slate-700 block mb-2">
                      Assign To
                    </label>
                    <select
                      className="w-full h-11 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all hover:border-slate-300"
                      value={formData.assignTo || ""}
                      onChange={(e) =>
                        onFormChange({ ...formData, assignTo: e.target.value })
                      }
                    >
                      <option value="">Select team member</option>
                      <option>Insan Kamil</option>
                      <option>Anna Smith</option>
                      <option>David Lee</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-slate-700 block mb-2">
                      Lead Project
                    </label>
                    <select
                      className="w-full h-11 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all hover:border-slate-300"
                      value={formData.leadProject || ""}
                      onChange={(e) =>
                        onFormChange({
                          ...formData,
                          leadProject: e.target.value,
                        })
                      }
                    >
                      <option value="">Select project</option>
                      <option>Miguel Lorenzo</option>
                      <option>Project Alpha</option>
                      <option>Project Beta</option>
                    </select>
                  </div>
                </div>

                {/* Row 5: Dates */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-sm font-semibold text-slate-700 block mb-2">
                      Start Date
                    </label>
                    <Input
                      type="date"
                      value={formData.startDate || ""}
                      onChange={(e) =>
                        onFormChange({ ...formData, startDate: e.target.value })
                      }
                      className="h-11 rounded-xl border border-slate-200 px-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-slate-700 block mb-2">
                      End Date
                    </label>
                    <Input
                      type="date"
                      value={formData.endDate || ""}
                      onChange={(e) =>
                        onFormChange({ ...formData, endDate: e.target.value })
                      }
                      className="h-11 rounded-xl border border-slate-200 px-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Row 6: Tags */}
                <div>
                  <label className="text-sm font-semibold text-slate-700 block mb-3">
                    Tags
                  </label>
                  <div className="flex flex-wrap gap-2 mb-3 pb-3">
                    {(formData.tags || []).map((t, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 rounded-full bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 text-sm font-medium inline-flex items-center gap-2 hover:shadow-md transition-shadow"
                      >
                        <span>{t}</span>
                        <button
                          type="button"
                          onClick={() => onRemoveTag(idx)}
                          className="text-purple-700/70 hover:text-purple-900 transition-colors"
                        >
                          ✕
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add a tag..."
                      value={formData.newTag || ""}
                      onChange={(e) =>
                        onFormChange({ ...formData, newTag: e.target.value })
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          onAddTag();
                        }
                      }}
                      className="min-w-[140px] h-10 rounded-lg border border-slate-200 px-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={onAddTag}
                      className="h-10 px-4 rounded-lg border-slate-200 hover:bg-slate-50"
                    >
                      Add
                    </Button>
                  </div>
                </div>

                {/* Row 7: File Upload */}
                <div>
                  <label className="text-sm font-semibold text-slate-700 block mb-3">
                    Upload Document
                  </label>
                  <div
                    className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all ${
                      dragActive
                        ? "border-blue-500 bg-blue-50"
                        : "border-slate-300 hover:border-slate-400 bg-white"
                    }`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".txt,.docx,.pdf,image/*,.xlsx"
                      className="hidden"
                      onChange={onFileChange}
                    />

                    {formData.image ? (
                      <div className="flex flex-col items-center gap-4">
                        <div className="w-24 h-24 rounded-xl bg-slate-100 flex items-center justify-center overflow-hidden">
                          <img
                            src={formData.image}
                            alt="preview"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-700">
                            {formData.uploadFile?.name || "Uploaded file"}
                          </p>
                          <p className="text-xs text-slate-500 mt-1">
                            Ready to upload
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={onBrowseClick}
                            className="h-9 rounded-lg border-slate-200 hover:bg-slate-50"
                          >
                            Change file
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={onFileRemove}
                            className="h-9 rounded-lg border-red-200 text-red-600 hover:bg-red-50"
                          >
                            Remove
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="py-2">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-3">
                          <UploadCloud className="w-8 h-8 text-blue-600" />
                        </div>
                        <p className="font-semibold text-slate-900">
                          Choose a file or drag & drop it here
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                          txt, docx, pdf, jpeg, xlsx - Up to 50MB
                        </p>
                        <div className="mt-4">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={onBrowseClick}
                            className="h-9 px-5 rounded-lg border-slate-200 hover:bg-slate-50"
                          >
                            Browse files
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Row 8: Description */}
                <div>
                  <label className="text-sm font-semibold text-slate-700 block mb-2">
                    Description
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) =>
                      onFormChange({ ...formData, description: e.target.value })
                    }
                    placeholder="Describe the application..."
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm min-h-[120px] resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between p-6 border-t border-slate-200 bg-white flex-shrink-0">
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="h-10 px-4 rounded-lg border-slate-200 text-slate-700 hover:bg-slate-50"
              >
                Save as Draft
              </Button>
              <Button
                variant="ghost"
                className="h-10 px-4 rounded-lg text-slate-600 hover:bg-slate-100"
              >
                Reset Data
              </Button>
            </div>
            <Button
              onClick={onSubmit}
              className="h-10 px-6 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium hover:shadow-lg hover:from-blue-700 hover:to-purple-700 transition-all"
            >
              {editingUser ? "Update Application" : "Save Application"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
