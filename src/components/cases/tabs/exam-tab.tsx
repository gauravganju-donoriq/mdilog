import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Stethoscope } from "lucide-react";
import { type CaseRecord, getExternalExam } from "@/lib/data";

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
      <span className="text-sm font-medium text-muted-foreground w-44 shrink-0">{label}</span>
      <span className="text-sm">{value}</span>
    </div>
  );
}

export function ExamTab({ caseData }: { caseData: CaseRecord }) {
  const exam = getExternalExam(caseData.id);

  if (!exam) {
    return (
      <Card>
        <CardContent className="flex h-40 items-center justify-center text-muted-foreground">
          No external examination data recorded for this case.
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Stethoscope className="h-4 w-4 text-primary" />
            External Examination
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-1.5">
            <span className="text-sm font-medium text-muted-foreground">Body Description</span>
            <p className="text-sm leading-relaxed rounded-md bg-muted/50 p-3">{exam.bodyDescription}</p>
          </div>
          <InfoRow label="Clothing" value={exam.clothing} />
          <Separator />
          <InfoRow label="Lividity" value={exam.lividity} />
          <InfoRow label="Rigor Mortis" value={exam.rigor} />
          <Separator />
          <InfoRow label="Distinguishing Marks" value={exam.distinguishingMarks} />
          <InfoRow label="Decomposition" value={exam.decompositionNotes} />
        </CardContent>
      </Card>

      {exam.injuries.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              Injuries
              <Badge variant="destructive" className="text-[10px]">{exam.injuries.length}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Location</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead className="hidden md:table-cell">Description</TableHead>
                    <TableHead>Measurement</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {exam.injuries.map((injury, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-medium">{injury.location}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs">{injury.type}</Badge>
                      </TableCell>
                      <TableCell className="hidden md:table-cell text-muted-foreground">{injury.description}</TableCell>
                      <TableCell className="text-muted-foreground">{injury.measurement}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
