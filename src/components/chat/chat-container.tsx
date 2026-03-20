"use client";

import { useState, useEffect, useRef } from "react";
import { ChatInput } from "@/components/chat/chat-input";
import { MessageBubble } from "@/components/chat/message-bubble";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  model?: string;
  files?: { name: string; type: string }[];
  createdAt: string;
}

interface ChatContainerProps {
  chatId: string | null;
  projectId: string;
  onChatCreated: (id: string) => void;
}

export function ChatContainer({ chatId, projectId, onChatCreated }: ChatContainerProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatId) fetchMessages();
    else setMessages([]);
  }, [chatId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const fetchMessages = async () => {
    if (!chatId) return;
    try {
      const res = await fetch(`/api/chat/messages?chatId=${chatId}`);
      if (res.ok) {
        const data = await res.json();
        setMessages(data);
      }
    } catch (error) {
      console.error("Failed to fetch messages:", error);
    }
  };

  const handleSend = async (message: string, files: File[]) => {
    let currentChatId = chatId;

    if (!currentChatId) {
      try {
        const res = await fetch("/api/chat/history", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ projectId, title: message.substring(0, 50) || "New Chat" }),
        });
        if (res.ok) {
          const data = await res.json();
          currentChatId = data.id;
          onChatCreated(data.id);
        }
      } catch (error) {
        console.error("Failed to create chat:", error);
        return;
      }
    }

    const userMsg: Message = {
      id: `temp-${Date.now()}`,
      role: "user",
      content: message,
      files: files.map((f) => ({ name: f.name, type: f.type })),
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("message", message);
      formData.append("chatId", currentChatId || "");
      formData.append("sessionId", currentChatId || "default");
      formData.append(
        "history",
        JSON.stringify(messages.map((m) => ({ role: m.role, content: m.content })))
      );
      for (const file of files) {
        formData.append("files", file);
      }

      const res = await fetch("/api/chat", { method: "POST", body: formData });
      const data = await res.json();

      const assistantMsg: Message = {
        id: `resp-${Date.now()}`,
        role: "assistant",
        content: data.content || data.error || "Failed to generate response",
        model: data.model,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (error) {
      console.error("Chat error:", error);
      const errorMsg: Message = {
        id: `err-${Date.now()}`,
        role: "assistant",
        content: "An error occurred. Please try again.",
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-1 flex-col">
      <ScrollArea className="flex-1 p-4">
        {messages.length === 0 && !loading && (
          <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center">
            <div className="rounded-full bg-orange-100 dark:bg-orange-900/30 p-4 mb-4">
              <Bot className="h-8 w-8 text-orange-500" />
            </div>
            <h2 className="text-xl font-semibold mb-2">How can I help you today?</h2>
            <p className="text-sm text-muted-foreground max-w-md">
              Upload documents, images, or videos and ask questions. I can analyze PDFs, DOCX files,
              images, and more using multimodal AI.
            </p>
          </div>
        )}
        <div className="space-y-4 max-w-3xl mx-auto">
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
          {loading && (
            <div className="flex items-start gap-3">
              <div className="rounded-full bg-orange-100 dark:bg-orange-900/30 p-2">
                <Bot className="h-4 w-4 text-orange-500" />
              </div>
              <div className="flex items-center gap-1 pt-2">
                <div className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce" />
                <div className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce [animation-delay:0.2s]" />
                <div className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </ScrollArea>
      <ChatInput onSend={handleSend} loading={loading} />
    </div>
  );
}
