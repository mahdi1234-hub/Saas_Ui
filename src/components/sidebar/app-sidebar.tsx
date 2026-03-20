"use client";

import { useState } from "react";
import { usePathname, useParams } from "next/navigation";
import Link from "next/link";
import { useUser, useClerk } from "@clerk/nextjs";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import {
  BarChart3,
  Users2,
  Database,
  TestTube2,
  NotebookPen,
  Zap,
  Anchor,
  FileText,
  Sun,
  Moon,
  Settings,
  PanelLeftClose,
  PanelLeft,
  LogOut,
  MessageSquare,
  FolderOpen,
  ChevronUp,
  Search,
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

const observeItems = [
  { label: "Monitoring", icon: BarChart3, path: "monitoring" },
  { label: "Behaviors", icon: Users2, path: "behaviors" },
];

const dataItems = [
  { label: "Datasets", icon: Database, path: "datasets" },
  { label: "Tests", icon: TestTube2, path: "tests" },
  { label: "Annotations", icon: NotebookPen, path: "annotations" },
];

const configureItems = [
  { label: "Automations", icon: Zap, path: "automations" },
  { label: "Judges", icon: Anchor, path: "judges" },
  { label: "Prompts", icon: FileText, path: "prompts" },
];

const aiItems = [
  { label: "AI Chat", icon: MessageSquare, path: "chat" },
  { label: "Documents", icon: FolderOpen, path: "documents" },
];

export function AppSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const params = useParams();
  const { user } = useUser();
  const { signOut } = useClerk();
  const { theme, setTheme } = useTheme();

  const workspaceId = params.workspaceId as string;
  const projectId = params.projectId as string;
  const basePath = `/workspace/${workspaceId}/project/${projectId}`;

  const isActive = (path: string) => pathname.includes(`/${path}`);

  const renderNavItem = (item: { label: string; icon: React.ElementType; path: string }) => {
    const Icon = item.icon;
    const active = isActive(item.path);
    const href = `${basePath}/${item.path}`;

    if (collapsed) {
      return (
        <Tooltip key={item.path}>
          <TooltipTrigger asChild>
            <Link
              href={href}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-md transition-colors",
                active
                  ? "bg-accent text-accent-foreground font-medium"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
            </Link>
          </TooltipTrigger>
          <TooltipContent side="right">{item.label}</TooltipContent>
        </Tooltip>
      );
    }

    return (
      <Link
        key={item.path}
        href={href}
        className={cn(
          "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
          active
            ? "bg-accent text-accent-foreground font-medium"
            : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
        )}
      >
        <Icon className="h-4 w-4" />
        <span>{item.label}</span>
      </Link>
    );
  };

  const renderSection = (title: string, items: typeof observeItems) => (
    <div className="space-y-1">
      {!collapsed && (
        <p className="px-3 text-xs font-semibold text-muted-foreground tracking-wider mb-2">
          {title}
        </p>
      )}
      {items.map(renderNavItem)}
    </div>
  );

  return (
    <div
      className={cn(
        "flex h-screen flex-col border-r bg-background transition-all duration-300",
        collapsed ? "w-14" : "w-56"
      )}
    >
      {/* Toggle button */}
      <div className="flex items-center justify-between p-2 border-b">
        {!collapsed && (
          <div className="flex items-center gap-1.5 px-1">
            <div className="h-5 w-1 bg-red-500 rounded" />
            <div className="h-5 w-1 bg-red-500 rounded rotate-180" />
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
        >
          {collapsed ? <PanelLeft className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
        </button>
      </div>

      {/* Search */}
      {!collapsed && (
        <div className="px-3 py-2">
          <div className="flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm text-muted-foreground">
            <Search className="h-3.5 w-3.5" />
            <span>Find anything...</span>
          </div>
        </div>
      )}
      {collapsed && (
        <Tooltip>
          <TooltipTrigger asChild>
            <button className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-accent mx-auto mt-2">
              <Search className="h-4 w-4" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right">Search</TooltipContent>
        </Tooltip>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-5">
        {renderSection("OBSERVE", observeItems)}
        {renderSection("DATA", dataItems)}
        {renderSection("CONFIGURE", configureItems)}
        <Separator />
        {renderSection("AI", aiItems)}
      </nav>

      {/* Bottom */}
      <div className="border-t p-2 space-y-1">
        {/* Theme */}
        {collapsed ? (
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors mx-auto"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </TooltipTrigger>
            <TooltipContent side="right">Theme</TooltipContent>
          </Tooltip>
        ) : (
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            <span>Theme</span>
          </button>
        )}

        {/* Settings */}
        {collapsed ? (
          <Tooltip>
            <TooltipTrigger asChild>
              <Link
                href={`${basePath}/settings`}
                className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors mx-auto"
              >
                <Settings className="h-4 w-4" />
              </Link>
            </TooltipTrigger>
            <TooltipContent side="right">Settings</TooltipContent>
          </Tooltip>
        ) : (
          <Link
            href={`${basePath}/settings`}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
              isActive("settings")
                ? "bg-accent text-accent-foreground font-medium"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            )}
          >
            <Settings className="h-4 w-4" />
            <span>Settings</span>
          </Link>
        )}

        {/* User */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className={cn(
                "flex w-full items-center gap-3 rounded-md px-2 py-2 text-sm text-muted-foreground hover:bg-accent transition-colors",
                collapsed && "justify-center"
              )}
            >
              <Avatar className="h-7 w-7">
                <AvatarFallback className="bg-primary/10 text-primary text-xs">
                  {user?.firstName?.[0] || "U"}
                </AvatarFallback>
              </Avatar>
              {!collapsed && (
                <div className="flex flex-1 items-center justify-between min-w-0">
                  <div className="text-left min-w-0">
                    <div className="flex items-center gap-1">
                      <span className="text-[10px] bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 px-1 rounded">
                        Owner
                      </span>
                    </div>
                    <p className="text-xs truncate">{user?.fullName || "User"}</p>
                  </div>
                  <ChevronUp className="h-3.5 w-3.5 text-muted-foreground" />
                </div>
              )}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" side="top" className="w-48">
            <div className="px-2 py-1.5">
              <p className="text-sm font-medium">{user?.fullName}</p>
              <p className="text-xs text-muted-foreground">{user?.primaryEmailAddress?.emailAddress}</p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => signOut()}>
              <LogOut className="mr-2 h-4 w-4" />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
