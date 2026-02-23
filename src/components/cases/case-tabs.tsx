"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { type CaseRecord } from "@/lib/data";
import { OverviewTab } from "./tabs/overview-tab";
import { SceneTab } from "./tabs/scene-tab";
import { ExamTab } from "./tabs/exam-tab";
import { HistoryTab } from "./tabs/history-tab";
import { ToxicologyTab } from "./tabs/toxicology-tab";
import { AutopsyTab } from "./tabs/autopsy-tab";
import { EvidenceTab } from "./tabs/evidence-tab";
import { CertificationTab } from "./tabs/certification-tab";
import { ActivityAuditTab } from "./tabs/activity-tab";

const tabs = [
  { value: "overview", label: "Overview" },
  { value: "scene", label: "Scene" },
  { value: "exam", label: "Exam" },
  { value: "history", label: "History" },
  { value: "toxicology", label: "Toxicology" },
  { value: "autopsy", label: "Autopsy" },
  { value: "evidence", label: "Evidence" },
  { value: "certification", label: "Certification" },
  { value: "activity", label: "Activity" },
];

export function CaseTabs({ caseData }: { caseData: CaseRecord }) {
  return (
    <Tabs defaultValue="overview" className="space-y-4">
      <ScrollArea className="w-full">
        <TabsList className="inline-flex w-max">
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>

      <TabsContent value="overview"><OverviewTab caseData={caseData} /></TabsContent>
      <TabsContent value="scene"><SceneTab caseData={caseData} /></TabsContent>
      <TabsContent value="exam"><ExamTab caseData={caseData} /></TabsContent>
      <TabsContent value="history"><HistoryTab caseData={caseData} /></TabsContent>
      <TabsContent value="toxicology"><ToxicologyTab caseData={caseData} /></TabsContent>
      <TabsContent value="autopsy"><AutopsyTab caseData={caseData} /></TabsContent>
      <TabsContent value="evidence"><EvidenceTab caseData={caseData} /></TabsContent>
      <TabsContent value="certification"><CertificationTab caseData={caseData} /></TabsContent>
      <TabsContent value="activity"><ActivityAuditTab caseData={caseData} /></TabsContent>
    </Tabs>
  );
}
