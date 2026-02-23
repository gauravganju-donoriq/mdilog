import Link from "next/link";
import { AlertTriangle, Bell, ClipboardCheck, Clock } from "lucide-react";
import {
  Card, CardContent, CardDescription, CardHeader, CardTitle,
} from "@/components/ui/card";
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

export function AlertsPanel() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-base">Alerts & Notifications</CardTitle>
          <CardDescription>Action items requiring attention</CardDescription>
        </div>
        <Link href="/notifications" className="text-sm font-medium text-primary hover:underline">
          View all
        </Link>
      </CardHeader>
      <CardContent className="space-y-3">
        {alerts.slice(0, 5).map((alert) => {
          const Icon = alertIcons[alert.type];
          const color = alertColors[alert.type];
          const href = alert.caseId ? `/cases/${alert.caseId}` : "/notifications";

          return (
            <Link key={alert.id} href={href} className="flex items-start gap-3 rounded-lg border p-3 hover:bg-muted/50 transition-colors">
              <div className={`rounded-md p-1.5 ${color}`}>
                <Icon className="h-3.5 w-3.5" />
              </div>
              <div className="flex-1 space-y-0.5">
                <p className="text-sm font-medium leading-tight">{alert.title}</p>
                <p className="text-xs text-muted-foreground">{alert.message}</p>
                <p className="text-[11px] text-muted-foreground/60">
                  {new Date(alert.timestamp).toLocaleDateString("en-US", {
                    month: "short", day: "numeric", hour: "numeric", minute: "2-digit",
                  })}
                </p>
              </div>
            </Link>
          );
        })}
      </CardContent>
    </Card>
  );
}
