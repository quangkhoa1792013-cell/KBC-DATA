import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, HardDrive, Tag, Highlighter } from "lucide-react";
import { FileItem } from "@/types/fileManager";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { formatFileSize } from "@/utils/fileUtils";

interface InfoPanelProps {
  file: FileItem | null;
  onClose: () => void;
  onSaveNotes: (fileId: string, notes: string) => void;
  allFiles?: FileItem[];
}

export const InfoPanel = ({
  file,
  onClose,
  onSaveNotes,
  allFiles = [],
}: InfoPanelProps) => {
  const [notes, setNotes] = useState("");
  const [isDirty, setIsDirty] = useState(false);
  const [isHighlighted, setIsHighlighted] = useState(false);

  useEffect(() => {
    if (file) {
      setNotes(file.notes || "");
      setIsDirty(false);
    }
  }, [file]);

  const handleSaveNotes = () => {
    if (file) {
      onSaveNotes(file.id, notes);
      setIsDirty(false);
    }
  };

  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNotes(e.target.value);
    setIsDirty(true);
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString("vi-VN");
  };

  /**
   * Get folder statistics
   */
  const getFolderStats = () => {
    if (!file || file.type !== "folder") return null;

    const children = allFiles.filter((f) => f.parentId === file.id);
    const files = children.filter((f) => f.type === "file");
    const folders = children.filter((f) => f.type === "folder");
    const totalSize = files.reduce((sum, f) => sum + f.size, 0);

    return { files: files.length, folders: folders.length, totalSize };
  };

  const folderStats = getFolderStats();

  return (
    <AnimatePresence>
      {file && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 z-40"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed right-0 top-0 bottom-0 w-80 bg-card border-l border-border shadow-lg z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h2 className="font-semibold text-foreground">Chi tiết tệp</h2>
              <button
                onClick={onClose}
                className="p-1 hover:bg-accent rounded transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {/* File Preview */}
              {file.type === "file" && file.thumbnailUrl && (
                <div className="w-full h-32 rounded border border-border overflow-hidden bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                  <img
                    src={file.thumbnailUrl}
                    alt={file.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* File Name */}
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">
                  📝 Tên tệp
                </label>
                <p className="text-sm text-foreground font-medium break-all">
                  {file.name}
                  {file.extension}
                </p>
              </div>

              {/* File Type */}
              <div>
                <label className="flex items-center gap-2 text-xs font-semibold text-muted-foreground mb-1">
                  <Tag className="h-3 w-3" />
                  Loại tệp
                </label>
                <p className="text-sm text-foreground">
                  {file.type === "folder"
                    ? "Thư mục"
                    : file.extension
                      ? file.extension.slice(1).toUpperCase()
                      : "Không xác định"}
                </p>
              </div>

              {/* File Size or Folder Stats */}
              {file.type === "file" ? (
                <div>
                  <label className="flex items-center gap-2 text-xs font-semibold text-muted-foreground mb-1">
                    <HardDrive className="h-3 w-3" />
                    Kích thước
                  </label>
                  <p className="text-sm text-foreground">
                    {formatFileSize(file.size)}
                  </p>
                </div>
              ) : folderStats ? (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1">
                      📊 Thống kê
                    </label>
                    <p className="text-sm text-foreground">
                      {folderStats.folders} thư mục · {folderStats.files} tệp
                    </p>
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-xs font-semibold text-muted-foreground mb-1">
                      <HardDrive className="h-3 w-3" />
                      Tổng dung lượng
                    </label>
                    <p className="text-sm text-foreground font-semibold">
                      {formatFileSize(folderStats.totalSize)}
                    </p>
                  </div>
                </>
              ) : null}

              {/* Modified Date */}
              <div>
                <label className="flex items-center gap-2 text-xs font-semibold text-muted-foreground mb-1">
                  <Calendar className="h-3 w-3" />
                  Ngày sửa đổi
                </label>
                <p className="text-sm text-foreground">
                  {formatDate(file.modifiedAt)}
                </p>
              </div>

              {/* MIME Type */}
              {file.type === "file" && file.mimeType && (
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    MIME Type
                  </label>
                  <p className="text-xs text-muted-foreground break-all font-mono">
                    {file.mimeType}
                  </p>
                </div>
              )}

              {/* Notes */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-semibold text-muted-foreground">
                    📋 Ghi chú
                  </label>
                  <button
                    onClick={() => setIsHighlighted(!isHighlighted)}
                    className={`p-1 rounded transition-colors ${
                      isHighlighted
                        ? "bg-yellow-200 text-yellow-900 dark:bg-yellow-900 dark:text-yellow-200"
                        : "hover:bg-accent text-muted-foreground"
                    }`}
                    title="Nổi bật ghi chú này"
                  >
                    <Highlighter className="h-3.5 w-3.5" />
                  </button>
                </div>
                <Textarea
                  value={notes}
                  onChange={handleNotesChange}
                  placeholder="Thêm ghi chú về tệp này..."
                  className={`min-h-24 text-xs resize-none transition-colors ${
                    isHighlighted
                      ? "bg-yellow-50 dark:bg-yellow-950/30 border-yellow-300 dark:border-yellow-700"
                      : ""
                  }`}
                />
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-border flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={onClose}
                className="flex-1 text-xs"
              >
                Đóng
              </Button>
              <Button
                size="sm"
                onClick={handleSaveNotes}
                disabled={!isDirty}
                className="flex-1 text-xs"
              >
                Lưu ghi chú
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
