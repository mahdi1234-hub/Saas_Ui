"use client";

import { useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { GripVertical } from "lucide-react";

const behaviorData = [
  { name: "Jan", value: 400 },
  { name: "Feb", value: 300 },
  { name: "Mar", value: 500 },
  { name: "Apr", value: 450 },
  { name: "May", value: 470 },
  { name: "Jun", value: 520 },
  { name: "Jul", value: 580 },
];

const automationData = [
  { name: "Mon", triggered: 12, completed: 10 },
  { name: "Tue", triggered: 19, completed: 15 },
  { name: "Wed", triggered: 15, completed: 13 },
  { name: "Thu", triggered: 22, completed: 20 },
  { name: "Fri", triggered: 18, completed: 16 },
  { name: "Sat", triggered: 8, completed: 7 },
  { name: "Sun", triggered: 5, completed: 4 },
];

const latencyData = [
  { name: "00:00", p50: 120, p95: 300, p99: 500 },
  { name: "04:00", p50: 100, p95: 250, p99: 450 },
  { name: "08:00", p50: 150, p95: 350, p99: 600 },
  { name: "12:00", p50: 200, p95: 400, p99: 700 },
  { name: "16:00", p50: 180, p95: 380, p99: 650 },
  { name: "20:00", p50: 130, p95: 280, p99: 480 },
];

const statusData = [
  { name: "Success", value: 85, color: "#22c55e" },
  { name: "Error", value: 10, color: "#ef4444" },
  { name: "Pending", value: 5, color: "#f59e0b" },
];

interface ChartCard {
  id: string;
  title: string;
  type: "bar" | "area" | "pie" | "stacked-bar";
}

const initialCharts: ChartCard[] = [
  { id: "behaviors", title: "Behaviors Over Time", type: "bar" },
  { id: "automations", title: "Automations", type: "stacked-bar" },
  { id: "latency", title: "Latency Analysis", type: "area" },
  { id: "status", title: "Status Distribution", type: "pie" },
];

export function DashboardCharts() {
  const [charts, setCharts] = useState(initialCharts);
  const [draggedChart, setDraggedChart] = useState<string | null>(null);

  const handleDragStart = useCallback((chartId: string) => {
    setDraggedChart(chartId);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    if (!draggedChart || draggedChart === targetId) return;

    setCharts((prev) => {
      const dragIndex = prev.findIndex((c) => c.id === draggedChart);
      const targetIndex = prev.findIndex((c) => c.id === targetId);
      const newCharts = [...prev];
      const [removed] = newCharts.splice(dragIndex, 1);
      newCharts.splice(targetIndex, 0, removed);
      return newCharts;
    });
  }, [draggedChart]);

  const handleDragEnd = useCallback(() => {
    setDraggedChart(null);
  }, []);

  const renderChart = (chart: ChartCard) => {
    switch (chart.type) {
      case "bar":
        return (
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={behaviorData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="name" className="text-xs" />
              <YAxis className="text-xs" />
              <Tooltip />
              <Bar dataKey="value" fill="hsl(12, 76%, 61%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        );
      case "stacked-bar":
        return (
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={automationData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="name" className="text-xs" />
              <YAxis className="text-xs" />
              <Tooltip />
              <Bar dataKey="triggered" fill="hsl(12, 76%, 61%)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="completed" fill="hsl(12, 76%, 75%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        );
      case "area":
        return (
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={latencyData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="name" className="text-xs" />
              <YAxis className="text-xs" />
              <Tooltip />
              <Area type="monotone" dataKey="p50" stroke="#22c55e" fill="#22c55e" fillOpacity={0.1} />
              <Area type="monotone" dataKey="p95" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.1} />
              <Area type="monotone" dataKey="p99" stroke="#ef4444" fill="#ef4444" fillOpacity={0.1} />
            </AreaChart>
          </ResponsiveContainer>
        );
      case "pie":
        return (
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={statusData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" label>
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        );
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
      {charts.map((chart) => (
        <Card
          key={chart.id}
          draggable
          onDragStart={() => handleDragStart(chart.id)}
          onDragOver={(e) => handleDragOver(e, chart.id)}
          onDragEnd={handleDragEnd}
          className={`cursor-move transition-opacity ${draggedChart === chart.id ? "opacity-50" : ""}`}
        >
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">{chart.title}</CardTitle>
              <GripVertical className="h-4 w-4 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent>{renderChart(chart)}</CardContent>
        </Card>
      ))}
    </div>
  );
}
