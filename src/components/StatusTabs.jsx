import { Button } from "@/components/ui/button";

export const StatusTabs = ({ filterStatus, onStatusChange }) => {
  const statuses = ["All", "Published", "Draft", "Archived"];

  return (
    <div className="mt-6 flex items-center gap-2 flex-wrap">
      {statuses.map((status) => (
        <Button
          key={status}
          size="sm"
          variant={filterStatus === status ? "default" : "ghost"}
          onClick={() => onStatusChange(status)}
          className={`rounded-full px-5 py-2 font-semibold transition-all duration-300 ${
            filterStatus === status
              ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg hover:shadow-xl"
              : "text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 border border-gray-200 hover:border-indigo-300"
          }`}
        >
          {status}
        </Button>
      ))}
    </div>
  );
};
