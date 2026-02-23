import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { MapPin, Cloud, FileImage } from "lucide-react";
import { type CaseRecord } from "@/lib/data";

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
      <span className="text-sm font-medium text-muted-foreground w-40 shrink-0">{label}</span>
      <span className="text-sm">{value}</span>
    </div>
  );
}

export function SceneTab({ caseData }: { caseData: CaseRecord }) {
  const placeholders = Array.from({ length: Math.min(caseData.attachmentCount, 6) }, (_, i) => i + 1);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <MapPin className="h-4 w-4 text-primary" />
            Scene Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <InfoRow label="Scene Type" value={caseData.sceneType} />
          <InfoRow label="Address" value={caseData.sceneAddress} />
          <InfoRow label="County" value={caseData.county} />
          <InfoRow label="Jurisdiction" value={caseData.location} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Cloud className="h-4 w-4 text-primary" />
            Conditions & Observations
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-md border p-3 text-center">
              <p className="text-xs font-medium text-muted-foreground">Temperature</p>
              <p className="text-lg font-semibold">38°F</p>
            </div>
            <div className="rounded-md border p-3 text-center">
              <p className="text-xs font-medium text-muted-foreground">Weather</p>
              <p className="text-lg font-semibold">Overcast</p>
            </div>
            <div className="rounded-md border p-3 text-center">
              <p className="text-xs font-medium text-muted-foreground">Body Temp</p>
              <p className="text-lg font-semibold">82°F</p>
            </div>
          </div>
          <Separator />
          <div className="space-y-1.5">
            <span className="text-sm font-medium text-muted-foreground">Scene Conditions</span>
            <p className="text-sm leading-relaxed rounded-md bg-muted/50 p-3">{caseData.sceneConditions}</p>
          </div>
          <div className="space-y-1.5">
            <span className="text-sm font-medium text-muted-foreground">Initial Observations</span>
            <p className="text-sm leading-relaxed rounded-md bg-muted/50 p-3">{caseData.initialObservations}</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <FileImage className="h-4 w-4 text-primary" />
            Scene Photographs
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {placeholders.map((i) => (
              <div key={i} className="flex aspect-video flex-col items-center justify-center rounded-lg border-2 border-dashed bg-muted/30 text-muted-foreground">
                <FileImage className="h-8 w-8 mb-2 opacity-40" />
                <span className="text-xs">Scene Photo {i}</span>
              </div>
            ))}
          </div>
          {caseData.attachmentCount > 6 && (
            <p className="mt-3 text-sm text-muted-foreground">+ {caseData.attachmentCount - 6} more photos</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
