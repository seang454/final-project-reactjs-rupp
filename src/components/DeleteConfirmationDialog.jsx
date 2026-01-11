import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

export const DeleteConfirmationDialog = ({
  isOpen,
  onOpenChange,
  onConfirm,
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl border-0 shadow-2xl">
        <DialogHeader className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-red-50">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <DialogTitle className="text-2xl font-bold text-gray-900">
              Delete Application
            </DialogTitle>
          </div>
          <DialogDescription className="text-gray-600 text-base pt-2">
            This action cannot be undone. The application and all associated
            data will be permanently deleted from the system.
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="rounded-lg px-6 py-2.5 font-semibold hover:bg-gray-100 transition-colors"
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={onConfirm}
            className="rounded-lg px-6 py-2.5 font-semibold bg-red-600 hover:bg-red-700 text-white shadow-lg hover:shadow-xl transition-all"
          >
            Delete
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
