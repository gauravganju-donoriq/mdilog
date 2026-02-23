import {
  FolderOpen,
  ClipboardCheck,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { dashboardStats } from "@/lib/data";

const stats = [
  {
    title: "Open Cases",
    value: dashboardStats.openCases,
    icon: FolderOpen,
    accent: "text-primary",
    bg: "bg-primary/10",
  },
  {
    title: "Pending Review",
    value: dashboardStats.pendingReview,
    icon: ClipboardCheck,
    accent: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    title: "Completed This Month",
    value: dashboardStats.completedThisMonth,
    icon: CheckCircle2,
    accent: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    title: "Overdue Alerts",
    value: dashboardStats.overdueAlerts,
    icon: AlertTriangle,
    accent: "text-red-600",
    bg: "bg-red-50",
  },
];

export function StatsCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <div className={`rounded-md p-2 ${stat.bg}`}>
              <stat.icon className={`h-4 w-4 ${stat.accent}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-bold ${stat.accent}`}>
              {stat.value}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
