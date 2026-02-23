"use client";

import { useState } from "react";
import { toast } from "sonner";
import { FileBarChart, Download, Calendar, Users, FlaskConical, Building2, FileCheck, TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const reports = [
  {
    id: "monthly",
    title: "Monthly Case Summary",
    description: "Cases opened and closed by month with volume trends",
    icon: Calendar,
    data: [
      { period: "Feb 2026", opened: 15, closed: 10, pending: 5 },
      { period: "Jan 2026", opened: 24, closed: 20, pending: 4 },
      { period: "Dec 2025", opened: 20, closed: 18, pending: 2 },
      { period: "Nov 2025", opened: 15, closed: 14, pending: 1 },
    ],
  },
  {
    id: "manner",
    title: "Manner of Death Distribution",
    description: "Breakdown of case classifications for the current year",
    icon: TrendingUp,
    data: [
      { period: "Natural", opened: 42, closed: 42, pending: 0 },
      { period: "Accident", opened: 18, closed: 16, pending: 2 },
      { period: "Suicide", opened: 8, closed: 8, pending: 0 },
      { period: "Homicide", opened: 4, closed: 2, pending: 2 },
      { period: "Undetermined", opened: 3, closed: 1, pending: 2 },
    ],
  },
  {
    id: "caseload",
    title: "Investigator Caseload",
    description: "Active and completed cases per investigator",
    icon: Users,
    data: [
      { period: "James Rodriguez", opened: 12, closed: 9, pending: 3 },
      { period: "Michael Torres", opened: 14, closed: 11, pending: 3 },
      { period: "Lisa Patel", opened: 10, closed: 8, pending: 2 },
    ],
  },
  {
    id: "tox",
    title: "Toxicology Turnaround",
    description: "Average processing times and pending results",
    icon: FlaskConical,
    data: [
      { period: "Avg Turnaround", opened: 8, closed: 0, pending: 0 },
      { period: "Pending Results", opened: 5, closed: 0, pending: 5 },
      { period: "Overdue (>10 days)", opened: 2, closed: 0, pending: 2 },
    ],
  },
  {
    id: "agency",
    title: "Agency Statistics",
    description: "Overall agency performance metrics for the period",
    icon: Building2,
    data: [
      { period: "Total Cases YTD", opened: 80, closed: 70, pending: 10 },
      { period: "Avg Days to Close", opened: 12, closed: 0, pending: 0 },
      { period: "Autopsy Rate", opened: 45, closed: 0, pending: 0 },
    ],
  },
  {
    id: "certificates",
    title: "Death Certificate Status",
    description: "Certificates issued, pending, and filed with registrar",
    icon: FileCheck,
    data: [
      { period: "Filed", opened: 62, closed: 62, pending: 0 },
      { period: "Signed", opened: 5, closed: 0, pending: 0 },
      { period: "Pending Review", opened: 3, closed: 0, pending: 3 },
      { period: "Draft", opened: 10, closed: 0, pending: 10 },
    ],
  },
];

export default function ReportsPage() {
  const [openReport, setOpenReport] = useState<(typeof reports)[0] | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Reports</h1>
        <p className="text-muted-foreground">Generate and export investigation reports</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reports.map((report) => (
          <Card key={report.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="rounded-md bg-primary/10 p-2">
                  <report.icon className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-sm">{report.title}</CardTitle>
                  <CardDescription className="text-xs">{report.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="mt-auto">
              <Button variant="outline" size="sm" className="w-full" onClick={() => setOpenReport(report)}>
                <FileBarChart className="mr-2 h-3.5 w-3.5" />
                Generate
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={!!openReport} onOpenChange={() => setOpenReport(null)}>
        {openReport && (
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>{openReport.title}</DialogTitle>
              <DialogDescription>{openReport.description}</DialogDescription>
            </DialogHeader>
            <div className="rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{openReport.id === "caseload" ? "Investigator" : "Category"}</TableHead>
                    <TableHead className="text-right">Count</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {openReport.data.map((row) => (
                    <TableRow key={row.period}>
                      <TableCell className="font-medium">{row.period}</TableCell>
                      <TableCell className="text-right">{row.opened}</TableCell>
                      <TableCell className="text-right">
                        {row.pending > 0 ? (
                          <Badge variant="outline" className="bg-amber-50 text-amber-700 text-[10px]">{row.pending} pending</Badge>
                        ) : (
                          <Badge variant="outline" className="bg-emerald-50 text-emerald-700 text-[10px]">complete</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpenReport(null)}>Close</Button>
              <Button onClick={() => { toast.success("Report exported", { description: "PDF has been downloaded." }); setOpenReport(null); }}>
                <Download className="mr-2 h-3.5 w-3.5" />
                Export PDF
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
