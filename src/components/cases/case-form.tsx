"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { users, type CaseRecord } from "@/lib/data";

interface CaseFormProps {
  initialData?: CaseRecord;
  mode: "create" | "edit";
}

export function CaseForm({ initialData, mode }: CaseFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const investigators = users.filter((u) => u.role === "Investigator");
  const pathologists = users.filter((u) => u.role === "Pathologist");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (mode === "create") {
        toast.success("Case created successfully", { description: "The new case has been added to the system." });
        router.push("/cases");
      } else {
        toast.success("Case updated successfully", { description: "Changes have been saved." });
        router.push(`/cases/${initialData?.id}`);
      }
    }, 800);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Decedent Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" defaultValue={initialData?.decedentName} placeholder="Last, First Middle" required />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input id="age" type="number" defaultValue={initialData?.age} placeholder="0" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="sex">Sex</Label>
                <Select defaultValue={initialData?.sex}>
                  <SelectTrigger id="sex"><SelectValue placeholder="Sex" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="race">Race</Label>
                <Input id="race" defaultValue={initialData?.race} placeholder="Race" required />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Death & Scene Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="dod">Date of Death</Label>
              <Input id="dod" type="date" defaultValue={initialData?.dateOfDeath} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sceneType">Scene Type</Label>
              <Select defaultValue={initialData?.sceneType}>
                <SelectTrigger id="sceneType"><SelectValue placeholder="Select type" /></SelectTrigger>
                <SelectContent>
                  {["Residence", "Roadway", "Workplace", "Outdoor", "Hospital", "Nursing Facility", "Hospice", "Other"].map((t) => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="location">Location / County</Label>
              <Input id="location" defaultValue={initialData?.location} placeholder="e.g. Franklin County, WA" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Scene Address</Label>
              <Input id="address" defaultValue={initialData?.sceneAddress} placeholder="Full address" required />
            </div>
          </div>
          <Separator />
          <div className="space-y-2">
            <Label htmlFor="conditions">Scene Conditions</Label>
            <Textarea id="conditions" defaultValue={initialData?.sceneConditions} placeholder="Describe the scene conditions..." rows={3} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="observations">Initial Observations</Label>
            <Textarea id="observations" defaultValue={initialData?.initialObservations} placeholder="Initial observations at scene..." rows={3} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Next of Kin</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="nokName">Name</Label>
              <Input id="nokName" defaultValue={initialData?.nextOfKin} placeholder="Full name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="nokRelation">Relationship</Label>
              <Input id="nokRelation" defaultValue={initialData?.nextOfKinRelation} placeholder="e.g. Spouse" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="nokPhone">Phone</Label>
              <Input id="nokPhone" defaultValue={initialData?.nextOfKinPhone} placeholder="(xxx) xxx-xxxx" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Assignment</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="investigator">Investigator</Label>
              <Select defaultValue={initialData?.investigatorId}>
                <SelectTrigger id="investigator"><SelectValue placeholder="Assign investigator" /></SelectTrigger>
                <SelectContent>
                  {investigators.map((u) => (
                    <SelectItem key={u.id} value={u.id}>{u.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="pathologist">Pathologist</Label>
              <Select defaultValue={initialData?.pathologistId}>
                <SelectTrigger id="pathologist"><SelectValue placeholder="Assign pathologist" /></SelectTrigger>
                <SelectContent>
                  {pathologists.map((u) => (
                    <SelectItem key={u.id} value={u.id}>{u.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
        <Button type="submit" disabled={loading}>
          {loading ? "Saving..." : mode === "create" ? "Create Case" : "Save Changes"}
        </Button>
      </div>
    </form>
  );
}
