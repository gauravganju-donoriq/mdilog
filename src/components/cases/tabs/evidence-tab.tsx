import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Paperclip, FileImage, Package } from "lucide-react";
import { type CaseRecord, getPropertyItems, getSpecimens } from "@/lib/data";

const dispositionColors: Record<string, string> = {
  Released: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Retained: "bg-amber-50 text-amber-700 border-amber-200",
  Destroyed: "bg-red-50 text-red-700 border-red-200",
  "In Custody": "bg-primary/10 text-primary border-primary/20",
};

export function EvidenceTab({ caseData }: { caseData: CaseRecord }) {
  const property = getPropertyItems(caseData.id);
  const caseSpecimens = getSpecimens(caseData.id);
  const photoCount = Math.min(caseData.attachmentCount, 8);
  const placeholders = Array.from({ length: photoCount }, (_, i) => i + 1);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <FileImage className="h-4 w-4 text-primary" />
            Photographs & Documents
            <Badge variant="secondary" className="ml-1 text-xs">{caseData.attachmentCount}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {placeholders.map((i) => (
              <div key={i} className="flex aspect-square flex-col items-center justify-center rounded-lg border-2 border-dashed bg-muted/30 text-muted-foreground">
                <FileImage className="h-8 w-8 mb-2 opacity-40" />
                <span className="text-xs">Scene Photo {i}</span>
              </div>
            ))}
          </div>
          {caseData.attachmentCount > 8 && (
            <p className="mt-3 text-sm text-muted-foreground">+ {caseData.attachmentCount - 8} more attachments</p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Package className="h-4 w-4 text-primary" />
            Property Log
            <Badge variant="secondary" className="ml-1 text-xs">{property.length}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {property.length === 0 ? (
            <p className="text-sm text-muted-foreground">No property items logged.</p>
          ) : (
            <div className="rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Description</TableHead>
                    <TableHead>Disposition</TableHead>
                    <TableHead className="hidden md:table-cell">Released To</TableHead>
                    <TableHead className="hidden sm:table-cell">Date Logged</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {property.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.description}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={`text-xs ${dispositionColors[item.disposition] ?? ""}`}>
                          {item.disposition}
                        </Badge>
                      </TableCell>
                      <TableCell className="hidden md:table-cell text-muted-foreground">
                        {item.releasedTo || "—"}
                      </TableCell>
                      <TableCell className="hidden sm:table-cell text-muted-foreground">{item.dateLogged}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Paperclip className="h-4 w-4 text-primary" />
            Specimens &amp; Chain of Custody
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {caseSpecimens.length === 0 ? (
            <p className="text-sm text-muted-foreground">No specimens logged.</p>
          ) : (
            caseSpecimens.map((spec) => (
              <div key={spec.id} className="rounded-lg border p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{spec.type}</span>
                    <Badge variant="secondary" className="text-[10px]">{spec.status}</Badge>
                  </div>
                  <span className="text-xs text-muted-foreground">Lab: {spec.labSubmittedTo}</span>
                </div>
                <div className="text-xs text-muted-foreground">
                  Collected by {spec.collectedBy} on {spec.collectedDate}
                </div>
                <div className="ml-4 border-l-2 border-muted pl-4 space-y-2">
                  {spec.chainOfCustody.map((entry, i) => (
                    <div key={i} className="text-xs">
                      <span className="font-medium">{new Date(entry.date).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</span>
                      <span className="text-muted-foreground"> — {entry.from} → {entry.to} ({entry.purpose})</span>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
