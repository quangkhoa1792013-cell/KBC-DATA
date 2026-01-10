import { motion } from "framer-motion";
import { FileItem } from "@/types/fileManager";
import {
  truncateFileName,
  formatFileSize,
  getFileType,
} from "@/utils/fileUtils";
import { getIconPath } from "@/utils/iconUtils";
import { MoreVertical, MessageSquare } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

interface FileCardProps {
  file: FileItem;
  selected: boolean;
  onSelect: (fileId: string) => void;
  onDoubleClick: (fileId: string) => void;
  onContextMenu: (fileId: string, action: string) => void;
}

export const FileCard = ({
  file,
  selected,
  onSelect,
  onDoubleClick,
  onContextMenu,
}: FileCardProps) => {
  const displayName = truncateFileName(file.name + file.extension, 20);
  const iconPath = getIconPath(file.extension, file.type);
  const fileType =
    file.type === "folder" ? "Thư mục" : getFileType(file.extension);
  const isFolder = file.type === "folder";

  const handleClick = () => {
    if (isFolder) {
      // Single click on folder = open
      onDoubleClick(file.id);
    } else {
      // Single click on file = select
      onSelect(file.id);
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
      onClick={handleClick}
      className={`
        relative group rounded-2xl border-2 overflow-hidden
        transition-all duration-200 bg-card
        ${isFolder ? "cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-950/30" : "cursor-default"}
        ${selected ? "border-blue-500 shadow-lg" : "border-border hover:border-blue-400"}
      `}
      title={
        isFolder
          ? "Click để mở thư mục, 3 chấm để xem chi tiết"
          : file.name + file.extension
      }
    >
      {/* File Content Container */}
      <div className="flex flex-col h-40 w-full">
        {/* Preview Area */}
        <div
          className={`flex-1 flex items-center justify-center relative overflow-hidden ${
            isFolder
              ? "bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-950 dark:to-blue-900"
              : "bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700"
          }`}
        >
          {isFolder ? (
            <img
              src="/icons/folder.png"
              alt="folder"
              className="w-20 h-20 object-contain"
            />
          ) : file.thumbnailUrl ? (
            <img
              src={file.thumbnailUrl}
              alt={file.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <img
              src={iconPath}
              alt={file.extension}
              className="w-20 h-20 object-contain"
            />
          )}

          {/* Tooltip and Context Menu */}
          {file.notes && (
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 backdrop-blur-sm rounded-xl flex items-center p-3 pointer-events-none">
              <div className="text-white text-xs line-clamp-4">
                <p className="font-semibold mb-1 flex items-center gap-1">
                  <MessageSquare className="h-3 w-3" /> Ghi chú
                </p>
                <p className="text-gray-200">{file.notes}</p>
                {file.notes.length > 100 && (
                  <p className="text-gray-400 italic mt-1">
                    ... Nhấn Chi tiết để xem hết
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Context Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger
              asChild
              className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <button className="p-1 rounded bg-white/80 dark:bg-slate-800/80 hover:bg-white dark:hover:bg-slate-700 shadow">
                <MoreVertical className="h-4 w-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {file.type === "file" && (
                <>
                  <DropdownMenuItem
                    onClick={() => onContextMenu(file.id, "view")}
                  >
                    Xem
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => onContextMenu(file.id, "download")}
                  >
                    Tải về
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                </>
              )}
              <DropdownMenuItem
                onClick={() => onContextMenu(file.id, "rename")}
              >
                Đổi tên
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onContextMenu(file.id, "details")}
              >
                Chi tiết
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => onContextMenu(file.id, "delete")}
                className="text-red-600 dark:text-red-400"
              >
                Xóa
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Info Footer */}
        <div
          className={`p-2 border-t bg-card ${isFolder ? "border-blue-200 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-950/30" : "border-border"}`}
        >
          <p
            className={`text-xs font-semibold truncate ${isFolder ? "text-blue-700 dark:text-blue-300" : "text-foreground"}`}
            title={file.name + file.extension}
          >
            {displayName}
          </p>
          <p
            className={`text-xs ${isFolder ? "text-blue-600 dark:text-blue-400 font-semibold" : "text-muted-foreground"}`}
          >
            {isFolder ? "📂 Thư mục" : fileType}
          </p>
          <p
            className={`text-xs ${isFolder ? "text-blue-500 dark:text-blue-400" : "text-muted-foreground"}`}
          >
            {isFolder ? "Click để mở" : formatFileSize(file.size)}
          </p>
        </div>
      </div>
    </motion.div>
  );
};
