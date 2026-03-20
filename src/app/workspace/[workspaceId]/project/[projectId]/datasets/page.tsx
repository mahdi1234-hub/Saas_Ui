"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, Database, MoreHorizontal } from "lucide-react";

const datasets = [
  { id: 1, name: "Training Data v1", description: "Initial training dataset for chat model", entries: 5420, status: "ready", updatedAt: "2 days ago" },
  { id: 2, name: "Evaluation Set", description: "Golden evaluation dataset for quality metrics", entries: 1200, status: "ready", updatedAt: "5 days ago" },
  { id: 3, name: "Fine-tuning Data", description: "Domain-specific fine-tuning examples", entries: 3800, status: "processing", updatedAt: "1 hour ago" },
  { id: 4, name: "User Feedback", description: "Collected user feedback and corrections", entries: 890, status: "ready", updatedAt: "1 week ago" },
];

export default function DatasetsPage() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Datasets</h1>
          <p className="text-sm text-muted-foreground">Manage your training and evaluation datasets.</p>
        </div>
        <Button className="bg-orange-500 hover:bg-orange-600 text-white">
          <Plus className="h-4 w-4 mr-2" />
          New Dataset
        </Button>
      </div>

      <div className="grid gap-4">
        {datasets.map((dataset) => (
          <Card key={dataset.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-md bg-blue-100 dark:bg-blue-900/30 p-2">
                    <Database className="h-4 w-4 text-blue-500" />
                  </div>
                  <div>
                    <CardTitle className="text-sm font-medium">{dataset.name}</CardTitle>
                    <p className="text-xs text-muted-foreground">{dataset.description}</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 text-sm">
                <span className="text-muted-foreground">{dataset.entries.toLocaleString()} entries</span>
                <Badge variant={dataset.status === "ready" ? "default" : "secondary"}
                  className={dataset.status === "ready" ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 hover:bg-green-100" : ""}>
                  {dataset.status}
                </Badge>
                <span className="text-xs text-muted-foreground ml-auto">Updated {dataset.updatedAt}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
