import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
} from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Plus, ArrowRight } from "lucide-react";
import { faker } from "@faker-js/faker";
import Sidebar from "@/components/Sidebar";
import { MobileTopBar } from "@/components/MobileTopBar";
import { MobileSidebarOverlay } from "@/components/MobileSidebarOverlay";
import { HeroBanner } from "@/components/HeroBanner";
import { RecentAppsSection } from "@/components/RecentAppsSection";
import { AppFormDialog } from "@/components/AppFormDialog";
import { ApplicationsTable } from "@/components/ApplicationsTable";
import { TableToolbar } from "@/components/TableToolbar";
import { TablePagination } from "@/components/TablePagination";
import { DeleteConfirmationDialog } from "@/components/DeleteConfirmationDialog";
import { StatusTabs } from "@/components/StatusTabs";
import {
  generateData,
  getEmojiForCategory,
  exportToCSV,
} from "@/utils/generateData";

const Dashboard = () => {
  // ============ STATE MANAGEMENT ============
  const [data, setData] = useState(() => generateData(9));
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [globalFilter, setGlobalFilter] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterCategory, setFilterCategory] = useState("All");
  const [selectedId, setSelectedId] = useState(null);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Form data state
  const [formData, setFormData] = useState({
    name: "",
    subtitle: "",
    description: "",
    category: "Image",
    status: "Published",
    price: 0,
    logo: "",
    image: "",
    bestSeller: false,
    assignTo: "",
    leadProject: "",
    tags: [],
    newTag: "",
    startDate: "",
    endDate: "",
    uploadFile: null,
  });

  // File upload refs
  const fileInputRef = useRef(null);
  const previewUrlRef = useRef(null);

  // ============ LIFE CYCLE ============
  useEffect(() => {
    console.log("Dashboard mounted — items generated:", data.length);
  }, [data]);

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    };
  }, []);

  // ============ FILTERED DATA ============
  const filteredData = useMemo(() => {
    return data.filter((app) => {
      if (filterStatus !== "All" && app.status !== filterStatus) return false;
      if (filterCategory !== "All" && app.category !== filterCategory)
        return false;
      if (!globalFilter) return true;
      const q = globalFilter.toLowerCase();
      return (
        String(app.name).toLowerCase().includes(q) ||
        String(app.description).toLowerCase().includes(q) ||
        String(app.category).toLowerCase().includes(q)
      );
    });
  }, [data, globalFilter, filterStatus, filterCategory]);

  // ============ TABLE COLUMN DEFINITIONS ============
  const columns = useMemo(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <input
            type="checkbox"
            checked={
              table.getRowModel().rows.length > 0 &&
              table
                .getRowModel()
                .rows.every((r) => selectedIds.has(r.original.id))
            }
            onChange={() => selectAllOnPage()}
            aria-label="Select all"
          />
        ),
        cell: (info) => (
          <input
            type="checkbox"
            checked={selectedIds.has(info.row.original.id)}
            onChange={() => toggleSelect(info.row.original.id)}
            aria-label={`Select ${info.row.original.name}`}
          />
        ),
      },
      {
        accessorKey: "id",
        header: "ID",
        cell: (info) => (
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-gray-100 text-sm font-semibold">
            #{info.getValue()}
          </div>
        ),
      },
      {
        accessorKey: "name",
        header: "Name",
        cell: (info) => {
          const row = info.row.original;
          return (
            <div className="flex items-center gap-4">
              <Avatar className="h-10 w-10 sm:h-12 sm:w-12 ring-1 ring-white shadow-sm">
                <AvatarImage src={row.avatar} alt={row.name} />
                <AvatarFallback>{row.logo}</AvatarFallback>
              </Avatar>
              <div>
                <div className="font-medium">{row.name}</div>
                <div className="text-xs text-muted-foreground">
                  {row.subtitle}
                </div>
              </div>
            </div>
          );
        },
      },
      {
        accessorKey: "address",
        header: () => <div className="hidden md:block">Address</div>,
        cell: (info) => (
          <div className="text-sm text-muted-foreground max-w-md hidden md:block">
            {String(info.getValue()).length > 60
              ? String(info.getValue()).slice(0, 60) + "..."
              : info.getValue()}
          </div>
        ),
      },
      {
        accessorKey: "createdAt",
        header: () => <div className="hidden md:block">Date</div>,
        cell: (info) => (
          <div className="text-sm hidden md:block">
            {new Date(info.getValue()).toLocaleDateString()}
          </div>
        ),
      },
      {
        accessorKey: "price",
        header: () => <div className="hidden md:block">Price</div>,
        cell: (info) => (
          <div className="font-medium hidden md:block">${info.getValue()}</div>
        ),
      },
    ],
    [selectedIds]
  );

  // ============ TABLE INSTANCE ============
  const table = useReactTable({
    data: filteredData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    globalFilterFn: "includesString",
    state: { globalFilter },
    onGlobalFilterChange: setGlobalFilter,
    initialState: { pagination: { pageSize: 6 } },
  });

  // ============ HELPER FUNCTIONS ============
  const toggleSelect = (id) => {
    setSelectedIds((prev) => {
      const s = new Set(prev);
      if (s.has(id)) s.delete(id);
      else s.add(id);
      return s;
    });
  };

  const selectAllOnPage = () => {
    const rows = table.getRowModel().rows;
    setSelectedIds((prev) => {
      const s = new Set(prev);
      let allSelected = true;
      for (const r of rows) {
        if (!s.has(r.original.id)) {
          allSelected = false;
          break;
        }
      }
      if (allSelected) {
        for (const r of rows) s.delete(r.original.id);
      } else {
        for (const r of rows) s.add(r.original.id);
      }
      return s;
    });
  };

  const addTag = () => {
    setFormData((prev) => {
      const t = (prev.newTag || "").trim();
      if (!t) return prev;
      return { ...prev, tags: [...(prev.tags || []), t], newTag: "" };
    });
  };

  const removeTag = (index) => {
    setFormData((prev) => ({
      ...prev,
      tags: (prev.tags || []).filter((_, i) => i !== index),
    }));
  };

  const handleBrowseClick = () => fileInputRef.current?.click();

  const handleSelectedFile = (file) => {
    if (!file) return;
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    const url = URL.createObjectURL(file);
    previewUrlRef.current = url;
    setFormData((prev) => ({ ...prev, image: url, imageFile: file }));
  };

  const handleFileChange = (e) => {
    const f = e.target.files?.[0];
    if (f) handleSelectedFile(f);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const f = e.dataTransfer?.files?.[0];
    if (f) handleSelectedFile(f);
  };

  const handleRemoveFile = () => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
    setFormData((prev) => ({ ...prev, image: "", imageFile: null }));
  };

  // ============ CRUD OPERATIONS ============
  const handleAdd = useCallback(() => {
    setEditingUser(null);
    setFormData({
      name: "",
      subtitle: "",
      description: "",
      category: "Image",
      status: "Published",
      price: 0,
      logo: "",
      image: "",
      bestSeller: false,
      assignTo: "",
      leadProject: "",
      tags: [],
      newTag: "",
      startDate: "",
      endDate: "",
      uploadFile: null,
    });
    setIsDialogOpen(true);
  }, []);

  const handleEdit = useCallback((user) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      subtitle: user.subtitle || "",
      description: user.description,
      category: user.category,
      status: user.status,
      price: user.price || 0,
      logo: user.logo || "",
      image: user.image || "",
      bestSeller: !!user.bestSeller,
      assignTo: user.assignTo || "",
      leadProject: user.leadProject || "",
      tags: user.tags || [],
      newTag: "",
      startDate: user.startDate || "",
      endDate: user.endDate || "",
      uploadFile: null,
    });
    setIsDialogOpen(true);
  }, []);

  const handleDelete = useCallback((id) => {
    setDeleteTarget(id);
    setIsDeleteOpen(true);
  }, []);

  const handleConfirmDelete = useCallback(() => {
    if (deleteTarget == null) return;
    setData((prevData) => prevData.filter((user) => user.id !== deleteTarget));
    setIsDeleteOpen(false);
    setDeleteTarget(null);
  }, [deleteTarget]);

  const handleRegenerate = useCallback(() => {
    setData(generateData(12));
    setSelectedId(null);
  }, []);

  const handleExport = useCallback(() => {
    const rows = table.getFilteredRowModel().rows.map((r) => r.original);
    exportToCSV(rows);
  }, [table]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingUser) {
      setData((prevData) =>
        prevData.map((user) =>
          user.id === editingUser.id ? { ...editingUser, ...formData } : user
        )
      );
    } else {
      setData((prevData) => {
        const newId =
          Math.max(
            ...prevData.map((u) => (typeof u.id === "number" ? u.id : 0)),
            0
          ) + 1;
        const category =
          formData.category ||
          faker.helpers.arrayElement([
            "Image",
            "Vector",
            "Video",
            "Audio",
            "Utility",
            "Design",
          ]);
        const price =
          formData.price != null && formData.price !== ""
            ? Number(formData.price)
            : faker.number.int({ min: 10, max: 250 });
        const logo = formData.logo || getEmojiForCategory(category);
        const newUser = {
          id: newId,
          name: formData.name || faker.company.name(),
          subtitle: formData.subtitle || faker.commerce.productAdjective(),
          description:
            formData.description || faker.commerce.productDescription(),
          category,
          status: formData.status || "Published",
          price,
          logo,
          image:
            formData.image ||
            `https://picsum.photos/seed/${faker.string.uuid()}/800/600`,
          bestSeller: !!formData.bestSeller || Math.random() < 0.25,
          assignTo: formData.assignTo || "",
          leadProject: formData.leadProject || "",
          tags: formData.tags || [],
          startDate: formData.startDate || "",
          endDate: formData.endDate || "",
        };
        return [...prevData, newUser];
      });
    }
    setIsDialogOpen(false);
    setFormData({
      name: "",
      subtitle: "",
      description: "",
      category: "Image",
      status: "Published",
      price: 0,
      logo: "",
      image: "",
      bestSeller: false,
    });
  };

  // ============ RENDER ============
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Decorative background elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
      </div>

      <div className="flex">
        {/* <Sidebar appCount={data.length} projectCount={4} /> */}
        <main className="flex-1 p-6 md:p-10">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Mobile Top Bar */}
            <MobileTopBar onMenuClick={() => setIsSidebarOpen(true)} />

            {/* Mobile Sidebar Overlay */}
            <MobileSidebarOverlay
              isOpen={isSidebarOpen}
              appCount={data.length}
              projectCount={4}
              onClose={() => setIsSidebarOpen(false)}
            />

            {/* Hero Banner */}
            <HeroBanner />

            {/* Recent Apps Section */}
            <RecentAppsSection
              apps={data}
              onEdit={handleEdit}
              getEmojiForCategory={getEmojiForCategory}
            />

            {/* Applications Card */}
            <Card className="border-0 bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl">
              <CardHeader className="border-b border-gray-100 pb-8">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                      Applications
                    </CardTitle>
                    <CardDescription className="text-gray-600 mt-2">
                      Manage and organize all your creative applications in one
                      place
                    </CardDescription>

                    {/* Status Tabs */}
                    <StatusTabs
                      filterStatus={filterStatus}
                      onStatusChange={setFilterStatus}
                    />
                  </div>
                  <Button
                    onClick={handleAdd}
                    className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 rounded-full px-8 py-3 shadow-lg hover:shadow-xl transition-all duration-300 font-semibold flex items-center gap-2"
                  >
                    <Plus className="h-5 w-5" />
                    New App
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="pt-8">
                <div className="space-y-6">
                  {/* Table Toolbar */}
                  <TableToolbar
                    globalFilter={globalFilter}
                    onGlobalFilterChange={setGlobalFilter}
                    filterCategory={filterCategory}
                    onCategoryChange={setFilterCategory}
                    filterStatus={filterStatus}
                    onStatusChange={setFilterStatus}
                    onRegenerate={handleRegenerate}
                    onExport={handleExport}
                  />

                  {/* Applications Table */}
                  <ApplicationsTable
                    table={table}
                    selectedId={selectedId}
                    onRowClick={setSelectedId}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />

                  {/* Table Pagination */}
                  <TablePagination
                    table={table}
                    filteredRowsLength={table.getFilteredRowModel().rows.length}
                  />

                  {/* Delete Confirmation Dialog */}
                  <DeleteConfirmationDialog
                    isOpen={isDeleteOpen}
                    onOpenChange={setIsDeleteOpen}
                    onConfirm={handleConfirmDelete}
                  />
                </div>
              </CardContent>
            </Card>

            {/* App Form Dialog */}
            <AppFormDialog
              isOpen={isDialogOpen}
              onOpenChange={setIsDialogOpen}
              editingUser={editingUser}
              formData={formData}
              onFormChange={setFormData}
              onSubmit={handleSubmit}
              onAddTag={addTag}
              onRemoveTag={removeTag}
              onFileChange={handleFileChange}
              onFileRemove={handleRemoveFile}
              onFileDrop={handleDrop}
              fileInputRef={fileInputRef}
              onBrowseClick={handleBrowseClick}
            />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
