import { FileRow } from "./file-row"

export function FileTable({ files, filteredFiles, onEdit, onDelete }) {
  const displayFiles = filteredFiles && filteredFiles.length > 0 ? filteredFiles : files

  return (
    <div className="overflow-x-auto bg-white rounded-lg border border-gray-100">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50">
            <th className="py-3 px-4 text-left text-xs font-semibold text-gray-700">Name</th>
            <th className="py-3 px-4 text-left text-xs font-semibold text-gray-700">App</th>
            <th className="py-3 px-4 text-left text-xs font-semibold text-gray-700">Size</th>
            <th className="py-3 px-4 text-left text-xs font-semibold text-gray-700">Modified</th>
            <th className="py-3 px-4 text-left text-xs font-semibold text-gray-700">Actions</th>
          </tr>
        </thead>
        <tbody>
          {displayFiles.length > 0 ? (
            displayFiles.map((file, index) => <FileRow key={index} file={file} onEdit={onEdit} onDelete={onDelete} />)
          ) : (
            <tr>
              <td colSpan="5" className="py-8 px-4 text-center text-gray-500">
                No files found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
