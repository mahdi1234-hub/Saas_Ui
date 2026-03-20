"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, Users2, TrendingUp, TrendingDown, Minus } from "lucide-react";

const behaviors = [
  { id: 1, name: "User Query Pattern", description: "Detects common user query patterns and optimizes responses", status: "active", trend: "up", count: 1243 },
  { id: 2, name: "Error Recovery", description: "Automatically retries failed requests with exponential backoff", status: "active", trend: "stable", count: 89 },
  { id: 3, name: "Context Switching", description: "Handles topic changes within conversation threads", status: "inactive", trend: "down", count: 456 },
  { id: 4, name: "Document Analysis", description: "Extracts key information from uploaded documents", status: "active", trend: "up", count: 2100 },
  { id: 5, name: "Sentiment Detection", description: "Analyzes user sentiment to adjust response tone", status: "active", trend: "stable", count: 678 },
];

export default function BehaviorsPage() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Behaviors</h1>
          <p className="text-sm text-muted-foreground">Monitor and configure AI behavior patterns.</p>
        </div>
        <Button className="bg-orange-500 hover:bg-orange-600 text-white">
          <Plus className="h-4 w-4 mr-2" />
          New Behavior
        </Button>
      </div>

      <div className="grid gap-4">
        {behaviors.map((behavior) => (
          <Card key={behavior.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-md bg-orange-100 dark:bg-orange-900/30 p-2">
                    <Users2 className="h-4 w-4 text-orange-500" />
                  </div>
                  <div>
                    <CardTitle className="text-sm font-medium">{behavior.name}</CardTitle>
                    <p className="text-xs text-muted-foreground">{behavior.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={behavior.status === "active" ? "default" : "secondary"}
                    className={behavior.status === "active" ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 hover:bg-green-100" : ""}>
                    {behavior.status}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  {behavior.trend === "up" && <TrendingUp className="h-4 w-4 text-green-500" />}
                  {behavior.trend === "down" && <TrendingDown className="h-4 w-4 text-red-500" />}
                  {behavior.trend === "stable" && <Minus className="h-4 w-4 text-yellow-500" />}
                  <span className="text-muted-foreground">{behavior.count.toLocaleString()} triggers</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
