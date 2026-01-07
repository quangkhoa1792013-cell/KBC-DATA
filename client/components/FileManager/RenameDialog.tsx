import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface RenameDialogProps {
  isOpen: boolean;
  currentName: string;
  extension: string;
  onConfirm: (newName: string) => void;
  onCancel: () => void;
}

export const RenameDialog = ({
  isOpen,
  currentName,
  extension,
  onConfirm,
  onCancel,
}: RenameDialogProps) => {
  const [newName, setNewName] = useState(currentName);

  useEffect(() => {
    setNewName(currentName);
  }, [currentName, isOpen]);

  const handleConfirm = () => {
    const fullName = newName.trim() + extension;
    if (fullName.trim()) {
      onConfirm(newName.trim());
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleConfirm();
    } else if (e.key === 'Escape') {
      onCancel();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onCancel()}>
      <DialogContent asChild>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          <DialogHeader>
            <DialogTitle>Đổi tên tệp</DialogTitle>
            <DialogDescription>
              Nhập tên mới cho tệp hoặc thư mục này
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="flex items-center gap-2">
              <Input
                autoFocus
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Tên mới"
              />
              {extension && <span className="text-sm text-muted-foreground">{extension}</span>}
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={onCancel}>
              Hủy
            </Button>
            <Button onClick={handleConfirm}>Xác nhận</Button>
          </DialogFooter>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};
