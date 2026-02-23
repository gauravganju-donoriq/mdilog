"use client";

import Link from "next/link";
import { Pencil, FileText } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { type CaseRecord, type CaseStatus, getUserById } from "@/lib/data";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const statusVariant: Record<CaseStatus, string> = {
  Open: "bg-primary/10 text-primary border-primary/20",
  "Under Review": "bg-amber-50 text-amber-700 border-amber-200",
  Pending: "bg-slate-100 text-slate-600 border-slate-200",
  Closed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Archived: "bg-slate-50 text-slate-400 border-slate-200",
};

export function CaseHeader({ caseData }: { caseData: CaseRecord }) {
  const investigator = getUserById(caseData.investigatorId);
  const pathologist = getUserById(caseData.pathologistId);

  const initials = (name: string) =>
    name.split(" ").map((w) => w[0]).join("").slice(0, 2);

  return (
    <div className="flex flex-col gap-4 rounded-lg border bg-card p-5 sm:flex-row sm:items-start sm:justify-between">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-xl font-bold tracking-tight">{caseData.decedentName}</h1>
          <Badge variant="outline" className={statusVariant[caseData.status]}>{caseData.status}</Badge>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground">
          <span><span className="font-medium text-foreground">Case:</span> {caseData.caseNumber}</span>
          <span>
            <span className="font-medium text-foreground">DOD:</span>{" "}
            {new Date(caseData.dateOfDeath).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
          </span>
          <span><span className="font-medium text-foreground">Manner:</span> {caseData.mannerOfDeath}</span>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          {investigator && (
            <div className="flex items-center gap-2">
              <Avatar className="h-6 w-6">
                <AvatarFallback className="bg-primary/10 text-primary text-[10px] font-medium">
                  {initials(investigator.name)}
                </AvatarFallback>
              </Avatar>
              <span className="text-muted-foreground">
                <span className="font-medium text-foreground">{investigator.name}</span> · Investigator
              </span>
            </div>
          )}
          {pathologist && (
            <div className="flex items-center gap-2">
              <Avatar className="h-6 w-6">
                <AvatarFallback className="bg-emerald-50 text-emerald-700 text-[10px] font-medium">
                  {initials(pathologist.name)}
                </AvatarFallback>
              </Avatar>
              <span className="text-muted-foreground">
                <span className="font-medium text-foreground">{pathologist.name}</span> · Pathologist
              </span>
            </div>
          )}
        </div>
      </div>
      <div className="flex gap-2">
        <Button variant="outline" size="sm" asChild>
          <Link href={`/cases/${caseData.id}/edit`}>
            <Pencil className="mr-1.5 h-3.5 w-3.5" />
            Edit
          </Link>
        </Button>
        <Button variant="outline" size="sm" onClick={() => toast.success("PDF exported", { description: `${caseData.caseNumber} report downloaded.` })}>
          <FileText className="mr-1.5 h-3.5 w-3.5" />
          Export PDF
        </Button>
      </div>
    </div>
  );
}
