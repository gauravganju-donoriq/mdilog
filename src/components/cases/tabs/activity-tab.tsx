"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  type CaseRecord,
  getUserById,
  getActivitiesForCase,
  getCaseTasks,
  getAuditEntries,
} from "@/lib/data";

const priorityColors: Record<string, string> = {
  low: "bg-slate-100 text-slate-600 border-slate-200",
  medium: "bg-primary/10 text-primary border-primary/20",
  high: "bg-amber-50 text-amber-700 border-amber-200",
  urgent: "bg-red-50 text-red-700 border-red-200",
};

const taskStatusColors: Record<string, string> = {
  pending: "bg-slate-100 text-slate-600 border-slate-200",
  "in-progress": "bg-primary/10 text-primary border-primary/20",
  complete: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

function initials(name: string) {
  return name.split(" ").map((w) => w[0]).join("").slice(0, 2);
}

function ActivityTimeline({ caseData }: { caseData: CaseRecord }) {
  const activities = getActivitiesForCase(caseData.id);

  if (activities.length === 0) {
    return <p className="text-sm text-muted-foreground">No activity recorded for this case yet.</p>;
  }

  return (
    <div className="relative space-y-0">
      {activities.map((activity, idx) => {
        const user = getUserById(activity.userId);
        const isLast = idx === activities.length - 1;
        return (
          <div key={activity.id} className="relative flex gap-4 pb-6">
            {!isLast && (
              <div className="absolute left-[15px] top-9 h-[calc(100%-24px)] w-px bg-border" />
            )}
            <Avatar className="h-8 w-8 shrink-0 z-10">
              <AvatarFallback className="bg-primary/10 text-primary text-[10px] font-medium">
                {user ? initials(user.name) : "??"}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-medium">{user?.name ?? "Unknown"}</span>
                <Badge variant="secondary" className="text-[10px] px-1.5 py-0">{activity.action}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">{activity.details}</p>
              <p className="text-xs text-muted-foreground/60">
                {new Date(activity.timestamp).toLocaleDateString("en-US", {
                  month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit",
                })}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TasksTable({ caseData }: { caseData: CaseRecord }) {
  const tasks = getCaseTasks(caseData.id);

  if (tasks.length === 0) {
    return <p className="text-sm text-muted-foreground">No tasks assigned for this case.</p>;
  }

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Task</TableHead>
            <TableHead>Assigned To</TableHead>
            <TableHead className="hidden sm:table-cell">Due Date</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.map((task) => {
            const assignee = getUserById(task.assignedTo);
            return (
              <TableRow key={task.id}>
                <TableCell className="font-medium">{task.title}</TableCell>
                <TableCell className="text-muted-foreground">{assignee?.name ?? "—"}</TableCell>
                <TableCell className="hidden sm:table-cell text-muted-foreground">{task.dueDate}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={`text-[10px] ${priorityColors[task.priority] ?? ""}`}>
                    {task.priority}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={`text-[10px] ${taskStatusColors[task.status] ?? ""}`}>
                    {task.status}
                  </Badge>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}

function AuditTrail({ caseData }: { caseData: CaseRecord }) {
  const entries = getAuditEntries(caseData.id);

  if (entries.length === 0) {
    return <p className="text-sm text-muted-foreground">No audit entries recorded.</p>;
  }

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Timestamp</TableHead>
            <TableHead>User</TableHead>
            <TableHead>Action</TableHead>
            <TableHead>Field</TableHead>
            <TableHead className="hidden md:table-cell">Old Value</TableHead>
            <TableHead className="hidden md:table-cell">New Value</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {entries.map((entry) => {
            const user = getUserById(entry.userId);
            return (
              <TableRow key={entry.id}>
                <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                  {new Date(entry.timestamp).toLocaleDateString("en-US", {
                    month: "short", day: "numeric", hour: "numeric", minute: "2-digit",
                  })}
                </TableCell>
                <TableCell className="text-sm">{user?.name ?? "Unknown"}</TableCell>
                <TableCell>
                  <Badge variant="secondary" className="text-[10px]">{entry.action}</Badge>
                </TableCell>
                <TableCell className="text-sm font-medium">{entry.field}</TableCell>
                <TableCell className="hidden md:table-cell text-xs text-muted-foreground">
                  {entry.oldValue || "—"}
                </TableCell>
                <TableCell className="hidden md:table-cell text-xs text-muted-foreground">
                  {entry.newValue || "—"}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}

export function ActivityAuditTab({ caseData }: { caseData: CaseRecord }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Activity, Tasks & Audit</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="activity">
          <TabsList className="mb-4">
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="tasks">Tasks</TabsTrigger>
            <TabsTrigger value="audit">Audit Trail</TabsTrigger>
          </TabsList>
          <TabsContent value="activity">
            <ActivityTimeline caseData={caseData} />
          </TabsContent>
          <TabsContent value="tasks">
            <TasksTable caseData={caseData} />
          </TabsContent>
          <TabsContent value="audit">
            <AuditTrail caseData={caseData} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
