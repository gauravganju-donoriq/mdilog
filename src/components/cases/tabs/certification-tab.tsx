"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { FileCheck, ShieldCheck, CheckSquare } from "lucide-react";
import { type CaseRecord, getDeathCertificate } from "@/lib/data";

const certStatusColors: Record<string, string> = {
  Draft: "bg-amber-50 text-amber-700 border-amber-200",
  "Pending Review": "bg-primary/10 text-primary border-primary/20",
  Signed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Filed: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export function CertificationTab({ caseData }: { caseData: CaseRecord }) {
  const cert = getDeathCertificate(caseData.id);

  if (!cert) {
    return (
      <Card>
        <CardContent className="flex h-40 items-center justify-center text-muted-foreground">
          No death certificate has been drafted for this case yet.
        </CardContent>
      </Card>
    );
  }

  const causeLines = [cert.causeOfDeathLine1, cert.causeOfDeathLine2, cert.causeOfDeathLine3, cert.causeOfDeathLine4].filter(Boolean);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <FileCheck className="h-4 w-4 text-primary" />
            Death Certificate
            <Badge variant="outline" className={`ml-2 text-xs ${certStatusColors[cert.status] ?? ""}`}>
              {cert.status}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border bg-card p-6 space-y-4">
            <div className="text-center border-b pb-3">
              <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Certificate of Death</p>
              <p className="text-sm font-medium mt-1">{caseData.decedentName}</p>
              <p className="text-xs text-muted-foreground">{caseData.caseNumber}</p>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Cause of Death</p>
              {causeLines.map((line, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted text-[10px] font-medium text-muted-foreground">
                    {String.fromCharCode(97 + i)}
                  </span>
                  <div className="flex-1 border-b border-dashed pb-1">
                    <p className="text-sm">{line}</p>
                    {i > 0 && <p className="text-[10px] text-muted-foreground">Due to, or as a consequence of:</p>}
                  </div>
                </div>
              ))}
            </div>

            {cert.contributingConditions && (
              <div className="space-y-1">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Other Significant Conditions Contributing to Death
                </p>
                <p className="text-sm">{cert.contributingConditions}</p>
              </div>
            )}

            <Separator />

            <div className="grid gap-4 sm:grid-cols-2 text-sm">
              <div>
                <p className="text-xs font-medium text-muted-foreground">Manner of Death</p>
                <p className="font-medium">{caseData.mannerOfDeath}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">Certifier</p>
                <p className="font-medium">{cert.certifierName}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">Date of Certification</p>
                <p>{cert.dateOfCertification || "Not yet certified"}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">Filed Date</p>
                <p>{cert.filedDate || "Not yet filed"}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <ShieldCheck className="h-4 w-4 text-primary" />
              Cremation Permit
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <p className="text-sm font-medium">Cremation Authorization</p>
                <p className="text-xs text-muted-foreground">
                  {cert.cremationApproved ? "Approved — no hold on remains" : "Not approved — review required"}
                </p>
              </div>
              <Switch checked={cert.cremationApproved} disabled />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <CheckSquare className="h-4 w-4 text-primary" />
              Public Health Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: "Reportable Disease", checked: false },
              { label: "Organ/Tissue Donor Referral", checked: true },
              { label: "Law Enforcement Notification", checked: caseData.mannerOfDeath === "Homicide" },
              { label: "Public Health Department", checked: false },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <Label className="text-sm">{item.label}</Label>
                <Switch checked={item.checked} disabled />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
