"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, Bell, ClipboardCheck, Clock, Check } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { alerts, type Alert } from "@/lib/data";

const alertIcons: Record<Alert["type"], typeof AlertTriangle> = {
  overdue: Clock,
  urgent: AlertTriangle,
  review: ClipboardCheck,
  notification: Bell,
};

const alertColors: Record<Alert["type"], string> = {
  overdue: "text-red-600 bg-red-50",
  urgent: "text-amber-600 bg-amber-50",
  review: "text-primary bg-primary/10",
  notification: "text-emerald-600 bg-emerald-50",
};

const typeLabels: Record<Alert["type"], string> = {
  overdue: "Overdue",
  urgent: "Urgent",
  review: "Review",
  notification: "Info",
};

function AlertCard({ alert, isRead, onToggleRead }: { alert: Alert; isRead: boolean; onToggleRead: () => void }) {
  const Icon = alertIcons[alert.type];
  const color = alertColors[alert.type];

  return (
    <Card className={isRead ? "opacity-60" : ""}>
      <CardContent className="flex items-start gap-4 p-4">
        <div className={`rounded-md p-2 shrink-0 ${color}`}>
          <Icon className="h-4 w-4" />
        </div>
        <div className="flex-1 space-y-1">
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium">{alert.title}</p>
            <Badge variant="secondary" className="text-[10px]">{typeLabels[alert.type]}</Badge>
          </div>
          <p className="text-sm text-muted-foreground">{alert.message}</p>
          <div className="flex items-center gap-3 pt-1">
            <span className="text-xs text-muted-foreground/60">
              {new Date(alert.timestamp).toLocaleDateString("en-US", {
                month: "short", day: "numeric", hour: "numeric", minute: "2-digit",
              })}
            </span>
            {alert.caseId && (
              <Link href={`/cases/${alert.caseId}`} className="text-xs text-primary hover:underline">
                View Case
              </Link>
            )}
          </div>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" onClick={onToggleRead} title={isRead ? "Mark as unread" : "Mark as read"}>
          <Check className={`h-4 w-4 ${isRead ? "text-primary" : "text-muted-foreground"}`} />
        </Button>
      </CardContent>
    </Card>
  );
}

export default function NotificationsPage() {
  const [readIds, setReadIds] = useState<Set<string>>(new Set());

  function toggleRead(id: string) {
    setReadIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function renderAlerts(filtered: Alert[]) {
    if (filtered.length === 0) {
      return <p className="text-sm text-muted-foreground py-8 text-center">No notifications in this category.</p>;
    }
    return (
      <div className="space-y-3">
        {filtered.map((alert) => (
          <AlertCard key={alert.id} alert={alert} isRead={readIds.has(alert.id)} onToggleRead={() => toggleRead(alert.id)} />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Notifications</h1>
          <p className="text-muted-foreground">Stay updated on cases and alerts</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => setReadIds(new Set(alerts.map((a) => a.id)))}>
          Mark all as read
        </Button>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All ({alerts.length})</TabsTrigger>
          <TabsTrigger value="urgent">Urgent</TabsTrigger>
          <TabsTrigger value="overdue">Overdue</TabsTrigger>
          <TabsTrigger value="review">Review</TabsTrigger>
          <TabsTrigger value="notification">Info</TabsTrigger>
        </TabsList>

        <TabsContent value="all">{renderAlerts(alerts)}</TabsContent>
        <TabsContent value="urgent">{renderAlerts(alerts.filter((a) => a.type === "urgent"))}</TabsContent>
        <TabsContent value="overdue">{renderAlerts(alerts.filter((a) => a.type === "overdue"))}</TabsContent>
        <TabsContent value="review">{renderAlerts(alerts.filter((a) => a.type === "review"))}</TabsContent>
        <TabsContent value="notification">{renderAlerts(alerts.filter((a) => a.type === "notification"))}</TabsContent>
      </Tabs>
    </div>
  );
}
