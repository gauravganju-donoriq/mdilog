import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Heart, Pill, Building2 } from "lucide-react";
import { type CaseRecord, getMedicalHistory } from "@/lib/data";

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
      <span className="text-sm font-medium text-muted-foreground w-40 shrink-0">{label}</span>
      <span className="text-sm">{value}</span>
    </div>
  );
}

export function HistoryTab({ caseData }: { caseData: CaseRecord }) {
  const history = getMedicalHistory(caseData.id);

  if (!history) {
    return (
      <Card>
        <CardContent className="flex h-40 items-center justify-center text-muted-foreground">
          No medical history data recorded for this case.
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Heart className="h-4 w-4 text-primary" />
              Pre-existing Conditions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {history.conditions.map((condition) => (
                <Badge key={condition} variant="outline" className="text-xs py-1">
                  {condition}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Key Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <InfoRow label="Primary Physician" value={history.primaryPhysician} />
            <InfoRow label="Allergies" value={history.allergies} />
            <Separator />
            <InfoRow label="Last Seen Alive" value={history.lastSeenAlive} />
            <InfoRow label="Last Meal" value={history.lastMealInfo} />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Pill className="h-4 w-4 text-primary" />
            Medications
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Medication</TableHead>
                  <TableHead>Dosage</TableHead>
                  <TableHead className="hidden md:table-cell">Prescriber</TableHead>
                  <TableHead className="hidden sm:table-cell">Last Filled</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {history.medications.map((med) => (
                  <TableRow key={med.name}>
                    <TableCell className="font-medium">{med.name}</TableCell>
                    <TableCell className="text-muted-foreground">{med.dosage}</TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground">{med.prescriber}</TableCell>
                    <TableCell className="hidden sm:table-cell text-muted-foreground">{med.lastFilled}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {history.hospitalRecords.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Building2 className="h-4 w-4 text-primary" />
              Hospital Records
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {history.hospitalRecords.map((record, i) => (
                <AccordionItem key={i} value={`record-${i}`}>
                  <AccordionTrigger className="text-sm">
                    <div className="flex items-center gap-3">
                      <span className="font-medium">{record.facility}</span>
                      <Badge variant="secondary" className="text-[10px]">{record.dateRange}</Badge>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">{record.summary}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
