/**
 * File Manager Type Definitions
 */

export interface FileItem {
  id: string;
  parentId: string | null; // null = root
  name: string;
  type: 'file' | 'folder';
  extension: string; // empty string for folders
  size: number; // bytes
  mimeType: string; // empty string for folders
  createdAt: number; // timestamp
  modifiedAt: number; // timestamp
  content?: ArrayBuffer; // base64 string for small files, actual ArrayBuffer for large
  contentBase64?: string; // base64 for image thumbnails and storage
  notes: string;
  thumbnailUrl?: string; // base64 image URL for preview
}

export interface FileManagerState {
  files: FileItem[];
  currentFolderId: string | null; // null = root
  selectedFileId: string | null;
  searchQuery: string;
  sortBy: 'name' | 'date' | 'size';
  sortOrder: 'asc' | 'desc';
}

export interface BreadcrumbItem {
  id: string | null;
  name: string;
}
