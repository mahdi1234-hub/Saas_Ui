"use client";

import { useTheme } from "next-themes";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sun, Moon, Monitor } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ThemePage() {
  const { theme, setTheme } = useTheme();

  const themes = [
    { id: "light", label: "Light", icon: Sun, description: "Clean and bright interface" },
    { id: "dark", label: "Dark", icon: Moon, description: "Easy on the eyes" },
    { id: "system", label: "System", icon: Monitor, description: "Follow system preferences" },
  ];

  return (
    <div className="p-6 max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Theme</h1>
        <p className="text-sm text-muted-foreground">Customize the appearance of your dashboard.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {themes.map((t) => {
          const Icon = t.icon;
          return (
            <Card
              key={t.id}
              className={cn(
                "cursor-pointer transition-all hover:shadow-md",
                theme === t.id && "ring-2 ring-orange-500"
              )}
              onClick={() => setTheme(t.id)}
            >
              <CardHeader className="text-center pb-2">
                <div className="mx-auto rounded-full bg-muted p-3 mb-2">
                  <Icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-sm">{t.label}</CardTitle>
                <CardDescription className="text-xs">{t.description}</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button
                  variant={theme === t.id ? "default" : "outline"}
                  size="sm"
                  className={theme === t.id ? "bg-orange-500 hover:bg-orange-600 text-white" : ""}
                  onClick={() => setTheme(t.id)}
                >
                  {theme === t.id ? "Active" : "Select"}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
