import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Microscope } from "lucide-react";
import { type CaseRecord, getAutopsy, getUserById } from "@/lib/data";

export function AutopsyTab({ caseData }: { caseData: CaseRecord }) {
  const autopsy = getAutopsy(caseData.id);

  if (!autopsy) {
    return (
      <Card>
        <CardContent className="flex h-40 items-center justify-center text-muted-foreground">
          {caseData.autopsyStatus === "Waived"
            ? "Autopsy was waived for this case."
            : caseData.autopsyStatus === "Scheduled"
            ? "Autopsy is scheduled. Findings will appear here after completion."
            : "No autopsy data recorded yet."}
        </CardContent>
      </Card>
    );
  }

  const pathologist = getUserById(caseData.pathologistId);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Microscope className="h-4 w-4 text-primary" />
            Autopsy Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <div>
              <span className="font-medium text-muted-foreground">Date: </span>
              <span>{autopsy.date}</span>
            </div>
            <div>
              <span className="font-medium text-muted-foreground">Performed By: </span>
              <span>{autopsy.performedBy}</span>
            </div>
            <div>
              <span className="font-medium text-muted-foreground">Status: </span>
              <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 text-xs">
                Complete
              </Badge>
            </div>
          </div>
          <Separator />
          <div className="space-y-1.5">
            <span className="text-sm font-medium text-muted-foreground">External Findings</span>
            <p className="text-sm leading-relaxed rounded-md bg-muted/50 p-3">{autopsy.externalFindings}</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Internal Findings by Organ System</CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="multiple" className="w-full">
            {autopsy.internalFindings.map((organ) => (
              <AccordionItem key={organ.system} value={organ.system}>
                <AccordionTrigger className="text-sm font-medium">{organ.system}</AccordionTrigger>
                <AccordionContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">{organ.findings}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Microscopic Findings</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed rounded-md bg-muted/50 p-3">{autopsy.microscopicFindings}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Neuropathology</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed rounded-md bg-muted/50 p-3">{autopsy.neuropathology}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Pathologist Opinion</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border-l-4 border-primary bg-primary/5 p-4">
            <p className="text-sm leading-relaxed italic">{autopsy.opinion}</p>
            <p className="mt-3 text-xs font-medium text-muted-foreground">— {pathologist?.name ?? autopsy.performedBy}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
