import { FileItem } from '@/types/fileManager';
import { FileCard } from './FileCard';

interface FileGridProps {
  files: FileItem[];
  selectedFileId: string | null;
  onSelectFile: (fileId: string) => void;
  onOpenFolder: (folderId: string) => void;
  onContextMenu: (fileId: string, action: string) => void;
}

export const FileGrid = ({
  files,
  selectedFileId,
  onSelectFile,
  onOpenFolder,
  onContextMenu,
}: FileGridProps) => {
  if (files.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-center">
        <div>
          <p className="text-muted-foreground mb-2">📁 Thư mục trống</p>
          <p className="text-sm text-muted-foreground">Kéo và thả tệp hoặc click "Tải lên"</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 p-4">
      {files.map((file) => (
        <FileCard
          key={file.id}
          file={file}
          selected={selectedFileId === file.id}
          onSelect={onSelectFile}
          onDoubleClick={(fileId) => {
            if (file.type === 'folder') {
              onOpenFolder(fileId);
            }
          }}
          onContextMenu={onContextMenu}
        />
      ))}
    </div>
  );
};
