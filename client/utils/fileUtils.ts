/**
 * Auto-extract file name and extension from filename
 * @param filename - Full filename (e.g., "project_final.cpp")
 * @returns { name: "project_final", extension: ".cpp" }
 */
export const extractFileNameAndExtension = (filename: string) => {
  const lastDotIndex = filename.lastIndexOf('.');
  if (lastDotIndex === -1) {
    return { name: filename, extension: '' };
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
  if (bytes === 0) return '0 B';

  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  const k = 1024;
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  if (i >= units.length) {
    return (bytes / Math.pow(k, units.length - 1)).toFixed(2) + ' ' + units[units.length - 1];
  }

  const size = bytes / Math.pow(k, i);
  return size.toFixed(size >= 10 ? 1 : 2) + ' ' + units[i];
};

/**
 * Determine file type/category based on extension
 * @param extension - File extension (e.g., ".cpp", ".jpg", ".py")
 * @returns File type category
 */
export const getFileType = (extension: string): string => {
  const ext = extension.toLowerCase();

  // Image types
  if (['.jpg', '.jpeg', '.png', '.gif', '.webp', '.bmp', '.svg', '.ico'].includes(ext)) {
    return 'Image';
  }

  // Code types
  if (['.py', '.js', '.ts', '.tsx', '.jsx', '.cpp', '.c', '.h', '.java', '.php', '.rb', '.go', '.rust', '.rs', '.html', '.css', '.scss', '.json', '.xml', '.yaml', '.yml'].includes(ext)) {
    return 'Code';
  }

  // Document types
  if (['.pdf', '.doc', '.docx', '.txt', '.md', '.xls', '.xlsx', '.ppt', '.pptx'].includes(ext)) {
    return 'Document';
  }

  // Video types
  if (['.mp4', '.avi', '.mov', '.mkv', '.flv', '.wmv', '.webm'].includes(ext)) {
    return 'Video';
  }

  // Audio types
  if (['.mp3', '.wav', '.flac', '.aac', '.ogg', '.wma', '.m4a'].includes(ext)) {
    return 'Audio';
  }

  // Archive types
  if (['.zip', '.rar', '.7z', '.tar', '.gz', '.bz2'].includes(ext)) {
    return 'Archive';
  }

  return 'File';
};

/**
 * Get icon/color mapping for file type
 * @param extension - File extension
 * @returns Icon name and color code
 */
export const getFileIcon = (extension: string): { icon: string; color: string } => {
  const ext = extension.toLowerCase();

  // Code language specific icons
  const codeIcons: Record<string, { icon: string; color: string }> = {
    '.py': { icon: '🐍', color: 'text-blue-500' },
    '.js': { icon: '⚙️', color: 'text-yellow-500' },
    '.ts': { icon: '📘', color: 'text-blue-600' },
    '.tsx': { icon: '⚛️', color: 'text-cyan-500' },
    '.jsx': { icon: '⚛️', color: 'text-cyan-500' },
    '.cpp': { icon: '⬜', color: 'text-blue-700' },
    '.c': { icon: '©️', color: 'text-gray-600' },
    '.java': { icon: '☕', color: 'text-red-500' },
    '.php': { icon: '🐘', color: 'text-indigo-600' },
    '.html': { icon: '🌐', color: 'text-orange-500' },
    '.css': { icon: '🎨', color: 'text-pink-500' },
    '.json': { icon: '{}', color: 'text-yellow-600' },
  };

  if (codeIcons[ext]) {
    return codeIcons[ext];
  }

  // Image files
  if (['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'].includes(ext)) {
    return { icon: '🖼️', color: 'text-green-500' };
  }

  // Document files
  if (['.pdf'].includes(ext)) {
    return { icon: '📄', color: 'text-red-600' };
  }

  if (['.doc', '.docx'].includes(ext)) {
    return { icon: '📝', color: 'text-blue-500' };
  }

  if (['.xls', '.xlsx'].includes(ext)) {
    return { icon: '📊', color: 'text-green-600' };
  }

  // Video files
  if (['.mp4', '.avi', '.mov', '.mkv', '.webm'].includes(ext)) {
    return { icon: '🎬', color: 'text-purple-500' };
  }

  // Audio files
  if (['.mp3', '.wav', '.flac', '.aac'].includes(ext)) {
    return { icon: '🎵', color: 'text-pink-500' };
  }

  // Archive files
  if (['.zip', '.rar', '.7z', '.tar', '.gz'].includes(ext)) {
    return { icon: '📦', color: 'text-orange-600' };
  }

  // Default file icon
  return { icon: '📋', color: 'text-gray-500' };
};

/**
 * Truncate filename to max length with ellipsis
 * @param filename - Full filename
 * @param maxLength - Maximum length (default: 25 chars)
 * @returns Truncated filename with extension preserved
 */
export const truncateFileName = (filename: string, maxLength: number = 25): string => {
  if (filename.length <= maxLength) {
    return filename;
  }

  const { name, extension } = extractFileNameAndExtension(filename);
  const extLength = extension.length;
  const availableLength = maxLength - extLength - 3; // 3 for "..."

  if (availableLength <= 0) {
    return filename.substring(0, maxLength) + '...';
  }

  return name.substring(0, availableLength) + '...' + extension;
};

/**
 * Check if file is an image type
 * @param extension - File extension
 * @returns true if image file
 */
export const isImageFile = (extension: string): boolean => {
  return ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.bmp', '.svg', '.ico'].includes(
    extension.toLowerCase()
  );
};

/**
 * Generate unique ID for files/folders
 * @returns UUID-like string
 */
export const generateId = (): string => {
  return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};
