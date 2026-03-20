"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, NotebookPen } from "lucide-react";

const annotations = [
  { id: 1, text: "Response was too verbose and missed the key point", trace: "trace-001", rating: "negative", annotator: "admin@example.com", createdAt: "1 hour ago" },
  { id: 2, text: "Excellent analysis of the uploaded PDF document", trace: "trace-002", rating: "positive", annotator: "user@example.com", createdAt: "2 hours ago" },
  { id: 3, text: "Hallucinated a statistic that wasn't in the source", trace: "trace-003", rating: "negative", annotator: "admin@example.com", createdAt: "3 hours ago" },
  { id: 4, text: "Good follow-up question handling", trace: "trace-004", rating: "positive", annotator: "dev@example.com", createdAt: "5 hours ago" },
  { id: 5, text: "Correctly identified key entities in the image", trace: "trace-005", rating: "positive", annotator: "user@example.com", createdAt: "1 day ago" },
];

export default function AnnotationsPage() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Annotations</h1>
          <p className="text-sm text-muted-foreground">Review and annotate AI responses for quality improvement.</p>
        </div>
        <Button className="bg-orange-500 hover:bg-orange-600 text-white">
          <Plus className="h-4 w-4 mr-2" />
          New Annotation
        </Button>
      </div>

      <div className="grid gap-4">
        {annotations.map((annotation) => (
          <Card key={annotation.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`rounded-md p-2 ${annotation.rating === "positive" ? "bg-green-100 dark:bg-green-900/30" : "bg-red-100 dark:bg-red-900/30"}`}>
                    <NotebookPen className={`h-4 w-4 ${annotation.rating === "positive" ? "text-green-500" : "text-red-500"}`} />
                  </div>
                  <div>
                    <CardTitle className="text-sm font-medium">{annotation.text}</CardTitle>
                    <p className="text-xs text-muted-foreground">Trace: {annotation.trace} &middot; By: {annotation.annotator}</p>
                  </div>
                </div>
                <Badge variant={annotation.rating === "positive" ? "default" : "destructive"}
                  className={annotation.rating === "positive" ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 hover:bg-green-100" : ""}>
                  {annotation.rating}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">{annotation.createdAt}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
