/**
 * CÓ THỂ SỬA - File utilities for extraction, formatting, icon mapping
 * Có thể thêm icon/type mới cho ngôn ngữ lập trình
 */

/**
 * Auto-extract file name and extension from filename
 * @param filename - Full filename (e.g., "project_final.cpp")
 * @returns { name: "project_final", extension: ".cpp" }
 */
export const extractFileNameAndExtension = (filename: string) => {
  const lastDotIndex = filename.lastIndexOf(".");
  if (lastDotIndex === -1) {
    return { name: filename, extension: "" };
  }
  const name = filename.substring(0, lastDotIndex);
  const extension = filename.substring(lastDotIndex);
  return { name, extension };
};

/**
 * Format file size from bytes to human-readable format (B, KB, MB, GB, TB)
 * @param bytes - Size in bytes
 * @returns Formatted string (e.g., "15.4 KB", "1.2 GB")
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return "0 B";

  const units = ["B", "KB", "MB", "GB", "TB"];
  const k = 1024;
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  if (i >= units.length) {
    return (
      (bytes / Math.pow(k, units.length - 1)).toFixed(2) +
      " " +
      units[units.length - 1]
    );
  }

  const size = bytes / Math.pow(k, i);
  return size.toFixed(size >= 10 ? 1 : 2) + " " + units[i];
};

/**
 * Determine file type/category based on extension
 * @param extension - File extension (e.g., ".cpp", ".jpg", ".py")
 * @returns Detailed file type name
 */
export const getFileType = (extension: string): string => {
  const ext = extension.toLowerCase();

  // Code types - specific languages
  const codeTypes: Record<string, string> = {
    ".py": "Python",
    ".js": "JavaScript",
    ".ts": "TypeScript",
    ".tsx": "TSX (React)",
    ".jsx": "JSX (React)",
    ".cpp": "C++",
    ".c": "C",
    ".h": "C Header",
    ".java": "Java",
    ".php": "PHP",
    ".rb": "Ruby",
    ".go": "Go",
    ".rs": "Rust",
    ".html": "HTML",
    ".css": "CSS",
    ".scss": "SCSS",
    ".json": "JSON",
    ".xml": "XML",
    ".yaml": "YAML",
    ".yml": "YAML",
  };

  if (codeTypes[ext]) {
    return codeTypes[ext];
  }

  // Image types
  if (
    [".jpg", ".jpeg", ".png", ".gif", ".webp", ".bmp", ".svg", ".ico"].includes(
      ext,
    )
  ) {
    return "Image File";
  }

  // Document types
  const documentTypes: Record<string, string> = {
    ".pdf": "PDF Document",
    ".doc": "Word Document",
    ".docx": "Word Document",
    ".txt": "Text File",
    ".md": "Markdown",
    ".xls": "Excel Spreadsheet",
    ".xlsx": "Excel Spreadsheet",
    ".ppt": "PowerPoint",
    ".pptx": "PowerPoint",
  };

  if (documentTypes[ext]) {
    return documentTypes[ext];
  }

  // Video types
  if ([".mp4", ".avi", ".mov", ".mkv", ".flv", ".wmv", ".webm"].includes(ext)) {
    return "Video File";
  }

  // Audio types
  if ([".mp3", ".wav", ".flac", ".aac", ".ogg", ".wma", ".m4a"].includes(ext)) {
    return "Audio File";
  }

  // Archive types
  const archiveTypes: Record<string, string> = {
    ".zip": "ZIP Archive",
    ".rar": "RAR Archive",
    ".7z": "7Z Archive",
    ".tar": "TAR Archive",
    ".gz": "GZIP Archive",
    ".bz2": "BZIP2 Archive",
  };

  if (archiveTypes[ext]) {
    return archiveTypes[ext];
  }

  return "File";
};

/**
 * Get icon/color mapping for file type
 * @param extension - File extension
 * @returns Icon name and color code
 */
export const getFileIcon = (
  extension: string,
): { icon: string; color: string } => {
  const ext = extension.toLowerCase();

  // Code language specific icons
  const codeIcons: Record<string, { icon: string; color: string }> = {
    ".py": { icon: "🐍", color: "text-blue-500" },
    ".js": { icon: "⚡", color: "text-yellow-500" },
    ".ts": { icon: "📘", color: "text-blue-600" },
    ".tsx": { icon: "⚛️", color: "text-cyan-500" },
    ".jsx": { icon: "⚛️", color: "text-cyan-500" },
    ".cpp": { icon: "🔷", color: "text-blue-700" },
    ".c": { icon: "◾", color: "text-gray-600" },
    ".java": { icon: "☕", color: "text-red-500" },
    ".php": { icon: "🐘", color: "text-indigo-600" },
    ".rb": { icon: "💎", color: "text-red-600" },
    ".go": { icon: "🐹", color: "text-cyan-600" },
    ".rs": { icon: "🦀", color: "text-orange-600" },
    ".html": { icon: "🌐", color: "text-orange-500" },
    ".css": { icon: "🎨", color: "text-pink-500" },
    ".scss": { icon: "🎨", color: "text-pink-600" },
    ".json": { icon: "<>", color: "text-yellow-600" },
    ".xml": { icon: "📑", color: "text-orange-600" },
    ".yaml": { icon: "⚙️", color: "text-purple-600" },
    ".yml": { icon: "⚙️", color: "text-purple-600" },
  };

  if (codeIcons[ext]) {
    return codeIcons[ext];
  }

  // Image files
  if ([".jpg", ".jpeg", ".png", ".gif", ".webp", ".svg"].includes(ext)) {
    return { icon: "🖼️", color: "text-green-500" };
  }

  // Document files
  if ([".pdf"].includes(ext)) {
    return { icon: "📄", color: "text-red-600" };
  }

  if ([".doc", ".docx"].includes(ext)) {
    return { icon: "📝", color: "text-blue-500" };
  }

  if ([".txt", ".md"].includes(ext)) {
    return { icon: "📄", color: "text-gray-500" };
  }

  if ([".xls", ".xlsx"].includes(ext)) {
    return { icon: "📊", color: "text-green-600" };
  }

  // Video files
  if ([".mp4", ".avi", ".mov", ".mkv", ".webm"].includes(ext)) {
    return { icon: "🎬", color: "text-purple-500" };
  }

  // Audio files
  if ([".mp3", ".wav", ".flac", ".aac", ".ogg"].includes(ext)) {
    return { icon: "🎵", color: "text-pink-500" };
  }

  // Archive files
  const archiveIcons: Record<string, { icon: string; color: string }> = {
    ".zip": { icon: "🗜️", color: "text-orange-600" },
    ".rar": { icon: "📦", color: "text-orange-600" },
    ".7z": { icon: "📦", color: "text-orange-600" },
    ".tar": { icon: "📦", color: "text-orange-600" },
    ".gz": { icon: "🗜️", color: "text-orange-600" },
    ".bz2": { icon: "🗜️", color: "text-orange-600" },
  };

  if (archiveIcons[ext]) {
    return archiveIcons[ext];
  }

  // Default file icon
  return { icon: "📋", color: "text-gray-500" };
};

/**
 * Truncate filename to max length with ellipsis
 * @param filename - Full filename
 * @param maxLength - Maximum length (default: 25 chars)
 * @returns Truncated filename with extension preserved
 */
export const truncateFileName = (
  filename: string,
  maxLength: number = 25,
): string => {
  if (filename.length <= maxLength) {
    return filename;
  }

  const { name, extension } = extractFileNameAndExtension(filename);
  const extLength = extension.length;
  const availableLength = maxLength - extLength - 3; // 3 for "..."

  if (availableLength <= 0) {
    return filename.substring(0, maxLength) + "...";
  }

  return name.substring(0, availableLength) + "..." + extension;
};

/**
 * Check if file is an image type
 * @param extension - File extension
 * @returns true if image file
 */
export const isImageFile = (extension: string): boolean => {
  return [
    ".jpg",
    ".jpeg",
    ".png",
    ".gif",
    ".webp",
    ".bmp",
    ".svg",
    ".ico",
  ].includes(extension.toLowerCase());
};

/**
 * Generate unique ID for files/folders
 * @returns UUID-like string
 */
export const generateId = (): string => {
  return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};
