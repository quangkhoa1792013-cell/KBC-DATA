# 📁 File Manager Pro - Vietnamese Edition

Ứng dụng quản lý tệp tin (File Manager) hiện đại được xây dựng bằng React, Tailwind CSS, Vite, và TypeScript.

---

## 🎯 Những Tính Năng Đã Hoàn Thành

✅ **3-Column Layout**

- Sidebar IDE Tree View (20%) - Quản lý cấu trúc thư mục
- Main Content Area (60%) - Hiển thị file/folder dạng grid
- Info Panel (20%) - Xem chi tiết file/folder (slide-in từ phải)

✅ **File Upload & Management**

- Tải file lên bằng nút "Tải lên tệp"
- **Kéo & Thả file** từ máy tính vào ứng dụng (OS → Web)
- **Auto-extract**: Tự động bóc tách tên file, đuôi, dung lượng
- Hiển thị **type file chính xác**: C++, Python, Java, etc.

✅ **Folder Management**

- Tạo thư mục mới (+ Thư mục mới)
- Click **1 cái** để mở thư mục
- IDE-style Tree View với đường kẻ hướng dẫn (guidelines)
- Hiển thị thống kê thư mục (số file + tổng dung lượng)

✅ **File Cards & Icons**

- Grid responsive (2-5 cột tùy kích thước màn hình)
- **Icon ngôn ngữ**: C++ (🔷), Python (🐍), JavaScript (⚡), etc.
- **Thumbnail ảnh thực** cho file hình ảnh
- Nền sáng để nhìn rõ file
- Hiển thị type file dưới tên

✅ **Search & Sort**

- Tìm kiếm tệp theo tên (real-time)
- Sắp xếp theo: Tên, Ngày sửa đổi, Kích thước
- Sắp xếp tăng/giảm dần

✅ **File Operations (3-dot Menu)**

- **Xem**: Mở ảnh full-size hoặc xem thông tin
- **Tải về**: Download file về máy
- **Đổi tên**: Đổi tên file/folder (dialog modal)
- **Chi tiết**: Mở Info Panel bên phải
- **Xóa**: Xóa file/folder (với confirm)

✅ **Info Panel (Details)**

- Xem thông tin file: Tên, Type, Kích thước, Ngày sửa đổi
- Xem preview ảnh (thumbnail)
- **Ghi chú**: Thêm/sửa ghi chú về file
- **Nút nổi bật** (💛 Highlight): Làm nổi bật ghi chú với nền vàng
- Thống kê thư mục: Số file, thư mục, tổng dung lượng

✅ **Tooltips & Hover Effects**

- Hover file có ghi chú → Hiển thị tooltip
- Nếu quá dài → "... Nhấn Chi tiết để xem hết"
- Framer Motion hover effects (card scale up)

✅ **Data Persistence**

- Lưu **toàn bộ dữ liệu** vào **localStorage**
- Dữ liệu tồn tại giữa các lần tải lại trang
- Auto-sync khi thêm/sửa/xóa file

✅ **Dark/Light Mode**

- Hỗ trợ cả chế độ tối & sáng
- Màu sắc: Slate/Zinc palette
- Transition mượt mà

✅ **Internationalization**

- **100% Tiếng Việt**: UI, nút, thông báo, placeholder
- Tên file, folder, type, menu - toàn tiếng Việt

---

## 📂 Cấu Trúc File & Thư Mục (Toàn Bộ)

```
code/
│
├── 📄 AGENTS.md                         [KHÔNG SỬA] - Project guidelines
├── 📄 README.md                         [TÀI LIỆU - KHÔNG SỬA] - This file
├── 📄 components.json                   [KHÔNG SỬA] - shadcn config
├── 📄 index.html                        [KHÔNG SỬA] - Main HTML entry
├── 📄 netlify.toml                      [KHÔNG SỬA] - Netlify config
├── 📄 package.json                      [KHÔNG SỬA] - Dependencies list
├── 📄 pnpm-lock.yaml                    [KHÔNG SỬA] - Dependency lock file
├── 📄 postcss.config.js                 [KHÔNG SỬA] - PostCSS config
├── 📄 tailwind.config.ts                [CÓ THỂ SỬA] - Tailwind theme config
├── 📄 tsconfig.json                     [KHÔNG SỬA] - TypeScript config
├── 📄 vite.config.server.ts             [KHÔNG SỬA] - Vite server config
├── 📄 vite.config.ts                    [KHÔNG SỬA] - Vite client config
│
├── 📁 client/                           [CÓ THỂ SỬA - Main frontend code]
│   ├── 📄 App.tsx                       [KHÔNG SỬA] - React Router setup
│   ├── 📄 global.css                    [CÓ THỂ SỬA] - Global styles & theme
│   ├── 📄 vite-env.d.ts                 [KHÔNG SỬA] - Vite type definitions
│   │
│   ├── 📁 components/                   [UI Components]
│   │   ├── 📁 FileManager/              [File Manager specific - CÓ THỂ SỬA]
│   │   │   ├── 📄 FileManager.tsx       [CÓ THỂ SỬA] - Main orchestrator
│   │   │   ├── 📄 Sidebar.tsx           [CÓ THỂ SỬA] - IDE Tree View
│   │   │   ├── 📄 FileGrid.tsx          [CÓ THỂ SỬA] - Grid layout
│   │   │   ├── 📄 FileCard.tsx          [CÓ THỂ SỬA] - File card component
│   │   │   ├── 📄 InfoPanel.tsx         [CÓ THỂ SỬA] - Details drawer
│   │   │   ├── 📄 Breadcrumbs.tsx       [CÓ THỂ SỬA] - Path navigation
│   │   │   ├── 📄 SearchBar.tsx         [CÓ THỂ SỬA] - Search & sort
│   │   │   ├── 📄 FileUpload.tsx        [CÓ THỂ SỬA] - Upload button
│   │   │   ├── 📄 RenameDialog.tsx      [CÓ THỂ SỬA] - Rename modal
│   │   │   ├── 📄 CreateFolderDialog.tsx [CÓ THỂ SỬA] - Create folder modal
│   │   │   └── 📄 index.ts              [CÓ THỂ SỬA] - Export barrel
│   │   │
│   │   └── 📁 ui/                       [shadcn/ui Components - KHÔNG SỬA]
│   │       ├── 📄 accordion.tsx
│   │       ├── 📄 alert-dialog.tsx
│   │       ├── 📄 alert.tsx
│   │       ├── 📄 aspect-ratio.tsx
│   │       ├── 📄 avatar.tsx
│   │       ├── 📄 badge.tsx
│   │       ├── 📄 breadcrumb.tsx
│   │       ├── 📄 button.tsx
│   │       ├── 📄 calendar.tsx
│   │       ├── 📄 card.tsx
│   │       ├── 📄 carousel.tsx
│   │       ├── 📄 chart.tsx
│   │       ├── 📄 checkbox.tsx
│   │       ├── 📄 collapsible.tsx
│   │       ├── 📄 command.tsx
│   │       ├── 📄 context-menu.tsx
│   │       ├── 📄 dialog.tsx
│   │       ├── 📄 drawer.tsx
│   │       ├── 📄 dropdown-menu.tsx
│   │       ├── 📄 form.tsx
│   │       ├── 📄 hover-card.tsx
│   │       ├── 📄 input-otp.tsx
│   │       ├── 📄 input.tsx
│   │       ├── 📄 label.tsx
│   │       ├── 📄 menubar.tsx
│   │       ├── 📄 navigation-menu.tsx
│   │       ├── 📄 pagination.tsx
│   │       ├── 📄 popover.tsx
│   │       ├── 📄 progress.tsx
│   │       ├── 📄 radio-group.tsx
│   │       ├── 📄 resizable.tsx
│   │       ├── 📄 scroll-area.tsx
│   │       ├── 📄 select.tsx
│   │       ├── 📄 separator.tsx
│   │       ├── 📄 sheet.tsx
│   │       ├── 📄 sidebar.tsx
│   │       ├── 📄 skeleton.tsx
│   │       ├── 📄 slider.tsx
│   │       ├── 📄 sonner.tsx
│   │       ├── 📄 switch.tsx
│   │       ├── 📄 table.tsx
│   │       ├── 📄 tabs.tsx
│   │       ├── 📄 textarea.tsx
│   │       ├── 📄 toast.tsx
│   │       ├── 📄 toaster.tsx
│   │       ├── 📄 toggle-group.tsx
│   │       ├── 📄 toggle.tsx
│   │       ├── 📄 tooltip.tsx
│   │       └── 📄 use-toast.ts
│   │
│   ├── 📁 hooks/                        [React Hooks]
│   │   ├── 📄 useFileManager.ts         [CÓ THỂ SỬA] - File manager logic
│   │   ├── 📄 useLocalStorage.ts        [CÓ THỂ SỬA] - localStorage hook
│   │   ├── 📄 use-mobile.tsx            [KHÔNG SỬA]
│   │   └── 📄 use-toast.ts              [KHÔNG SỬA]
│   │
│   ├── 📁 types/                        [TypeScript Types]
│   │   └── 📄 fileManager.ts            [CÓ THỂ SỬA] - File system types
│   │
│   ├── 📁 utils/                        [Utility Functions]
│   │   ├── 📄 fileUtils.ts              [CÓ THỂ SỬA] - File operations
│   │   ├── 📄 imageUtils.ts             [CÓ THỂ SỬA] - Image handling
│   │   ├── 📄 utils.ts                  [KHÔNG SỬA] - Helper functions
│   │   └── 📄 utils.spec.ts             [KHÔNG SỬA] - Unit tests
│   │
│   ├── 📁 lib/                          [Libraries]
│   │   ├── 📄 utils.ts                  [KHÔNG SỬA]
│   │   └── 📄 utils.spec.ts             [KHÔNG SỬA]
│   │
│   └── 📁 pages/                        [Page Components]
│       ├── 📄 Index.tsx                 [CÓ THỂ SỬA] - Homepage
│       └── 📄 NotFound.tsx              [CÓ THỂ SỬA] - 404 page
│
├── 📁 server/                           [Backend - Express]
│   ├── 📄 index.ts                      [KHÔNG SỬA] - Express server entry
│   ├── 📄 node-build.ts                 [KHÔNG SỬA] - Build script
│   │
│   └── 📁 routes/                       [API Routes - KHÔNG SỬA]
│       └── 📄 demo.ts                   [KHÔNG SỬA] - Demo endpoint
│
├── 📁 shared/                           [Shared Code - Client & Server]
│   └── 📄 api.ts                        [KHÔNG SỬA] - Shared types/interfaces
│
├── 📁 public/                           [Static Assets]
│   ├── 📄 favicon.ico                   [KHÔNG SỬA]
│   ├── 📄 placeholder.svg               [KHÔNG SỬA]
│   └── 📄 robots.txt                    [KHÔNG SỬA]
│
└── 📁 netlify/                          [Netlify Functions]
    └── 📁 functions/
        └── 📄 api.ts                    [KHÔNG SỬA] - Netlify serverless
```

### **Tóm Tắt Cấu Trúc**

- **Tổng số file**: 101+ files
- **CÓ THỂ SỬA**: 18 files (Components, Hooks, Utils, Types, CSS)
- **KHÔNG SỬA**: 83+ files (shadcn/ui, config, server, etc.)

---

## 📝 Chi Tiết File - Có Thể Sửa (CÓ THỂ SỬA)

### **FileManager Components (Có thể sửa)**

#### `FileManager.tsx` - **CÓ THỂ SỬA**

- **Mục đích**: Component chính, quản lý tất cả components con
- **Tính năng**:
  - Quản lý state (useFileManager hook)
  - Handle upload file, delete, rename
  - Drag & drop từ OS vào web
  - Render Sidebar, FileGrid, InfoPanel, Dialogs
- **Có thể sửa**: Yes - Logic, styling, component flow
- **Comment**: không cần comment vì là main component

#### `Sidebar.tsx` - **CÓ THỂ SỬA**

- **Mục đích**: IDE-style Tree View hiển thị cấu trúc folder
- **Tính năng**:
  - Folder tree với expand/collapse
  - IDE guidelines (đường kẻ nối)
  - Upload button, Create folder button
  - Click folder để navigate
- **Có thể sửa**: Yes - Styling, tree logic, expand behavior
- **Comment**: "// CÓ THỂ SỬA"

#### `FileGrid.tsx` - **CÓ THỂ SỬA**

- **Mục đích**: Hiển thị file/folder dạng grid responsive
- **Tính năng**:
  - Grid layout (2-5 cột)
  - Render FileCard cho mỗi file
  - Empty state message
- **Có thể sửa**: Yes - Grid columns, styling
- **Comment**: "// CÓ THỂ SỬA"

#### `FileCard.tsx` - **CÓ THỂ SỬA**

- **Mục đích**: Thẻ file/folder đơn lẻ
- **Tính năng**:
  - Hiển thị icon/thumbnail
  - File type label
  - Tooltip ghi chú
  - Context menu (3-dot)
  - Hover effects (Framer Motion)
- **Có thể sửa**: Yes - Icons, styling, tooltip logic
- **Comment**: "// CÓ THỂ SỬA"

#### `InfoPanel.tsx` - **CÓ THỂ SỬA**

- **Mục đích**: Drawer slide-in từ phải hiển thị chi tiết file
- **Tính năng**:
  - Preview ảnh
  - Metadata: name, size, type, date
  - Ghi chú (editable)
  - Highlight button (làm vàng)
  - Thống kê thư mục
- **Có thể sửa**: Yes - Content, styling, button actions
- **Comment**: "// CÓ THỂ SỬA"

#### `Breadcrumbs.tsx` - **CÓ THỂ SỬA**

- **Mục đích**: Hiển thị đường dẫn hiện tại (Home > Folder1 > Folder2)
- **Tính năng**:
  - Click segment để navigate
  - Home icon
- **Có thể sửa**: Yes - Styling, logic
- **Comment**: "// CÓ THỂ SỬA"

#### `SearchBar.tsx` - **CÓ THỂ SỬA**

- **Mục đích**: Tìm kiếm & sắp xếp file
- **Tính năng**:
  - Input search real-time
  - Sort dropdown
- **Có thể sửa**: Yes - Styling, filter logic
- **Comment**: "// CÓ THỂ SỬA"

#### `FileUpload.tsx` - **CÓ THỂ SỬA**

- **Mục đích**: Nút tải file lên
- **Tính năng**:
  - Hidden file input
  - Handle multiple files
- **Có thể sửa**: Yes - Styling, validation
- **Comment**: "// CÓ THỂ SỬA"

#### `RenameDialog.tsx` - **CÓ THỂ SỬA**

- **Mục đích**: Dialog modal đổi tên file/folder
- **Tính năng**:
  - Input field pre-filled
  - Validate name
  - Framer Motion animation
- **Có thể sửa**: Yes - Styling, validation logic
- **Comment**: "// CÓ THỂ SỬA"

#### `CreateFolderDialog.tsx` - **CÓ THỂ SỬA**

- **Mục đích**: Dialog tạo thư mục mới
- **Tính năng**:
  - Input folder name
  - Framer Motion animation
- **Có thể sửa**: Yes - Styling, validation
- **Comment**: "// CÓ THỂ SỬA"

### **Hooks (Có thể sửa)**

#### `useFileManager.ts` - **CÓ THỂ SỬA**

- **Mục đích**: State management toàn bộ file manager
- **Logic**:
  - Upload, create, delete, rename, select
  - Get breadcrumbs, folder tree, child folders
  - Search, sort, filter
  - localStorage sync
- **Có thể sửa**: Yes - Tất cả logic
- **Comment**: "// CÓ THỂ SỬA - Main state hook"

#### `useLocalStorage.ts` - **CÓ THỂ SỬA**

- **Mục đích**: Custom hook để đọc/ghi localStorage
- **Tính năng**:
  - Type-safe storage
  - Auto JSON stringify/parse
  - Error handling
- **Có thể sửa**: Yes - Validation, error handling
- **Comment**: "// CÓ THỂ SỬA"

### **Utils (Có thể sửa)**

#### `fileUtils.ts` - **CÓ THỂ SỬA**

- **Mục đích**: Utility functions cho file operations
- **Functions**:
  - `extractFileNameAndExtension()` - Bóc tách tên & đuôi
  - `formatFileSize()` - Format dung lượng (B → TB)
  - `getFileType()` - Xác định loại file (Python, C++, etc.)
  - `getFileIcon()` - Lấy icon & color cho file
  - `truncateFileName()` - Cắt tên file dài
  - `isImageFile()` - Kiểm tra ảnh
  - `generateId()` - Tạo ID unique
- **Có thể sửa**: Yes - Thêm loại file mới, đổi icon
- **Comment**: "// CÓ THỂ SỬA"

#### `imageUtils.ts` - **CÓ THỂ SỬA**

- **Mục đích**: Xử lý ảnh
- **Functions**:
  - `isImageFile()` - Kiểm tra file ảnh
  - `createImagePreview()` - Tạo thumbnail
  - `createImageDataUrl()` - Tạo full-res data URL
- **Có thể sửa**: Yes - Compression, preview logic
- **Comment**: "// CÓ THỬA"

### **Types (Có thể sửa)**

#### `fileManager.ts` - **CÓ THỂ SỬA**

- **Mục đích**: TypeScript interface definitions
- **Interfaces**:
  - `FileItem` - Structure của mỗi file/folder
  - `FileManagerState` - Global state shape
  - `BreadcrumbItem` - Breadcrumb data
- **Có thể sửa**: Yes - Thêm field mới, thay đổi structure
- **Comment**: "// CÓ THỂ SỬA"

### **CSS & Config (Có thể sửa)**

#### `global.css` - **CÓ THỂ SỬA**

- **Mục đích**: Tailwind CSS theme & global styles
- **Có thể sửa**: Yes - Colors, theme, fonts
- **Comment**: "/_ CÓ THỂ SỬA _/"

#### `tailwind.config.ts` - **CÓ THỂ SỬA**

- **Mục đích**: Tailwind configuration
- **Có thể sửa**: Yes - Extend theme, add custom classes
- **Comment**: "// CÓ THỤ SỬA"

### **Pages (Có thể sửa)**

#### `Index.tsx` - **CÓ THỂ SỬA**

- **Mục đích**: Homepage - Render FileManager
- **Có thể sửa**: Yes - Layout, add more UI
- **Comment**: "// CÓ THỂ SỬA"

---

## 🚫 Chi Tiết File - KHÔNG SỬA

### **shadcn/ui Components** (`components/ui/`)

```
button.tsx
dialog.tsx
dropdown-menu.tsx
input.tsx
textarea.tsx
select.tsx
toast.tsx
sonner.tsx
... (tất cả UI components)
```

⚠️ **KHÔNG SỬA** - Đây là thư viện shadcn/ui, không nên thay đổi

### **Server Files** (`server/`)

```
index.ts
node-build.mjs
routes/
```

⚠️ **KHÔNG SỬA** - Express server backend

### **Core Config Files**

```
tsconfig.json        - TypeScript config
vite.config.ts       - Vite build config
vite.config.server.ts - Server vite config
package.json         - Dependencies
pnpm-lock.yaml       - Lock file
postcss.config.js    - PostCSS config
```

⚠️ **KHÔNG SỬA** - Build configuration

### **Router & Shared**

```
App.tsx              - React Router setup
shared/api.ts        - Shared types
```

⚠️ **KHÔNG SỬA** - Core infrastructure

---

## 🎯 Hướng Dẫn Chỉnh Sửa

### ✅ Những thứ **CÓ THỂ SỬA**

- Thêm icon mới cho file type
- Thay đổi màu sắc, styling
- Thêm tính năng mới (column, filter, etc.)
- Sửa logic, algorithm
- Thêm field vào FileItem interface
- Thay đổi tooltip, message tiếng Việt

### ❌ **KHÔNG NÊN SỬA**

- `components/ui/` - dùng shadcn components đã có
- Server files - chỉ dùng frontend
- Build config - vite, typescript
- Package.json - dependencies đã fixed
- App.tsx Router - routing đã setup

---

## 📦 Dependencies Chính

```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "react-router-dom": "^6.30.1",
  "tailwindcss": "^3.4.17",
  "framer-motion": "^12.23.12",
  "lucide-react": "^0.539.0",
  "@radix-ui/react-*": "latest",
  "sonner": "^1.7.4",
  "vite": "^7.1.2",
  "typescript": "^5.9.2"
}
```

---

## 🚀 Cách Chạy & Deploy

### **Development**

```bash
pnpm dev
```

### **Build**

```bash
pnpm build
```

### **Start Production**

```bash
pnpm start
```

---

## 📋 Cheat Sheet - File Nào Để Sửa Gì

| Yêu cầu                | File                                   |
| ---------------------- | -------------------------------------- |
| Thêm icon ngôn ngữ mới | `fileUtils.ts`                         |
| Thay đổi màu sidebar   | `global.css`, `Sidebar.tsx`            |
| Sửa logic upload       | `useFileManager.ts`, `FileManager.tsx` |
| Thêm tooltip mới       | `FileCard.tsx`                         |
| Đổi text tiếng Việt    | Tất cả FileManager components          |
| Thay sort logic        | `useFileManager.ts`, `SearchBar.tsx`   |
| Thêm info panel field  | `InfoPanel.tsx`, `fileManager.ts` type |
| Thay grid columns      | `FileGrid.tsx`                         |

---

## ✨ Tổng Kết

**File Manager Pro** là một ứng dụng web quản lý file hoàn chỉnh với:

- ✅ 18 files components & hooks được tạo
- ✅ 100% tiếng Việt
- ✅ localStorage persistence
- ✅ Responsive design
- ✅ Drag & drop (OS → Web)
- ✅ Dark/Light mode
- ✅ File icons & thumbnails
- ✅ Context menu operations

**Bắt đầu sửa**: Tham khảo danh sách file "Có thể sửa" ở trên!

---

_Last Updated: 2024_
_Made with ❤️ for Vietnamese users_
