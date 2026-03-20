"use client";

import { Badge } from "@/components/ui/badge";

const sessions = [
  { id: "sess-001", user: "user@example.com", status: "active", traces: 12, duration: "5m 23s", started: "2 min ago" },
  { id: "sess-002", user: "admin@example.com", status: "completed", traces: 8, duration: "3m 12s", started: "15 min ago" },
  { id: "sess-003", user: "dev@example.com", status: "active", traces: 3, duration: "1m 45s", started: "22 min ago" },
  { id: "sess-004", user: "user2@example.com", status: "completed", traces: 15, duration: "8m 30s", started: "1 hour ago" },
  { id: "sess-005", user: "test@example.com", status: "error", traces: 5, duration: "2m 10s", started: "2 hours ago" },
];

export function SessionsTable() {
  return (
    <div className="mt-4 rounded-md border">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Session ID</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">User</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Traces</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Duration</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Started</th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((session) => (
              <tr key={session.id} className="border-b hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">{session.id}</td>
                <td className="px-4 py-3">{session.user}</td>
                <td className="px-4 py-3">
                  <Badge
                    variant={
                      session.status === "active" ? "default" :
                      session.status === "error" ? "destructive" : "secondary"
                    }
                    className={session.status === "active" ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 hover:bg-blue-100" : ""}
                  >
                    {session.status}
                  </Badge>
                </td>
                <td className="px-4 py-3">{session.traces}</td>
                <td className="px-4 py-3 font-mono text-xs">{session.duration}</td>
                <td className="px-4 py-3 text-muted-foreground">{session.started}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
