"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { ChatContainer } from "@/components/chat/chat-container";
import { ChatHistory } from "@/components/chat/chat-history";

interface ChatItem {
  id: string;
  title: string;
  updatedAt: string;
}

export default function ChatPage() {
  const params = useParams();
  const projectId = params.projectId as string;
  const [chats, setChats] = useState<ChatItem[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);

  useEffect(() => {
    fetchChats();
  }, [projectId]);

  const fetchChats = async () => {
    try {
      const res = await fetch(`/api/chat/history?projectId=${projectId}`);
      if (res.ok) {
        const data = await res.json();
        setChats(data);
      }
    } catch (error) {
      console.error("Failed to fetch chats:", error);
    }
  };

  const handleNewChat = async () => {
    try {
      const res = await fetch("/api/chat/history", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId }),
      });
      if (res.ok) {
        const data = await res.json();
        setChats((prev) => [data, ...prev]);
        setActiveChatId(data.id);
      }
    } catch (error) {
      console.error("Failed to create chat:", error);
    }
  };

  return (
    <div className="flex h-full">
      <ChatHistory
        chats={chats}
        activeChatId={activeChatId}
        onSelectChat={setActiveChatId}
        onNewChat={handleNewChat}
      />
      <ChatContainer
        chatId={activeChatId}
        projectId={projectId}
        onChatCreated={(id) => {
          setActiveChatId(id);
          fetchChats();
        }}
      />
    </div>
  );
}
