import { useState } from "react";
import { ChevronRight, Folder, FolderOpen } from "lucide-react";
import { FileItem } from "@/types/fileManager";
import { Button } from "@/components/ui/button";
import { FileUpload } from "./FileUpload";

interface SidebarProps {
  folders: FileItem[];
  onFolderClick: (folderId: string | null) => void;
  onUploadFile: (file: File) => Promise<void>;
  onCreateFolder: () => void;
  currentFolderId: string | null;
  getChildFolders: (parentId: string | null) => FileItem[];
}

interface FolderNodeProps {
  folder: FileItem;
  level: number;
  isExpanded: boolean;
  onToggleExpand: (folderId: string) => void;
  onFolderClick: (folderId: string) => void;
  currentFolderId: string | null;
  getChildFolders: (parentId: string | null) => FileItem[];
}

const FolderNode = ({
  folder,
  level,
  isExpanded,
  onToggleExpand,
  onFolderClick,
  currentFolderId,
  getChildFolders,
}: FolderNodeProps) => {
  const children = getChildFolders(folder.id);
  const hasChildren = children.length > 0;
  const isActive = currentFolderId === folder.id;
  const leftPadding = 8 + level * 16;
  const guidelineLeft = 8 + (level - 1) * 16 + 8;

  return (
    <div className="select-none relative">
      {/* Vertical line connecting to parent */}
      {level > 0 && (
        <div
          className="absolute top-0 bottom-0 border-l border-border/50"
          style={{ left: `${guidelineLeft}px` }}
        />
      )}

      {/* Folder Node */}
      <div
        className="flex items-center gap-1 px-2 py-1 hover:bg-accent rounded transition-colors group relative"
        style={{ paddingLeft: `${leftPadding}px` }}
      >
        {/* Horizontal line connector for children */}
        {hasChildren && isExpanded && (
          <div
            className="absolute top-5 border-t border-border/50"
            style={{
              left: `${guidelineLeft}px`,
              width: "8px",
            }}
          />
        )}

        {/* Chevron / Expand toggle */}
        {hasChildren ? (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleExpand(folder.id);
            }}
            className="p-0.5 hover:bg-muted rounded transition-colors"
          >
            <ChevronRight
              className={`h-4 w-4 transition-transform duration-200 ${
                isExpanded ? "rotate-90" : ""
              }`}
            />
          </button>
        ) : (
          <div className="w-5" />
        )}

        {/* Folder Icon */}
        {isExpanded && hasChildren ? (
          <FolderOpen className="h-4 w-4 text-blue-500 flex-shrink-0" />
        ) : (
          <Folder className="h-4 w-4 text-blue-400 flex-shrink-0" />
        )}

        {/* Folder Name */}
        <button
          onClick={() => onFolderClick(folder.id)}
          className={`flex-1 text-sm truncate text-left transition-colors ${
            isActive
              ? "font-semibold text-blue-600 dark:text-blue-400"
              : "text-foreground hover:text-foreground"
          }`}
        >
          {folder.name}
        </button>
      </div>

      {/* Children Folders with Guidelines */}
      {hasChildren && isExpanded && (
        <div className="relative">
          {/* Vertical line connecting children */}
          <div
            className="absolute left-0 top-0 bottom-0 border-l border-border/50"
            style={{ left: `${guidelineLeft + 8}px` }}
          />

          {children.map((child) => (
            <FolderNode
              key={child.id}
              folder={child}
              level={level + 1}
              isExpanded={false}
              onToggleExpand={onToggleExpand}
              onFolderClick={onFolderClick}
              currentFolderId={currentFolderId}
              getChildFolders={getChildFolders}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export const Sidebar = ({
  folders,
  onFolderClick,
  onUploadFile,
  onCreateFolder,
  currentFolderId,
  getChildFolders,
}: SidebarProps) => {
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(
    new Set(),
  );

  const toggleFolderExpand = (folderId: string) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(folderId)) {
      newExpanded.delete(folderId);
    } else {
      newExpanded.add(folderId);
    }
    setExpandedFolders(newExpanded);
  };

  return (
    <div className="flex flex-col h-full bg-sidebar border-r border-sidebar-border">
      {/* Header */}
      <div className="p-3 border-b border-sidebar-border">
        <h2 className="text-sm font-bold text-sidebar-foreground mb-3">
          📂 Kinh Bắc Data
        </h2>
        <FileUpload onFileSelect={onUploadFile} />
        <Button
          onClick={onCreateFolder}
          variant="outline"
          size="sm"
          className="w-full mt-2 text-xs"
        >
          + Thư mục mới
        </Button>
      </div>

      {/* Folder Tree */}
      <div className="flex-1 overflow-y-auto">
        {/* Root Folder / Home */}
        <button
          onClick={() => onFolderClick(null)}
          className={`w-full px-3 py-2 text-left text-sm font-medium transition-colors ${
            currentFolderId === null
              ? "bg-sidebar-accent text-sidebar-accent-foreground"
              : "text-sidebar-foreground hover:bg-sidebar-accent"
          }`}
        >
          🏠 Trang chủ
        </button>

        {/* Folder Tree with IDE-style guidelines */}
        <div className="pt-2">
          {folders.map((folder) => (
            <FolderNode
              key={folder.id}
              folder={folder}
              level={0}
              isExpanded={expandedFolders.has(folder.id)}
              onToggleExpand={toggleFolderExpand}
              onFolderClick={onFolderClick}
              currentFolderId={currentFolderId}
              getChildFolders={getChildFolders}
            />
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-sidebar-border text-xs text-sidebar-foreground/50">
        File Manager Pro
      </div>
    </div>
  );
};
