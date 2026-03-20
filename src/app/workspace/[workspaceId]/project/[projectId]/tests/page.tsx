"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, CheckCircle2, XCircle, Clock } from "lucide-react";

const tests = [
  { id: 1, name: "Response Quality", description: "Validates AI response quality against benchmarks", status: "passed", lastRun: "10 min ago", score: 94 },
  { id: 2, name: "Latency Check", description: "Ensures response time is within acceptable limits", status: "passed", lastRun: "10 min ago", score: 98 },
  { id: 3, name: "Hallucination Detection", description: "Tests for factual accuracy and hallucinations", status: "failed", lastRun: "10 min ago", score: 72 },
  { id: 4, name: "Context Retention", description: "Validates multi-turn conversation context", status: "passed", lastRun: "1 hour ago", score: 89 },
  { id: 5, name: "Edge Cases", description: "Tests handling of edge cases and unusual inputs", status: "pending", lastRun: "Never", score: 0 },
];

export default function TestsPage() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Tests</h1>
          <p className="text-sm text-muted-foreground">Run and manage AI evaluation tests.</p>
        </div>
        <Button className="bg-orange-500 hover:bg-orange-600 text-white">
          <Plus className="h-4 w-4 mr-2" />
          New Test
        </Button>
      </div>

      <div className="grid gap-4">
        {tests.map((test) => (
          <Card key={test.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`rounded-md p-2 ${
                    test.status === "passed" ? "bg-green-100 dark:bg-green-900/30" :
                    test.status === "failed" ? "bg-red-100 dark:bg-red-900/30" : "bg-gray-100 dark:bg-gray-900/30"
                  }`}>
                    {test.status === "passed" && <CheckCircle2 className="h-4 w-4 text-green-500" />}
                    {test.status === "failed" && <XCircle className="h-4 w-4 text-red-500" />}
                    {test.status === "pending" && <Clock className="h-4 w-4 text-gray-500" />}
                  </div>
                  <div>
                    <CardTitle className="text-sm font-medium">{test.name}</CardTitle>
                    <p className="text-xs text-muted-foreground">{test.description}</p>
                  </div>
                </div>
                <Badge variant={test.status === "passed" ? "default" : test.status === "failed" ? "destructive" : "secondary"}
                  className={test.status === "passed" ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 hover:bg-green-100" : ""}>
                  {test.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Last run: {test.lastRun}</span>
                {test.score > 0 && (
                  <span className={`font-medium ${test.score >= 90 ? "text-green-500" : test.score >= 80 ? "text-yellow-500" : "text-red-500"}`}>
                    Score: {test.score}%
                  </span>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
