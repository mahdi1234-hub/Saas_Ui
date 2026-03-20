"use client";

import { ClerkProvider } from "@clerk/nextjs";
import { ThemeProvider } from "next-themes";
import { TooltipProvider } from "@/components/ui/tooltip";
import { EdgeStoreProvider } from "@/lib/edgestore";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
        <EdgeStoreProvider>
          <TooltipProvider>
            {children}
          </TooltipProvider>
        </EdgeStoreProvider>
      </ThemeProvider>
    </ClerkProvider>
  );
}
