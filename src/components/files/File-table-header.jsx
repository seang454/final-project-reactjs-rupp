import { Filter, ArrowUpDown } from "lucide-react"
import { Button } from "@/components/ui/button"

export function FileTableHeader() {
  return (
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-2xl font-bold text-gray-900">All Files</h2>
      <div className="flex gap-2">
        <Button variant="outline" size="sm" className="border-gray-200 bg-transparent">
          <Filter className="w-4 h-4 mr-2" />
          Filter
        </Button>
        <Button variant="outline" size="sm" className="border-gray-200 bg-transparent">
          <ArrowUpDown className="w-4 h-4 mr-2" />
          Sort
        </Button>
      </div>
    </div>
  )
}
