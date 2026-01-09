/**
 * CÓ THỂ SỬA - Main file manager hook with state management
 * Logic cho tất cả file operations: upload, delete, rename, search, sort
 * Tự do sửa: state management, logic, algorithm
 */
import { useState, useCallback, useEffect } from "react";
import {
  FileItem,
  FileManagerState,
  BreadcrumbItem,
} from "@/types/fileManager";
import { useLocalStorage } from "./useLocalStorage";
import {
  extractFileNameAndExtension,
  formatFileSize,
  generateId,
} from "@/utils/fileUtils";
import { createImagePreview } from "@/utils/imageUtils";

const STORAGE_KEY = "fileManager_data";

const initialState: FileManagerState = {
  files: [],
  currentFolderId: null,
  selectedFileId: null,
  searchQuery: "",
  sortBy: "name",
  sortOrder: "asc",
};

export const useFileManager = () => {
  const [state, setState] = useLocalStorage<FileManagerState>(
    STORAGE_KEY,
    initialState,
  );

  // Initialize with sample folder if empty
  useEffect(() => {
    if (state.files.length === 0) {
      const sampleFolder: FileItem = {
        id: generateId(),
        parentId: null,
        name: "Dự án mẫu",
        type: "folder",
        extension: "",
        size: 0,
        mimeType: "",
        createdAt: Date.now(),
        modifiedAt: Date.now(),
        notes: "",
      };
      setState({ ...state, files: [sampleFolder] });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /**
   * Get all files in current directory
   */
  const getCurrentFiles = useCallback((): FileItem[] => {
    let files = state.files.filter((f) => f.parentId === state.currentFolderId);

    // Apply search filter
    if (state.searchQuery) {
      files = files.filter((f) =>
        f.name.toLowerCase().includes(state.searchQuery.toLowerCase()),
      );
    }

    // Apply sorting
    const sorted = [...files].sort((a, b) => {
      let comparison = 0;
      switch (state.sortBy) {
        case "name":
          comparison = a.name.localeCompare(b.name);
          break;
        case "date":
          comparison = a.modifiedAt - b.modifiedAt;
          break;
        case "size":
          comparison = a.size - b.size;
          break;
      }
      return state.sortOrder === "asc" ? comparison : -comparison;
    });

    return sorted;
  }, [state]);

  /**
   * Get breadcrumb path for current location
   */
  const getBreadcrumbs = useCallback((): BreadcrumbItem[] => {
    const crumbs: BreadcrumbItem[] = [{ id: null, name: "Trang chủ" }];

    if (state.currentFolderId === null) {
      return crumbs;
    }

    const buildPath = (folderId: string): BreadcrumbItem[] => {
      const folder = state.files.find((f) => f.id === folderId);
      if (!folder) return [];

      const path: BreadcrumbItem[] = [{ id: folder.id, name: folder.name }];
      if (folder.parentId) {
        return [...buildPath(folder.parentId), ...path];
      }
      return path;
    };

    return [...crumbs, ...buildPath(state.currentFolderId)];
  }, [state.files, state.currentFolderId]);

  /**
   * Get folder tree for sidebar
   */
  const getFolderTree = useCallback((): FileItem[] => {
    return state.files.filter(
      (f) => f.type === "folder" && f.parentId === null,
    );
  }, [state.files]);

  /**
   * Get children folders for a given parent
   */
  const getChildFolders = useCallback(
    (parentId: string | null): FileItem[] => {
      return state.files.filter(
        (f) => f.type === "folder" && f.parentId === parentId,
      );
    },
    [state.files],
  );

  /**
   * Upload file(s) with auto-extraction
   */
  const uploadFile = useCallback(
    async (file: File) => {
      try {
        // Auto-extract: name and extension
        const { name, extension } = extractFileNameAndExtension(file.name);

        // Auto-detect: file size (in bytes)
        const size = file.size;

        // Auto-detect: MIME type
        const mimeType = file.type || "application/octet-stream";

        // Create file item
        const newFile: FileItem = {
          id: generateId(),
          parentId: state.currentFolderId,
          name: name || "Unnamed",
          type: "file",
          extension,
          size,
          mimeType,
          createdAt: Date.now(),
          modifiedAt: Date.now(),
          notes: "",
        };

        // Handle image files: create thumbnail
        if (file.type.startsWith("image/")) {
          const thumbnailUrl = await createImagePreview(file, 140, 140);
          newFile.thumbnailUrl = thumbnailUrl;

          // Also store full resolution for viewing
          const fullUrl = await createImagePreview(file, 1200, 1200);
          newFile.contentBase64 = fullUrl;
        }

        // Update state
        const newFiles = [...state.files, newFile];
        setState({ ...state, files: newFiles });

        return {
          success: true,
          file: newFile,
          sizeFormatted: formatFileSize(size),
          message: `Tệp "${name}${extension}" (${formatFileSize(size)}) đã được tải lên thành công`,
        };
      } catch (error) {
        console.error("Upload error:", error);
        return {
          success: false,
          error: "Lỗi khi tải tệp lên",
        };
      }
    },
    [state, setState],
  );

  /**
   * Create new folder
   */
  const createFolder = useCallback(
    (name: string) => {
      if (!name.trim())
        return { success: false, error: "Tên thư mục không được để trống" };

      // Check for duplicates
      const exists = state.files.some(
        (f) =>
          f.type === "folder" &&
          f.parentId === state.currentFolderId &&
          f.name === name,
      );
      if (exists) {
        return { success: false, error: "Thư mục này đã tồn tại" };
      }

      const newFolder: FileItem = {
        id: generateId(),
        parentId: state.currentFolderId,
        name,
        type: "folder",
        extension: "",
        size: 0,
        mimeType: "",
        createdAt: Date.now(),
        modifiedAt: Date.now(),
        notes: "",
      };

      const newFiles = [...state.files, newFolder];
      setState({ ...state, files: newFiles });

      return {
        success: true,
        folder: newFolder,
        message: `Thư mục "${name}" đã được tạo`,
      };
    },
    [state, setState],
  );

  /**
   * Navigate to folder
   */
  const navigateToFolder = useCallback(
    (folderId: string | null) => {
      setState({
        ...state,
        currentFolderId: folderId,
        selectedFileId: null,
        searchQuery: "",
      });
    },
    [state, setState],
  );

  /**
   * Go back to parent folder
   */
  const goBack = useCallback(() => {
    if (state.currentFolderId === null) return;

    const currentFolder = state.files.find(
      (f) => f.id === state.currentFolderId,
    );
    if (currentFolder) {
      navigateToFolder(currentFolder.parentId);
    }
  }, [state.files, state.currentFolderId, navigateToFolder]);

  /**
   * Select file (for info panel)
   */
  const selectFile = useCallback(
    (fileId: string | null) => {
      setState({ ...state, selectedFileId: fileId });
    },
    [state, setState],
  );

  /**
   * Rename file/folder
   */
  const renameItem = useCallback(
    (itemId: string, newName: string) => {
      if (!newName.trim()) {
        return { success: false, error: "Tên không được để trống" };
      }

      const item = state.files.find((f) => f.id === itemId);
      if (!item) {
        return { success: false, error: "Không tìm thấy tệp/thư mục" };
      }

      // Check for duplicate names
      const isDuplicate = state.files.some(
        (f) =>
          f.id !== itemId &&
          f.parentId === item.parentId &&
          f.name === newName &&
          f.type === item.type,
      );
      if (isDuplicate) {
        return { success: false, error: "Tên này đã tồn tại" };
      }

      const oldName = item.name;
      const updatedFiles = state.files.map((f) =>
        f.id === itemId ? { ...f, name: newName, modifiedAt: Date.now() } : f,
      );

      setState({ ...state, files: updatedFiles });
      return {
        success: true,
        message: `"${oldName}" đã được đổi tên thành "${newName}"`,
      };
    },
    [state, setState],
  );

  /**
   * Delete file/folder (recursive for folders)
   */
  const deleteItem = useCallback(
    (itemId: string) => {
      const item = state.files.find((f) => f.id === itemId);
      if (!item) {
        return { success: false, error: "Không tìm thấy tệp/thư mục" };
      }

      const itemName = item.name;

      // Recursive delete for folders
      const getDescendantIds = (parentId: string): string[] => {
        const children = state.files.filter((f) => f.parentId === parentId);
        let descendants = children.map((c) => c.id);
        children.forEach((child) => {
          if (child.type === "folder") {
            descendants = [...descendants, ...getDescendantIds(child.id)];
          }
        });
        return descendants;
      };

      const idsToDelete = [itemId];
      if (item.type === "folder") {
        idsToDelete.push(...getDescendantIds(itemId));
      }

      // Create new state object
      const updatedFiles = state.files.filter(
        (f) => !idsToDelete.includes(f.id),
      );

      const newSelectedFileId = idsToDelete.includes(state.selectedFileId || "")
        ? null
        : state.selectedFileId;

      const newState = {
        ...state,
        files: updatedFiles,
        selectedFileId: newSelectedFileId,
      };

      // Update state
      setState(newState);

      return { success: true, message: `"${itemName}" đã bị xóa` };
    },
    [state, setState],
  );

  /**
   * Update file notes
   */
  const updateNotes = useCallback(
    (fileId: string, notes: string) => {
      const updatedFiles = state.files.map((f) =>
        f.id === fileId ? { ...f, notes, modifiedAt: Date.now() } : f,
      );
      setState({ ...state, files: updatedFiles });
      return { success: true, message: "Ghi chú đã được lưu" };
    },
    [state, setState],
  );

  /**
   * Update search query
   */
  const setSearchQuery = useCallback(
    (query: string) => {
      setState({ ...state, searchQuery: query });
    },
    [state, setState],
  );

  /**
   * Update sort settings
   */
  const setSortBy = useCallback(
    (sortBy: "name" | "date" | "size") => {
      setState({
        ...state,
        sortBy,
        sortOrder:
          state.sortBy === sortBy && state.sortOrder === "asc" ? "desc" : "asc",
      });
    },
    [state, setState],
  );

  /**
   * Get selected file
   */
  const getSelectedFile = useCallback((): FileItem | undefined => {
    return state.files.find((f) => f.id === state.selectedFileId);
  }, [state.files, state.selectedFileId]);

  return {
    // State
    state,
    currentFolderId: state.currentFolderId,
    selectedFileId: state.selectedFileId,
    searchQuery: state.searchQuery,
    sortBy: state.sortBy,
    sortOrder: state.sortOrder,

    // Getters
    getCurrentFiles,
    getBreadcrumbs,
    getFolderTree,
    getChildFolders,
    getSelectedFile,

    // Actions
    uploadFile,
    createFolder,
    navigateToFolder,
    goBack,
    selectFile,
    renameItem,
    deleteItem,
    updateNotes,
    setSearchQuery,
    setSortBy,
  };
};
