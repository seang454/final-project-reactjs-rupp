import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Edit, Trash2, MoreVertical } from "lucide-react";
import { flexRender } from "@tanstack/react-table";
import { useState } from "react";

export const ApplicationsTable = ({
  table,
  selectedId,
  onRowClick,
  onEdit,
  onDelete,
}) => {
  const columns = table.getAllColumns();
  const [openMenuId, setOpenMenuId] = useState(null);

  const handleEdit = (e, row) => {
    e.stopPropagation();
    onEdit(row.original);
    setOpenMenuId(null);
  };

  const handleDelete = (e, id) => {
    e.stopPropagation();
    onDelete(id);
    setOpenMenuId(null);
  };

  const toggleMenu = (e, rowId) => {
    e.stopPropagation();
    setOpenMenuId(openMenuId === rowId ? null : rowId);
  };

  return (
    <div className="rounded-3xl bg-white shadow-2xl overflow-hidden border border-slate-100 hover:shadow-3xl transition-shadow duration-300">
      {/* Top gradient accent bar */}
      <div className="h-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500" />

      <div className="overflow-x-auto">
        <Table className="w-full">
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className="bg-gradient-to-br from-slate-50 to-slate-100 py-4 px-6 border-b border-slate-200"
                  >
                    {header.isPlaceholder ? null : (
                      <div className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                      </div>
                    )}
                  </TableHead>
                ))}
                <TableHead className="bg-gradient-to-br from-slate-50 to-slate-100 py-4 px-6 border-b border-slate-200 w-20">
                  <div className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Actions
                  </div>
                </TableHead>
              </TableRow>
            ))}
          </TableHeader>
          <TableBody className="text-sm">
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => {
                const isSelected = selectedId === row.original.id;
                const isMenuOpen = openMenuId === row.id;

                return (
                  <TableRow
                    key={row.id}
                    data-state={isSelected && "selected"}
                    className={`transition-all duration-200 ease-in-out cursor-pointer border-b border-slate-100 hover:border-indigo-200 ${
                      isSelected
                        ? "bg-gradient-to-r from-indigo-50 to-purple-50 shadow-md scale-[1.002]"
                        : "hover:bg-slate-50"
                    }`}
                    onClick={() => onRowClick(row.original.id)}
                    onDoubleClick={() => onEdit(row.original)}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id} className="py-4 px-6">
                        <div
                          className={`${
                            isSelected
                              ? "text-indigo-700 font-semibold"
                              : "text-slate-700"
                          }`}
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </div>
                      </TableCell>
                    ))}

                    {/* Actions Cell */}
                    <TableCell className="py-4 px-6">
                      <div className="relative flex items-center justify-end gap-1">
                        {/* Desktop Action Buttons */}
                        <div className="hidden sm:flex gap-1">
                          <button
                            onClick={(e) => handleEdit(e, row)}
                            className="inline-flex items-center justify-center p-2 rounded-lg text-slate-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200"
                            title="Edit"
                            aria-label="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={(e) => handleDelete(e, row.original.id)}
                            className="inline-flex items-center justify-center p-2 rounded-lg text-slate-600 hover:text-red-600 hover:bg-red-50 transition-all duration-200"
                            title="Delete"
                            aria-label="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="sm:hidden relative">
                          <button
                            onClick={(e) => toggleMenu(e, row.id)}
                            className="inline-flex items-center justify-center p-2 rounded-lg text-slate-600 hover:bg-slate-200 transition-all duration-200"
                            title="More actions"
                            aria-label="More actions"
                          >
                            <MoreVertical className="w-4 h-4" />
                          </button>

                          {/* Mobile Dropdown Menu */}
                          {isMenuOpen && (
                            <div className="absolute right-0 top-full mt-1 w-40 bg-white rounded-lg shadow-lg border border-slate-200 z-50">
                              <button
                                onClick={(e) => handleEdit(e, row)}
                                className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors first:rounded-t-lg"
                              >
                                <Edit className="w-4 h-4" />
                                Edit
                              </button>
                              <button
                                onClick={(e) => handleDelete(e, row.original.id)}
                                className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 hover:bg-red-50 hover:text-red-600 transition-colors last:rounded-b-lg border-t border-slate-100"
                              >
                                <Trash2 className="w-4 h-4" />
                                Delete
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length + 1}
                  className="h-32 text-center py-8"
                >
                  <div className="flex flex-col items-center justify-center gap-3">
                    <p className="text-slate-500 font-medium">
                      No applications found
                    </p>
                    <p className="text-sm text-slate-400">
                      Try adjusting your filters or create a new application
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};