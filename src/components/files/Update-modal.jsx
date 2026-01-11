"use client"

import { useState, useRef } from "react"
import { X, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"

export function UploadModal({ isOpen, onClose, onUpload }) {
  const [fileName, setFileName] = useState("")
  const [appName, setAppName] = useState("")
  const [size, setSize] = useState("")
  const [category, setCategory] = useState("Image")
  const [status, setStatus] = useState("Published")
  const fileInputRef = useRef(null)

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      setFileName(file.name)
      const fileSizeInMB = (file.size / (1024 * 1024)).toFixed(2)
      setSize(`${fileSizeInMB} MB`)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (fileName && appName && size) {
      onUpload({
        name: fileName,
        app: appName,
        size: size,
        modified: "Just now",
      })
      setFileName("")
      setAppName("")
      setSize("")
      setCategory("Image")
      setStatus("Published")
      if (fileInputRef.current) fileInputRef.current.value = ""
      onClose()
    }
  }

  const handleReset = () => {
    setFileName("")
    setAppName("")
    setSize("")
    setCategory("Image")
    setStatus("Published")
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Add New File</h2>
            <p className="text-sm text-gray-600 mt-1">Upload and manage your creative files</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Select File</label>
            <div className="relative">
              <input ref={fileInputRef} type="file" onChange={handleFileSelect} className="hidden" id="file-input" />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-colors flex items-center justify-center gap-2 text-gray-700"
              >
                <Upload className="w-5 h-5" />
                <span>Click to browse or drag file here</span>
              </button>
            </div>
            {fileName && <p className="mt-2 text-sm text-green-600">✓ File selected: {fileName}</p>}
          </div>

          {/* Grid layout for form fields */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
              <input
                type="text"
                value={fileName}
                onChange={(e) => setFileName(e.target.value)}
                placeholder="File name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Application</label>
              <input
                type="text"
                value={appName}
                onChange={(e) => setAppName(e.target.value)}
                placeholder="e.g., PixelMaster"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option>Image</option>
                <option>Video</option>
                <option>Design</option>
                <option>Document</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option>Published</option>
                <option>Draft</option>
                <option>Archived</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">File Size</label>
              <input
                type="text"
                value={size}
                onChange={(e) => setSize(e.target.value)}
                placeholder="e.g., 24.5 MB"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                required
              />
            </div>
          </div>

          {/* Bottom action buttons */}
          <div className="flex gap-3 pt-4 justify-end">
            <Button onClick={handleReset} variant="outline" className="bg-transparent border-gray-300 text-gray-700">
              Reset Data
            </Button>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6">
              <Upload className="w-4 h-4 mr-2" />
              Save File
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
