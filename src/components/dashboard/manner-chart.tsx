"use client";

import { Pie, PieChart, Cell } from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { casesByManner } from "@/lib/data";

const chartConfig = {
  Natural: { label: "Natural", color: "var(--color-chart-1)" },
  Accident: { label: "Accident", color: "var(--color-chart-2)" },
  Suicide: { label: "Suicide", color: "var(--color-chart-3)" },
  Homicide: { label: "Homicide", color: "var(--color-chart-4)" },
  Undetermined: { label: "Undetermined", color: "var(--color-chart-5)" },
  Pending: { label: "Pending", color: "var(--color-muted-foreground)" },
} satisfies ChartConfig;

export function MannerChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Manner of Death</CardTitle>
        <CardDescription>Distribution across all cases (YTD)</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="mx-auto h-[250px] w-full">
          <PieChart accessibilityLayer>
            <ChartTooltip content={<ChartTooltipContent nameKey="manner" />} />
            <Pie
              data={casesByManner}
              dataKey="count"
              nameKey="manner"
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={90}
              strokeWidth={2}
            >
              {casesByManner.map((entry) => (
                <Cell key={entry.manner} fill={entry.fill} />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
        <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          {casesByManner.map((entry) => (
            <div key={entry.manner} className="flex items-center gap-1.5">
              <div
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: entry.fill }}
              />
              <span>
                {entry.manner} ({entry.count})
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
