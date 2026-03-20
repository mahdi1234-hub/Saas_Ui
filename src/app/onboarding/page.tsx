"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { OnboardingPreview } from "@/components/onboarding/onboarding-preview";

type Step = "workspace" | "project";

export default function OnboardingPage() {
  const [step, setStep] = useState<Step>("workspace");
  const [workspaceName, setWorkspaceName] = useState("");
  const [projectName, setProjectName] = useState("");
  const [workspaceId, setWorkspaceId] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { user } = useUser();

  const handleCreateWorkspace = async () => {
    if (!workspaceName.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/workspaces", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: workspaceName }),
      });
      const data = await res.json();
      setWorkspaceId(data.id);
      setStep("project");
    } catch (error) {
      console.error("Failed to create workspace:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProject = async () => {
    if (!projectName.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: projectName, workspaceId }),
      });
      const data = await res.json();
      router.push(`/workspace/${workspaceId}/project/${data.id}/monitoring`);
    } catch (error) {
      console.error("Failed to create project:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Left side - Form */}
      <div className="flex flex-1 flex-col justify-center px-8 lg:px-16">
        <div className="mb-8 flex items-center gap-2">
          <div className="flex items-center gap-1">
            <div className="h-5 w-1 bg-red-500" />
            <div className="h-5 w-1 bg-red-500 rotate-180" />
          </div>
          <span className="text-lg font-semibold">Judgment Labs</span>
        </div>

        {step === "workspace" ? (
          <div className="max-w-md">
            <p className="text-sm text-muted-foreground mb-1">
              Welcome, {user?.firstName || "User"}
            </p>
            <h1 className="text-3xl font-bold mb-2">Create New Organization</h1>
            <p className="text-sm text-muted-foreground mb-8">
              Set up your organization and create your first project.
            </p>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Organization Name
                </label>
                <Input
                  placeholder="Enter organization name"
                  value={workspaceName}
                  onChange={(e) => setWorkspaceName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleCreateWorkspace()}
                />
              </div>
              <Button
                onClick={handleCreateWorkspace}
                disabled={!workspaceName.trim() || loading}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white"
              >
                {loading ? "Creating..." : "Continue"}
              </Button>
            </div>
          </div>
        ) : (
          <div className="max-w-md">
            <p className="text-sm text-muted-foreground mb-1">
              Organization: {workspaceName}
            </p>
            <h1 className="text-3xl font-bold mb-2">Create Project</h1>
            <p className="text-sm text-muted-foreground mb-8">
              Complete setup by creating your first project.
            </p>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Project Name
                </label>
                <Input
                  placeholder="Enter project name"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleCreateProject()}
                />
              </div>
              <Button
                onClick={handleCreateProject}
                disabled={!projectName.trim() || loading}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white"
              >
                {loading ? "Creating..." : "Create"}
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Right side - Preview */}
      <div className="hidden lg:flex flex-1 items-start justify-center pt-16 bg-muted/30">
        <OnboardingPreview
          step={step}
          workspaceName={workspaceName}
          projectName={projectName}
        />
      </div>
    </div>
  );
}
