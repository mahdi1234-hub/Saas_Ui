"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, FileText, Copy } from "lucide-react";

const prompts = [
  { id: 1, name: "System Prompt v2", description: "Main system prompt for the AI assistant", version: "2.1", status: "active", tokens: 850, updatedAt: "1 day ago" },
  { id: 2, name: "Document Analysis", description: "Prompt for analyzing uploaded documents", version: "1.3", status: "active", tokens: 620, updatedAt: "3 days ago" },
  { id: 3, name: "Code Review", description: "Specialized prompt for code review tasks", version: "1.0", status: "draft", tokens: 430, updatedAt: "1 week ago" },
  { id: 4, name: "Summarization", description: "Prompt for summarizing long documents", version: "1.5", status: "active", tokens: 380, updatedAt: "2 weeks ago" },
  { id: 5, name: "Image Description", description: "Prompt for describing and analyzing images", version: "1.1", status: "active", tokens: 290, updatedAt: "1 month ago" },
];

export default function PromptsPage() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Prompts</h1>
          <p className="text-sm text-muted-foreground">Manage and version your AI prompts.</p>
        </div>
        <Button className="bg-orange-500 hover:bg-orange-600 text-white">
          <Plus className="h-4 w-4 mr-2" />
          New Prompt
        </Button>
      </div>

      <div className="grid gap-4">
        {prompts.map((prompt) => (
          <Card key={prompt.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-md bg-indigo-100 dark:bg-indigo-900/30 p-2">
                    <FileText className="h-4 w-4 text-indigo-500" />
                  </div>
                  <div>
                    <CardTitle className="text-sm font-medium">{prompt.name}</CardTitle>
                    <p className="text-xs text-muted-foreground">{prompt.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">v{prompt.version}</Badge>
                  <Badge variant={prompt.status === "active" ? "default" : "secondary"}
                    className={prompt.status === "active" ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 hover:bg-green-100" : ""}>
                    {prompt.status}
                  </Badge>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 text-sm">
                <span className="text-muted-foreground">{prompt.tokens} tokens</span>
                <span className="text-xs text-muted-foreground ml-auto">Updated {prompt.updatedAt}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
