"use client";

import {
  BarChart3,
  Users2,
  Database,
  TestTube2,
  NotebookPen,
  Zap,
  Anchor,
  FileText,
} from "lucide-react";

interface OnboardingPreviewProps {
  step: "workspace" | "project";
  workspaceName: string;
  projectName: string;
}

export function OnboardingPreview({ step, workspaceName, projectName }: OnboardingPreviewProps) {
  const displayWorkspace = workspaceName || "New Organization";
  const displayProject = projectName || "New Project";

  return (
    <div className="w-80 rounded-lg border bg-background shadow-lg overflow-hidden">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 border-b px-4 py-3 text-sm">
        <div className="flex items-center gap-1">
          <div className="h-4 w-0.5 bg-red-500" />
          <div className="h-4 w-0.5 bg-red-500 rotate-180" />
        </div>
        <span className="text-muted-foreground">/</span>
        <span className="font-medium truncate max-w-32">{displayWorkspace}</span>
        <span className="text-muted-foreground">/</span>
        <span className="font-medium truncate max-w-32">
          {step === "project" ? displayProject : "New Project"}
        </span>
      </div>

      {/* Sidebar preview */}
      <div className="p-4 space-y-6">
        <div>
          <p className="text-xs font-semibold text-muted-foreground mb-3 tracking-wider">
            OBSERVE
          </p>
          <div className="space-y-2">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <BarChart3 className="h-4 w-4" />
              <span>Monitoring</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Users2 className="h-4 w-4" />
              <span>Behaviors</span>
            </div>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-muted-foreground mb-3 tracking-wider">
            DATA
          </p>
          <div className="space-y-2">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Database className="h-4 w-4" />
              <span>Datasets</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <TestTube2 className="h-4 w-4" />
              <span>Tests</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <NotebookPen className="h-4 w-4" />
              <span>Annotations</span>
            </div>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-muted-foreground mb-3 tracking-wider">
            CONFIGURE
          </p>
          <div className="space-y-2">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Zap className="h-4 w-4" />
              <span>Automations</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Anchor className="h-4 w-4" />
              <span>Judges</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <FileText className="h-4 w-4" />
              <span>Prompts</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right content placeholder */}
      <div className="border-t p-4">
        <div className="h-3 w-8 bg-muted rounded mb-2" />
        <div className="space-y-2">
          <div className="h-24 bg-muted rounded" />
          <div className="h-24 bg-muted rounded" />
        </div>
      </div>
    </div>
  );
}
