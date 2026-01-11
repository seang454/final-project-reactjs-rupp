import { useEffect } from "react";
import Sidebar from "@/components/Sidebar";

export const MobileSidebarOverlay = ({
  isOpen,
  onClose,
  appCount,
  projectCount,
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="fixed inset-y-0 left-0 w-72 bg-white shadow-lg overflow-hidden flex flex-col">
        <Sidebar
          appCount={appCount}
          projectCount={projectCount}
          mobile
          onClose={onClose}
        />
      </div>
    </div>
  );
};
