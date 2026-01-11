"use client"

import { useState, useMemo } from "react"
import { HeaderHero } from "@/components/files/header-hero"
import { NavTabs } from "@/components/files/nav-tabs"
import { FileTableHeader } from "@/components/files/file-table-header"
import { FileTable } from "@/components/files/file-table"
import { Palette, Pencil, Video, Sparkles, Layers } from "lucide-react"
import { UploadModal } from "../components/files/update-modal"
import { EditModal } from "../components/files/edit-modal"
import { DeleteConfirmModal } from "../components/files/Delete-confirm-modal"

export default function File() {
  const [files, setFiles] = useState([
    {
      id: 1,
      icon: <Palette key="1" className="w-5 h-5 text-purple-500" />,
      name: "Brand Redesign.pxm",
      sharedWith: "3 people",
      app: "PixelMaster",
      size: "24.5 MB",
      modified: "2 hours ago",
    },
    {
      id: 2,
      icon: <Pencil key="2" className="w-5 h-5 text-orange-500" />,
      name: "Company Logo.vec",
      sharedWith: "2 people",
      app: "VectorPro",
      size: "8.2 MB",
      modified: "Yesterday",
    },
    {
      id: 3,
      icon: <Video key="3" className="w-5 h-5 text-pink-500" />,
      name: "Product Launch Video.vid",
      app: "VideoStudio",
      size: "1.2 GB",
      modified: "3 days ago",
    },
    {
      id: 4,
      icon: <Sparkles key="4" className="w-5 h-5 text-blue-500" />,
      name: "UI Animation.mfx",
      sharedWith: "4 people",
      app: "MotionFX",
      size: "345 MB",
      modified: "Last week",
    },
    {
      id: 5,
      icon: <Layers key="5" className="w-5 h-5 text-red-500" />,
      name: "Magazine Layout.pgc",
      app: "PageCraft",
      size: "42.8 MB",
      modified: "2 weeks ago",
    },
  ])

  const [activeTab, setActiveTab] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [uploadModalOpen, setUploadModalOpen] = useState(false)
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [selectedFile, setSelectedFile] = useState(null)

  const filteredFiles = useMemo(() => {
    let result = files

    if (searchQuery) {
      result = result.filter((file) => file.name.toLowerCase().includes(searchQuery.toLowerCase()))
    }

    return result
  }, [files, searchQuery])

  const handleUpload = (newFile) => {
    const iconsArray = [
      <Palette key="1" className="w-5 h-5 text-purple-500" />,
      <Pencil key="2" className="w-5 h-5 text-orange-500" />,
      <Video key="3" className="w-5 h-5 text-pink-500" />,
      <Sparkles key="4" className="w-5 h-5 text-blue-500" />,
      <Layers key="5" className="w-5 h-5 text-red-500" />,
    ]

    setFiles([
      ...files,
      {
        id: Math.max(...files.map((f) => f.id), 0) + 1,
        icon: iconsArray[Math.floor(Math.random() * iconsArray.length)],
        ...newFile,
        sharedWith: null,
      },
    ])
    setUploadModalOpen(false)
  }

  const handleEdit = (file) => {
    setSelectedFile(file)
    setEditModalOpen(true)
  }

  const handleUpdate = (updatedFile) => {
    setFiles(files.map((f) => (f.id === updatedFile.id ? updatedFile : f)))
    setEditModalOpen(false)
    setSelectedFile(null)
  }

  const handleDelete = (file) => {
    setSelectedFile(file)
    setDeleteModalOpen(true)
  }

  const confirmDelete = () => {
    setFiles(files.filter((f) => f.id !== selectedFile.id))
    setDeleteModalOpen(false)
    setSelectedFile(null)
  }

  return (
    <main className="w-full flex-1 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <HeaderHero onUploadClick={() => setUploadModalOpen(true)} />
        <NavTabs activeTab={activeTab} setActiveTab={setActiveTab} onSearch={setSearchQuery} />
        <FileTableHeader />
        <FileTable files={files} filteredFiles={filteredFiles} onEdit={handleEdit} onDelete={handleDelete} />

        <UploadModal isOpen={uploadModalOpen} onClose={() => setUploadModalOpen(false)} onUpload={handleUpload} />
        <EditModal
          isOpen={editModalOpen}
          onClose={() => setEditModalOpen(false)}
          onUpdate={handleUpdate}
          file={selectedFile}
        />
        <DeleteConfirmModal
          isOpen={deleteModalOpen}
          onClose={() => setDeleteModalOpen(false)}
          onConfirm={confirmDelete}
          fileName={selectedFile?.name}
        />
      </div>
    </main>
  )
}
