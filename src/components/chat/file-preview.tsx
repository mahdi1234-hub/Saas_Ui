"use client";

import { FileText, Image, Film, File } from "lucide-react";

interface FilePreviewProps {
  name: string;
  type: string;
}

export function FilePreview({ name, type }: FilePreviewProps) {
  const getIconAndColor = () => {
    if (type === "pdf" || name.endsWith(".pdf")) return { icon: FileText, color: "text-red-500 bg-red-50 dark:bg-red-950" };
    if (type === "docx" || name.endsWith(".docx") || name.endsWith(".doc")) return { icon: FileText, color: "text-blue-500 bg-blue-50 dark:bg-blue-950" };
    if (type === "image" || type.startsWith("image/")) return { icon: Image, color: "text-green-500 bg-green-50 dark:bg-green-950" };
    if (type === "video" || type.startsWith("video/")) return { icon: Film, color: "text-purple-500 bg-purple-50 dark:bg-purple-950" };
    return { icon: File, color: "text-gray-500 bg-gray-50 dark:bg-gray-950" };
  };

  const { icon: Icon, color } = getIconAndColor();

  return (
    <div className="flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-xs">
      <div className={`rounded p-1 ${color}`}>
        <Icon className="h-3.5 w-3.5" />
      </div>
      <span className="max-w-24 truncate">{name}</span>
    </div>
  );
}
