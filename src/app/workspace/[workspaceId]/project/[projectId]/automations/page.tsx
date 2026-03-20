"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Plus, Zap } from "lucide-react";

const automations = [
  { id: 1, name: "Auto-tag conversations", description: "Automatically tag conversations based on content analysis", enabled: true, triggers: 234, lastTriggered: "5 min ago" },
  { id: 2, name: "Error alerting", description: "Send alerts when error rate exceeds threshold", enabled: true, triggers: 12, lastTriggered: "1 hour ago" },
  { id: 3, name: "Quality gate", description: "Block low-quality responses from being served", enabled: false, triggers: 0, lastTriggered: "Never" },
  { id: 4, name: "Data export", description: "Weekly export of conversation data to storage", enabled: true, triggers: 4, lastTriggered: "2 days ago" },
  { id: 5, name: "Model fallback", description: "Automatically switch to fallback model on failures", enabled: true, triggers: 45, lastTriggered: "30 min ago" },
];

export default function AutomationsPage() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Automations</h1>
          <p className="text-sm text-muted-foreground">Configure automated workflows and triggers.</p>
        </div>
        <Button className="bg-orange-500 hover:bg-orange-600 text-white">
          <Plus className="h-4 w-4 mr-2" />
          New Automation
        </Button>
      </div>

      <div className="grid gap-4">
        {automations.map((automation) => (
          <Card key={automation.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-md bg-yellow-100 dark:bg-yellow-900/30 p-2">
                    <Zap className="h-4 w-4 text-yellow-500" />
                  </div>
                  <div>
                    <CardTitle className="text-sm font-medium">{automation.name}</CardTitle>
                    <p className="text-xs text-muted-foreground">{automation.description}</p>
                  </div>
                </div>
                <Switch checked={automation.enabled} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 text-sm">
                <span className="text-muted-foreground">{automation.triggers} triggers</span>
                <Badge variant="secondary">Last: {automation.lastTriggered}</Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
