import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const TablePagination = ({ table }) => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 bg-gradient-to-r from-gray-50 to-indigo-50 rounded-2xl border border-gray-200 mt-6">
      <div className="text-sm font-medium text-gray-700">
        Showing{" "}
        <span className="font-bold text-indigo-600">
          {table.getState().pagination.pageIndex *
            table.getState().pagination.pageSize +
            1}
        </span>{" "}
        to{" "}
        <span className="font-bold text-indigo-600">
          {Math.min(
            (table.getState().pagination.pageIndex + 1) *
              table.getState().pagination.pageSize,
            table.getFilteredRowModel().rows.length
          )}
        </span>{" "}
        of{" "}
        <span className="font-bold text-indigo-600">
          {table.getFilteredRowModel().rows.length}
        </span>{" "}
        applications
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.setPageIndex(0)}
          disabled={!table.getCanPreviousPage()}
          className="rounded-lg px-3 py-2 hover:bg-indigo-100 hover:text-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        {(() => {
          const pageCount = table.getPageCount();
          const current = table.getState().pagination.pageIndex;
          const start = Math.max(
            0,
            Math.min(current - 2, Math.max(0, pageCount - 5))
          );
          const pages = [];
          for (let i = start; i < Math.min(pageCount, start + 5); i++)
            pages.push(i);
          return pages.map((p) => (
            <Button
              key={p}
              size="sm"
              variant={current === p ? "default" : "outline"}
              onClick={() => table.setPageIndex(p)}
              className={`px-3 py-2 rounded-lg font-semibold transition-all ${
                current === p
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
                  : "hover:bg-indigo-100 hover:text-indigo-600"
              }`}
            >
              {p + 1}
            </Button>
          ));
        })()}

        <Button
          variant="outline"
          size="sm"
          onClick={() => table.setPageIndex(table.getPageCount() - 1)}
          disabled={!table.getCanNextPage()}
          className="rounded-lg px-3 py-2 hover:bg-indigo-100 hover:text-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};
