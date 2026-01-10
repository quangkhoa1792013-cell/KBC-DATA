# 🎨 Icon Setup Guide

## Overview

The File Manager Pro now uses PNG icons for different file types instead of emojis. Icons are mapped in `client/utils/iconUtils.ts`.

## Installation Steps

### 1. Extract Icon Files

- Download the `icon.zip` file you provided
- Extract the contents to: `code/public/icons/`
- The folder structure should look like:
  ```
  code/
  ├── public/
  │   ├── icons/
  │   │   ├── file.png
  │   │   ├── folder.png
  │   │   ├── image.png
  │   │   ├── js.png
  │   │   ├── py.png
  │   │   ├── pdf.png
  │   │   └── ... (other icon files)
  │   ├── favicon.ico
  │   └── ...
  ```

### 2. Available Icon Files

The `iconUtils.ts` expects PNG files for all the following file types:

- **Code Files**: js, ts, tsx, py, java, cpp, c, php, rb, go, rs, html, css, scss, json, yaml, yml, etc.
- **Document Files**: pdf, doc, txt, md, xls, ppt, etc.
- **Media Files**: mp3, mp4, mov, avi, mkv, gif, etc.
- **Archive Files**: archive-folder (for zip, rar, 7z, tar.gz, etc.)
- **Generic Files**: file.png, folder.png, image.png
- **Folder**: folder.png (for directory icons)

### 3. Icon Naming Convention

Icons should be named exactly as they appear in `iconUtils.ts`:

- File extension maps to icon filename
- Example: `.js` → `js.png`, `.py` → `py.png`
- Use lowercase for all icon filenames

### 4. Verification

After extracting icons:

1. Reload the File Manager application
2. Icons should now appear as PNG images instead of emojis
3. Different file types should show their respective icons

## Current Implementation

### IconUtils.ts

Located at: `client/utils/iconUtils.ts`

**Main Function:**

```typescript
getIconPath(extension: string | undefined, type: 'file' | 'folder'): string
```

Returns the path to the icon PNG file for a given file extension and type.

### Used By

- **FileCard Component**: Can be updated to display icon images instead of emoji icons
- Future components that need file type icons

## If Icons Don't Display

1. **Check folder structure**: Ensure `code/public/icons/` exists
2. **Check file names**: Verify PNG files match the mapping in `iconUtils.ts`
3. **Clear cache**: Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)
4. **Check console**: Look for 404 errors in browser DevTools

## File Extension Mapping

See `client/utils/iconUtils.ts` for the complete mapping of 150+ file extensions to icon files.

## Next Steps

1. Extract and place icon files in `code/public/icons/`
2. Update FileCard component to use `getIconPath()` for displaying icons
3. Test with various file types to ensure icons display correctly
