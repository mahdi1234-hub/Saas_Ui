"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Plus, MessageSquare } from "lucide-react";

interface ChatItem {
  id: string;
  title: string;
  updatedAt: string;
}

interface ChatHistoryProps {
  chats: ChatItem[];
  activeChatId: string | null;
  onSelectChat: (id: string) => void;
  onNewChat: () => void;
}

export function ChatHistory({ chats, activeChatId, onSelectChat, onNewChat }: ChatHistoryProps) {
  return (
    <div className="w-64 border-r flex flex-col bg-muted/30">
      <div className="p-3 border-b">
        <Button onClick={onNewChat} className="w-full bg-orange-500 hover:bg-orange-600 text-white" size="sm">
          <Plus className="h-4 w-4 mr-2" />
          New Chat
        </Button>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-2 space-y-1">
          {chats.length === 0 && (
            <p className="text-xs text-muted-foreground text-center py-8">
              No conversations yet. Start a new chat!
            </p>
          )}
          {chats.map((chat) => (
            <button
              key={chat.id}
              onClick={() => onSelectChat(chat.id)}
              className={cn(
                "w-full flex items-center gap-2 rounded-md px-3 py-2 text-sm text-left transition-colors",
                activeChatId === chat.id
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-accent/50"
              )}
            >
              <MessageSquare className="h-4 w-4 shrink-0" />
              <span className="truncate">{chat.title}</span>
            </button>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
