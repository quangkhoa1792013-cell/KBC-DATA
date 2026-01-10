import { useState } from "react";
import { Info, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export const InfoButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsOpen(true)}
        className="rounded-lg px-2 py-1 hover:bg-slate-100 dark:hover:bg-slate-800"
        title="Thông tin về ứng dụng"
      >
        <Info className="h-5 w-5" />
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Info className="h-5 w-5" />
              Thông tin ứng dụng
            </DialogTitle>
            <DialogClose />
          </DialogHeader>

          <div className="space-y-4 text-sm">
            {/* Application Info */}
            <div>
              <h3 className="font-semibold mb-2">📱 Ứng dụng</h3>
              <p className="text-muted-foreground">
                Kinh Bắc Data - Quản lý tệp và thư mục chuyên nghiệp
              </p>
            </div>

            {/* Version */}
            <div>
              <h3 className="font-semibold mb-2">📌 Phiên bản</h3>
              <p className="text-muted-foreground">v1.0.0</p>
            </div>

            {/* Creator */}
            <div>
              <h3 className="font-semibold mb-2">👤 Người tạo</h3>
              <p className="text-muted-foreground">Kinh Bắc Team</p>
            </div>

            {/* Purpose */}
            <div>
              <h3 className="font-semibold mb-2">🎯 Mục đích</h3>
              <p className="text-muted-foreground">
                Cung cấp giải pháp quản lý tệp tin hiệu quả với giao diện
                thân thiện, hỗ trợ tìm kiếm, sắp xếp và tổ chức tệp tin dễ
                dàng.
              </p>
            </div>

            {/* Features */}
            <div>
              <h3 className="font-semibold mb-2">✨ Tính năng chính</h3>
              <ul className="text-muted-foreground space-y-1 list-disc list-inside">
                <li>Quản lý thư mục và tệp tin</li>
                <li>Tải lên tệp tin từ máy tính</li>
                <li>Xem trước hình ảnh</li>
                <li>Tìm kiếm và sắp xếp tệp</li>
                <li>Ghi chú và mô tả tệp</li>
                <li>Hỗ trợ Dark Mode</li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="font-semibold mb-2">🤝 Hỗ trợ</h3>
              <p className="text-muted-foreground">
                Liên hệ: support@kinhbacdata.com
              </p>
            </div>

            {/* Development */}
            <div>
              <h3 className="font-semibold mb-2">🛠️ Phát triển</h3>
              <p className="text-muted-foreground">
                Xây dựng với React, TypeScript, Tailwind CSS và các công nghệ
                hiện đại
              </p>
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <Button
              onClick={() => setIsOpen(false)}
              className="flex-1"
              variant="default"
            >
              Đóng
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
