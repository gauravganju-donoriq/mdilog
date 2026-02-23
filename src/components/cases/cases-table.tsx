"use client";

import Link from "next/link";
import { MoreHorizontal, Eye, FileText, Pencil } from "lucide-react";
import { toast } from "sonner";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { type CaseRecord, type CaseStatus, getUserById } from "@/lib/data";

const statusVariant: Record<CaseStatus, string> = {
  Open: "bg-primary/10 text-primary border-primary/20",
  "Under Review": "bg-amber-50 text-amber-700 border-amber-200",
  Pending: "bg-slate-100 text-slate-600 border-slate-200",
  Closed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Archived: "bg-slate-50 text-slate-400 border-slate-200",
};

interface CasesTableProps {
  data: CaseRecord[];
}

export function CasesTable({ data }: CasesTableProps) {
  if (data.length === 0) {
    return (
      <div className="flex h-40 items-center justify-center rounded-lg border text-muted-foreground">
        No cases match your filters.
      </div>
    );
  }

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Case #</TableHead>
            <TableHead>Decedent</TableHead>
            <TableHead className="hidden md:table-cell">Date of Death</TableHead>
            <TableHead className="hidden lg:table-cell">Location</TableHead>
            <TableHead className="hidden xl:table-cell">Manner</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="hidden lg:table-cell">Investigator</TableHead>
            <TableHead className="w-10" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((c) => {
            const investigator = getUserById(c.investigatorId);
            return (
              <TableRow key={c.id}>
                <TableCell>
                  <Link href={`/cases/${c.id}`} className="font-medium text-primary hover:underline">
                    {c.caseNumber}
                  </Link>
                </TableCell>
                <TableCell className="font-medium">{c.decedentName}</TableCell>
                <TableCell className="hidden md:table-cell text-muted-foreground">
                  {new Date(c.dateOfDeath).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                </TableCell>
                <TableCell className="hidden lg:table-cell text-muted-foreground">{c.location}</TableCell>
                <TableCell className="hidden xl:table-cell text-muted-foreground">{c.mannerOfDeath}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={statusVariant[c.status]}>{c.status}</Badge>
                </TableCell>
                <TableCell className="hidden lg:table-cell text-muted-foreground">
                  {investigator?.name ?? "—"}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Actions</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/cases/${c.id}`}>
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href={`/cases/${c.id}/edit`}>
                          <Pencil className="mr-2 h-4 w-4" />
                          Edit Case
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => toast.success("PDF exported", { description: `${c.caseNumber} report downloaded.` })}>
                        <FileText className="mr-2 h-4 w-4" />
                        Export PDF
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
