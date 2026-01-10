// Icon mapping for different file extensions
const extensionToIconMap: Record<string, string> = {
  // Direct mappings from public/icons
  ai: "ai",
  apk: "apk",
  arch: "arch",
  avi: "avi",
  bat: "bat",
  bash: "bash",
  bin: "bin",
  bmp: "bmp",
  c: "C",
  cs: "C#",
  "c#": "C#",
  cpp: "C++",
  "c++": "C++",
  cmd: "cmd",
  conf: "conf",
  css: "css",
  csv: "csv",
  dart: "dart",
  deb: "debian",
  dll: "dll",
  doc: "doc",
  docx: "doc",
  dockerfile: "docker",
  dxf: "dxf",
  exe: "exe",
  f: "f",
  gif: "gif",
  git: "git",
  go: "go",
  gz: "gz",
  h: "h",
  heic: "heic",
  html: "html",
  ico: "ico",
  img: "img",
  ini: "ini",
  iso: "iso",
  jar: "jar",
  java: "java",
  js: "js",
  json: "json",
  jpg: "image",
  jpeg: "image",
  key: "key",
  kt: "kotlin",
  linux: "linux",
  log: "log",
  lua: "lua",
  m: "matlab",
  m4v: "mp4",
  md: "md",
  mdb: "mdb",
  mid: "mid",
  mkv: "mkv",
  mov: "mov",
  mp3: "mp3",
  mp4: "mp4",
  nodejs: "nodejs",
  o: "o",
  odp: "odp",
  ogv: "ogv",
  pdf: "pdf",
  png: "image",
  pl: "perl",
  php: "php",
  pps: "ppt",
  ppt: "ppt",
  pptx: "ppt",
  ps: "ps",
  ps1: "ps1",
  py: "py",
  pyc: "py",
  r: "R",
  rpm: "rpm",
  rb: "ruby",
  rs: "rust",
  s: "s",
  scala: "scala",
  sh: "bash",
  shell: "shell",
  sql: "sql",
  svg: "svg",
  swift: "swift",
  sys: "sys",
  tar: "tar",
  ts: "ts",
  tsx: "ts",
  tff: "tff",
  ttf: "ttf",
  txt: "txt",
  webm: "webm",
  webp: "image",
  woff: "woff",
  xsl: "xsl",
  xlsx: "xsl",
  yaml: "yaml",
  yml: "yaml",
  aff: "file",
  afm: "file",
  apkx: "apk",
  cat: "file",
  ccx: "file",
  cff: "file",
  cfn: "file",
  cgm: "file",
  cid: "file",
  efi: "file",
  emf: "file",
  fig: "file",
  hlp: "file",
  inf: "file",
  jpe: "image",
  kot: "kotlin",
  otb: "file",
  pcs: "file",
  pfa: "file",
  pfb: "file",
  potx: "ppt",
  pssx: "ppt",
  pttm: "ppt",
  ufo: "file",
  ver: "file",
  wmf: "file",
  zip: "archive-folder",
  "7z": "archive-folder",
  rar: "archive-folder",
  "tar.gz": "archive-folder",
  "tar.z": "archive-folder",
  tgz: "archive-folder",
  tiff: "image",
};

const defaultIcon = "file";
const folderIcon = "folder";
const imageIcon = "image";

export const getIconPath = (
  extension: string | undefined,
  type: "file" | "folder",
): string => {
  let iconName;

  if (type === "folder") {
    iconName = folderIcon;
  } else {
    const lowerExt = (extension || "").toLowerCase().replace(/^\./, "");

    if (!lowerExt) {
      iconName = defaultIcon;
    } else if (extensionToIconMap[lowerExt]) {
      iconName = extensionToIconMap[lowerExt];
    } else if (
      [
        "jpg",
        "jpeg",
        "png",
        "gif",
        "tiff",
        "bmp",
        "heic",
        "webp",
      ].includes(lowerExt)
    ) {
      iconName = imageIcon;
    } else {
      iconName = defaultIcon;
    }
  }

  return `/icons/${encodeURIComponent(iconName)}.png`;
};
