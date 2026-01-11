"use client"

import { Trash2, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function DeleteConfirmModal({ isOpen, onClose, onConfirm, fileName }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <div className="flex items-center gap-3 mb-4">
          <AlertTriangle className="w-6 h-6 text-red-500" />
          <h2 className="text-xl font-bold text-gray-900">Delete File</h2>
        </div>

        <p className="text-gray-600 mb-6">
          Are you sure you want to delete <span className="font-semibold">{fileName}</span>? This action cannot be
          undone.
        </p>

        <div className="flex gap-2">
          <Button onClick={onClose} variant="outline" className="flex-1 bg-transparent">
            Cancel
          </Button>
          <Button onClick={onConfirm} className="flex-1 bg-red-500 hover:bg-red-600">
            <Trash2 className="w-4 h-4 mr-2" />
            Delete
          </Button>
        </div>
      </div>
    </div>
  )
}
