/**
 * CÓ THỂ SỬA - Main FileManager orchestrator component
 * Quản lý tất cả sub-components: Sidebar, FileGrid, InfoPanel, Dialogs
 * Handle upload, delete, rename, drag-drop logic
 */
import { useState, useCallback } from "react";
import { useFileManager } from "@/hooks/useFileManager";
import {
  Sidebar,
  FileGrid,
  InfoPanel,
  Breadcrumbs,
  SearchBar,
  RenameDialog,
  CreateFolderDialog,
  InfoButton,
} from "./index";
import { showSuccessToast, showErrorToast } from "@/utils/toastUtils";

export const FileManager = () => {
  const fileManager = useFileManager();
  const [showRenameDialog, setShowRenameDialog] = useState(false);
  const [showCreateFolderDialog, setShowCreateFolderDialog] = useState(false);
  const [renameTargetId, setRenameTargetId] = useState<string | null>(null);

  const currentFiles = fileManager.getCurrentFiles();
  const breadcrumbs = fileManager.getBreadcrumbs();
  const folderTree = fileManager.getFolderTree();
  const selectedFile = fileManager.getSelectedFile();

  /**
   * Handle file upload
   */
  const handleUploadFile = useCallback(
    async (file: File) => {
      const result = await fileManager.uploadFile(file);
      if (result.success) {
        showSuccessToast(result.message);
      } else {
        showErrorToast(result.error || "Lỗi tải lên");
      }
    },
    [fileManager],
  );

  /**
   * Handle file/folder context menu actions
   */
  const handleContextMenu = useCallback(
    (fileId: string, action: string) => {
      const file = fileManager.state.files.find((f) => f.id === fileId);
      if (!file) return;

      switch (action) {
        case "view":
          if (file.type === "file" && file.thumbnailUrl) {
            window.open(file.contentBase64 || file.thumbnailUrl, "_blank");
          } else {
            fileManager.selectFile(fileId);
          }
          break;

        case "download":
          if (file.type === "file" && file.contentBase64) {
            const link = document.createElement("a");
            link.href = file.contentBase64;
            link.download = file.name + file.extension;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            showSuccessToast(`Đã tải "${file.name}${file.extension}"`);
          }
          break;

        case "rename":
          setRenameTargetId(fileId);
          setShowRenameDialog(true);
          break;

        case "delete":
          if (confirm("Bạn chắc chắn muốn xóa?")) {
            const result = fileManager.deleteItem(fileId);
            if (result.success) {
              showSuccessToast(result.message);
            } else {
              showErrorToast(result.error);
            }
          }
          break;

        case "details":
          fileManager.selectFile(fileId);
          break;
      }
    },
    [fileManager],
  );

  /**
   * Handle rename confirm
   */
  const handleRenameConfirm = useCallback(
    (newName: string) => {
      if (renameTargetId) {
        const result = fileManager.renameItem(renameTargetId, newName);
        if (result.success) {
          showSuccessToast(result.message);
        } else {
          showErrorToast(result.error);
        }
        setShowRenameDialog(false);
        setRenameTargetId(null);
      }
    },
    [fileManager, renameTargetId],
  );

  /**
   * Handle create folder confirm
   */
  const handleCreateFolderConfirm = useCallback(
    (folderName: string) => {
      const result = fileManager.createFolder(folderName);
      if (result.success) {
        showSuccessToast(result.message);
      } else {
        showErrorToast(result.error);
      }
      setShowCreateFolderDialog(false);
    },
    [fileManager],
  );

  const renameTarget = renameTargetId
    ? fileManager.state.files.find((f) => f.id === renameTargetId)
    : null;

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    // Only accept drops from OS (files), not from within web
    if (e.dataTransfer.types.includes("Files")) {
      e.preventDefault();
      e.stopPropagation();
      e.dataTransfer.dropEffect = "copy";
    }
  };

  const handleDrop = useCallback(
    async (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();

      // Only accept files from OS, not from within web
      const files = e.dataTransfer.files;
      if (files && files.length > 0) {
        for (let i = 0; i < files.length; i++) {
          await handleUploadFile(files[i]);
        }
      }
    },
    [handleUploadFile],
  );

  return (
    <div
      className="flex h-screen bg-background"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      {/* Sidebar - 20% */}
      <div className="w-1/5 min-w-64 max-w-80 flex flex-col bg-sidebar">
        <Sidebar
          folders={folderTree}
          onFolderClick={fileManager.navigateToFolder}
          onUploadFile={handleUploadFile}
          onCreateFolder={() => setShowCreateFolderDialog(true)}
          currentFolderId={fileManager.currentFolderId}
          getChildFolders={fileManager.getChildFolders}
        />
      </div>

      {/* Main Content - 60% */}
      <div className="flex-1 flex flex-col">
        {/* Header with Breadcrumbs and Info Button */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-background">
          <Breadcrumbs
            items={breadcrumbs}
            onNavigate={fileManager.navigateToFolder}
          />
          <InfoButton />
        </div>

        {/* Search & Sort */}
        <SearchBar
          searchQuery={fileManager.searchQuery}
          onSearchChange={fileManager.setSearchQuery}
          sortBy={fileManager.sortBy}
          onSortChange={fileManager.setSortBy}
        />

        {/* File Grid */}
        <div className="flex-1 overflow-y-auto">
          <FileGrid
            files={currentFiles}
            selectedFileId={fileManager.selectedFileId}
            onSelectFile={fileManager.selectFile}
            onOpenFolder={fileManager.navigateToFolder}
            onContextMenu={handleContextMenu}
          />
        </div>
      </div>

      {/* Info Panel - 20% (slide-in from right) */}
      <InfoPanel
        file={selectedFile || null}
        onClose={() => fileManager.selectFile(null)}
        onSaveNotes={fileManager.updateNotes}
        allFiles={fileManager.state.files}
      />

      {/* Dialogs */}
      {renameTarget && (
        <RenameDialog
          isOpen={showRenameDialog}
          currentName={renameTarget.name}
          extension={renameTarget.extension}
          onConfirm={handleRenameConfirm}
          onCancel={() => {
            setShowRenameDialog(false);
            setRenameTargetId(null);
          }}
        />
      )}

      <CreateFolderDialog
        isOpen={showCreateFolderDialog}
        onConfirm={handleCreateFolderConfirm}
        onCancel={() => setShowCreateFolderDialog(false)}
      />
    </div>
  );
};
