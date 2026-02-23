import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cases, getUserById, type CaseStatus } from "@/lib/data";

const statusVariant: Record<CaseStatus, string> = {
  Open: "bg-primary/10 text-primary border-primary/20",
  "Under Review": "bg-amber-50 text-amber-700 border-amber-200",
  Pending: "bg-slate-100 text-slate-600 border-slate-200",
  Closed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Archived: "bg-slate-50 text-slate-400 border-slate-200",
};

export function RecentCases() {
  const recentCases = cases.slice(0, 6);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-base">Recent Cases</CardTitle>
          <CardDescription>Latest cases in the system</CardDescription>
        </div>
        <Link
          href="/cases"
          className="text-sm font-medium text-primary hover:underline"
        >
          View all
        </Link>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Case #</TableHead>
              <TableHead>Decedent</TableHead>
              <TableHead className="hidden md:table-cell">Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden lg:table-cell">
                Investigator
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentCases.map((c) => {
              const investigator = getUserById(c.investigatorId);
              return (
                <TableRow key={c.id}>
                  <TableCell>
                    <Link
                      href={`/cases/${c.id}`}
                      className="font-medium text-primary hover:underline"
                    >
                      {c.caseNumber}
                    </Link>
                  </TableCell>
                  <TableCell className="font-medium">
                    {c.decedentName}
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">
                    {new Date(c.dateOfDeath).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={statusVariant[c.status]}
                    >
                      {c.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-muted-foreground">
                    {investigator?.name ?? "—"}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
