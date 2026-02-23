import { StatsCards } from "@/components/dashboard/stats-cards";
import { CasesChart } from "@/components/dashboard/cases-chart";
import { MannerChart } from "@/components/dashboard/manner-chart";
import { RecentCases } from "@/components/dashboard/recent-cases";
import { AlertsPanel } from "@/components/dashboard/alerts-panel";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your medicolegal death investigations
        </p>
      </div>

      <StatsCards />

      <div className="grid gap-6 lg:grid-cols-2">
        <CasesChart />
        <MannerChart />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentCases />
        </div>
        <AlertsPanel />
      </div>
    </div>
  );
}
