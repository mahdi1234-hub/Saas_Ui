"use client";

import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { DashboardCharts } from "@/components/dashboard/dashboard-charts";
import { TracesTable } from "@/components/dashboard/traces-table";
import { SessionsTable } from "@/components/dashboard/sessions-table";
import { ExceptionsTable } from "@/components/dashboard/exceptions-table";

export default function MonitoringPage() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Monitoring</h1>
        <p className="text-sm text-muted-foreground">
          Monitor your AI application performance and traces.
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="traces">Traces</TabsTrigger>
          <TabsTrigger value="sessions">Sessions</TabsTrigger>
          <TabsTrigger value="exceptions">Exceptions</TabsTrigger>
        </TabsList>
        <TabsContent value="dashboard">
          <DashboardCharts />
        </TabsContent>
        <TabsContent value="traces">
          <TracesTable />
        </TabsContent>
        <TabsContent value="sessions">
          <SessionsTable />
        </TabsContent>
        <TabsContent value="exceptions">
          <ExceptionsTable />
        </TabsContent>
      </Tabs>
    </div>
  );
}
