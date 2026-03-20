"use client";

import { Badge } from "@/components/ui/badge";

const traces = [
  { id: "trace-001", name: "chat-completion", status: "success", latency: "234ms", timestamp: "2 min ago", tokens: 1240 },
  { id: "trace-002", name: "embedding-gen", status: "success", latency: "89ms", timestamp: "5 min ago", tokens: 512 },
  { id: "trace-003", name: "doc-analysis", status: "error", latency: "1.2s", timestamp: "8 min ago", tokens: 3200 },
  { id: "trace-004", name: "chat-completion", status: "success", latency: "312ms", timestamp: "12 min ago", tokens: 890 },
  { id: "trace-005", name: "image-analysis", status: "success", latency: "456ms", timestamp: "15 min ago", tokens: 2100 },
  { id: "trace-006", name: "rag-retrieval", status: "pending", latency: "—", timestamp: "18 min ago", tokens: 0 },
  { id: "trace-007", name: "chat-completion", status: "success", latency: "198ms", timestamp: "22 min ago", tokens: 780 },
  { id: "trace-008", name: "doc-upload", status: "error", latency: "2.1s", timestamp: "25 min ago", tokens: 0 },
];

export function TracesTable() {
  return (
    <div className="mt-4 rounded-md border">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Trace ID</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Name</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Latency</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Tokens</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Time</th>
            </tr>
          </thead>
          <tbody>
            {traces.map((trace) => (
              <tr key={trace.id} className="border-b hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">{trace.id}</td>
                <td className="px-4 py-3">{trace.name}</td>
                <td className="px-4 py-3">
                  <Badge
                    variant={
                      trace.status === "success" ? "default" :
                      trace.status === "error" ? "destructive" : "secondary"
                    }
                    className={trace.status === "success" ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 hover:bg-green-100" : ""}
                  >
                    {trace.status}
                  </Badge>
                </td>
                <td className="px-4 py-3 font-mono text-xs">{trace.latency}</td>
                <td className="px-4 py-3">{trace.tokens.toLocaleString()}</td>
                <td className="px-4 py-3 text-muted-foreground">{trace.timestamp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
