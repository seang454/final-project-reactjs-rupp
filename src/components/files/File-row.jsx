"use client"

import { Share2, Pencil, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export function FileRow({ file, onEdit, onDelete }) {
  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
      <td className="py-4 px-4 flex items-center gap-3">
        <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-gray-100 rounded-lg">
          {file.icon}
        </div>
        <div>
          <p className="font-medium text-gray-900">{file.name}</p>
          {file.sharedWith && <p className="text-xs text-gray-500">Shared with {file.sharedWith}</p>}
        </div>
      </td>
      <td className="py-4 px-4 text-gray-700">{file.app}</td>
      <td className="py-4 px-4 text-gray-700">{file.size}</td>
      <td className="py-4 px-4 text-gray-700">{file.modified}</td>
      <td className="py-4 px-4 flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0 hover:text-blue-600"
          onClick={() => onEdit(file)}
          title="Edit"
        >
          <Pencil className="w-4 h-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0 hover:text-red-600"
          onClick={() => onDelete(file)}
          title="Delete"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
          <Share2 className="w-4 h-4 text-gray-600" />
        </Button>
      </td>
    </tr>
  )
}
