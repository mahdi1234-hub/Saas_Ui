"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, Anchor } from "lucide-react";

const judges = [
  { id: 1, name: "Relevance Judge", description: "Evaluates response relevance to the query", model: "llama-4-scout", accuracy: 96, evaluations: 5420 },
  { id: 2, name: "Factuality Judge", description: "Checks responses for factual accuracy", model: "llama-4-scout", accuracy: 91, evaluations: 3200 },
  { id: 3, name: "Tone Judge", description: "Assesses appropriate tone and formality", model: "llama-4-scout", accuracy: 88, evaluations: 2100 },
  { id: 4, name: "Safety Judge", description: "Detects harmful or inappropriate content", model: "llama-4-scout", accuracy: 99, evaluations: 8900 },
  { id: 5, name: "Completeness Judge", description: "Evaluates if the response fully addresses the query", model: "llama-4-scout", accuracy: 87, evaluations: 1800 },
];

export default function JudgesPage() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Judges</h1>
          <p className="text-sm text-muted-foreground">Configure AI judges for response evaluation.</p>
        </div>
        <Button className="bg-orange-500 hover:bg-orange-600 text-white">
          <Plus className="h-4 w-4 mr-2" />
          New Judge
        </Button>
      </div>

      <div className="grid gap-4">
        {judges.map((judge) => (
          <Card key={judge.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-md bg-purple-100 dark:bg-purple-900/30 p-2">
                    <Anchor className="h-4 w-4 text-purple-500" />
                  </div>
                  <div>
                    <CardTitle className="text-sm font-medium">{judge.name}</CardTitle>
                    <p className="text-xs text-muted-foreground">{judge.description}</p>
                  </div>
                </div>
                <Badge variant="secondary">{judge.model}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 text-sm">
                <span className={`font-medium ${judge.accuracy >= 95 ? "text-green-500" : judge.accuracy >= 85 ? "text-yellow-500" : "text-red-500"}`}>
                  {judge.accuracy}% accuracy
                </span>
                <span className="text-muted-foreground">{judge.evaluations.toLocaleString()} evaluations</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
