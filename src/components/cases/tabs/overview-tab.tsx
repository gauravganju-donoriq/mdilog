import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { User, Calendar, CheckCircle2 } from "lucide-react";
import { type CaseRecord, type CaseStatus, getUserById, getDeathCertificate } from "@/lib/data";

const workflowSteps = ["Initiated", "Investigation", "Review", "Certification", "Closed"];

function getWorkflowStep(status: CaseStatus): number {
  switch (status) {
    case "Open": return 1;
    case "Pending": return 1;
    case "Under Review": return 2;
    case "Closed": return 4;
    case "Archived": return 4;
    default: return 0;
  }
}

function InfoRow({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
      <span className="text-sm font-medium text-muted-foreground w-40 shrink-0">{label}</span>
      <span className="text-sm">{value}</span>
    </div>
  );
}

export function OverviewTab({ caseData }: { caseData: CaseRecord }) {
  const currentStep = getWorkflowStep(caseData.status);
  const investigator = getUserById(caseData.investigatorId);
  const pathologist = getUserById(caseData.pathologistId);
  const cert = getDeathCertificate(caseData.id);

  const initials = (name: string) => name.split(" ").map((w) => w[0]).join("").slice(0, 2);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Case Workflow</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            {workflowSteps.map((step, i) => {
              const completed = i < currentStep;
              const active = i === currentStep;
              return (
                <div key={step} className="flex flex-1 items-center">
                  <div className="flex flex-col items-center gap-1.5">
                    <div className={`flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-medium transition-colors ${
                      completed ? "border-primary bg-primary text-primary-foreground" :
                      active ? "border-primary bg-primary/10 text-primary" :
                      "border-muted-foreground/30 bg-muted/50 text-muted-foreground"
                    }`}>
                      {completed ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
                    </div>
                    <span className={`text-[11px] font-medium ${completed || active ? "text-primary" : "text-muted-foreground"}`}>
                      {step}
                    </span>
                  </div>
                  {i < workflowSteps.length - 1 && (
                    <div className={`mx-1 h-0.5 flex-1 ${completed ? "bg-primary" : "bg-muted-foreground/20"}`} />
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <User className="h-4 w-4 text-primary" />
              Demographics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <InfoRow label="Full Name" value={caseData.decedentName} />
            <InfoRow label="Age" value={caseData.age} />
            <InfoRow label="Sex" value={caseData.sex} />
            <InfoRow label="Race" value={caseData.race} />
            <Separator />
            <InfoRow label="Next of Kin" value={caseData.nextOfKin} />
            <InfoRow label="Relationship" value={caseData.nextOfKinRelation} />
            <InfoRow label="Contact" value={caseData.nextOfKinPhone} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Calendar className="h-4 w-4 text-primary" />
              Case Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <InfoRow label="Case Number" value={caseData.caseNumber} />
            <InfoRow label="Date of Death" value={caseData.dateOfDeath} />
            <InfoRow label="Date Reported" value={caseData.dateReported} />
            <InfoRow label="Manner of Death" value={caseData.mannerOfDeath} />
            <InfoRow label="Cause of Death" value={caseData.causeOfDeath} />
            <Separator />
            <InfoRow label="Toxicology" value={caseData.toxicologyStatus} />
            <InfoRow label="Autopsy" value={caseData.autopsyStatus} />
            {cert && <InfoRow label="Certificate" value={cert.status} />}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Assigned Team</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            {[investigator, pathologist].filter(Boolean).map((user) => (
              <div key={user!.id} className="flex items-center gap-3 rounded-lg border p-3 min-w-[220px]">
                <Avatar className="h-9 w-9">
                  <AvatarFallback className="bg-primary/10 text-primary text-xs font-medium">
                    {initials(user!.name)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">{user!.name}</p>
                  <Badge variant="secondary" className="text-[10px] mt-0.5">{user!.role}</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
