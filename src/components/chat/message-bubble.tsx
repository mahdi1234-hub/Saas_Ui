"use client";

import { Bot, User } from "lucide-react";
import { FilePreview } from "@/components/chat/file-preview";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  model?: string;
  files?: { name: string; type: string }[];
  createdAt: string;
}

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div className={`flex items-start gap-3 ${isUser ? "flex-row-reverse" : ""}`}>
      <div
        className={`rounded-full p-2 shrink-0 ${
          isUser
            ? "bg-primary/10 text-primary"
            : "bg-orange-100 dark:bg-orange-900/30 text-orange-500"
        }`}
      >
        {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </div>
      <div className={`flex flex-col max-w-[80%] ${isUser ? "items-end" : "items-start"}`}>
        {message.files && message.files.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-2">
            {message.files.map((file, i) => (
              <FilePreview key={i} name={file.name} type={file.type} />
            ))}
          </div>
        )}
        <div
          className={`rounded-lg px-4 py-2.5 text-sm whitespace-pre-wrap ${
            isUser
              ? "bg-primary text-primary-foreground"
              : "bg-muted"
          }`}
        >
          {message.content}
        </div>
        <div className="flex items-center gap-2 mt-1">
          {message.model && (
            <span className="text-[10px] text-muted-foreground">{message.model}</span>
          )}
          <span className="text-[10px] text-muted-foreground">
            {new Date(message.createdAt).toLocaleTimeString()}
          </span>
        </div>
      </div>
    </div>
  );
}
