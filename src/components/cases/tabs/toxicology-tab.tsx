import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, FlaskConical } from "lucide-react";
import { type CaseRecord, getToxicology } from "@/lib/data";

const pipelineSteps = ["Ordered", "Collected", "Submitted", "Results"] as const;

export function ToxicologyTab({ caseData }: { caseData: CaseRecord }) {
  const tox = getToxicology(caseData.id);

  if (!tox) {
    return (
      <Card>
        <CardContent className="flex h-40 items-center justify-center text-muted-foreground">
          {caseData.toxicologyStatus === "N/A"
            ? "Toxicology not applicable for this case."
            : "No toxicology data recorded yet."}
        </CardContent>
      </Card>
    );
  }

  const currentStep = pipelineSteps.indexOf(tox.status);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Processing Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2">
            {pipelineSteps.map((step, i) => {
              const completed = i <= currentStep;
              return (
                <div key={step} className="flex flex-1 items-center">
                  <div className="flex flex-col items-center gap-1.5 flex-1">
                    <div className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-medium ${
                      completed ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                    }`}>
                      {completed ? <CheckCircle2 className="h-3.5 w-3.5" /> : i + 1}
                    </div>
                    <span className={`text-[11px] ${completed ? "text-primary font-medium" : "text-muted-foreground"}`}>
                      {step}
                    </span>
                  </div>
                  {i < pipelineSteps.length - 1 && (
                    <div className={`h-0.5 w-full ${i < currentStep ? "bg-primary" : "bg-muted"}`} />
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <FlaskConical className="h-4 w-4 text-primary" />
            Specimens & Results
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Specimen Type</TableHead>
                  <TableHead>Collection Date</TableHead>
                  <TableHead>Lab</TableHead>
                  <TableHead>Result</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tox.specimens.map((spec) => (
                  <TableRow key={spec.type}>
                    <TableCell className="font-medium">{spec.type}</TableCell>
                    <TableCell className="text-muted-foreground">{spec.collectionDate}</TableCell>
                    <TableCell className="text-muted-foreground">{spec.lab}</TableCell>
                    <TableCell>
                      <Badge variant={spec.result === "Pending" ? "secondary" : "outline"} className="text-xs">
                        {spec.result}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Overall Findings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm leading-relaxed rounded-md bg-muted/50 p-3">{tox.overallFindings}</p>
          {tox.icdCodes.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">ICD Codes</p>
              <div className="flex flex-wrap gap-2">
                {tox.icdCodes.map((code) => (
                  <Badge key={code} variant="outline" className="bg-primary/5 text-primary border-primary/20 text-xs font-mono">
                    {code}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
