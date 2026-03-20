"use client";

import { Badge } from "@/components/ui/badge";

const exceptions = [
  { id: "exc-001", type: "RateLimitError", message: "Rate limit exceeded for model gpt-4", count: 23, lastSeen: "5 min ago" },
  { id: "exc-002", type: "TimeoutError", message: "Request timed out after 30s", count: 8, lastSeen: "15 min ago" },
  { id: "exc-003", type: "ValidationError", message: "Invalid input format for embedding", count: 3, lastSeen: "1 hour ago" },
  { id: "exc-004", type: "AuthenticationError", message: "Invalid API key provided", count: 1, lastSeen: "2 hours ago" },
  { id: "exc-005", type: "ContextLengthError", message: "Maximum context length exceeded", count: 12, lastSeen: "3 hours ago" },
];

export function ExceptionsTable() {
  return (
    <div className="mt-4 rounded-md border">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Exception</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Type</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Message</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Count</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Last Seen</th>
            </tr>
          </thead>
          <tbody>
            {exceptions.map((exc) => (
              <tr key={exc.id} className="border-b hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">{exc.id}</td>
                <td className="px-4 py-3">
                  <Badge variant="destructive">{exc.type}</Badge>
                </td>
                <td className="px-4 py-3 max-w-xs truncate">{exc.message}</td>
                <td className="px-4 py-3 font-semibold">{exc.count}</td>
                <td className="px-4 py-3 text-muted-foreground">{exc.lastSeen}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
