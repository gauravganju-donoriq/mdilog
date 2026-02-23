"use client";

import { toast } from "sonner";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Avatar className="h-16 w-16">
          <AvatarFallback className="bg-primary/10 text-primary text-lg font-medium">JR</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">James Rodriguez</h1>
          <div className="flex items-center gap-2 mt-1">
            <Badge variant="secondary">Investigator</Badge>
            <span className="text-sm text-muted-foreground">j.rodriguez@mdilog.com</span>
          </div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Personal Information</CardTitle>
          <CardDescription>Update your personal details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input id="fullName" defaultValue="James Rodriguez" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="j.rodriguez@mdilog.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" defaultValue="(509) 555-0200" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="agency">Agency</Label>
              <Input id="agency" defaultValue="Franklin County Coroner's Office" />
            </div>
          </div>
          <div className="flex justify-end">
            <Button onClick={() => toast.success("Profile updated")}>Save Changes</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Role & Permissions</CardTitle>
          <CardDescription>Your access level and permissions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Role</Label>
              <Input value="Investigator" disabled />
            </div>
            <div className="space-y-2">
              <Label>Access Level</Label>
              <Input value="Standard" disabled />
            </div>
          </div>
          <Separator />
          <div className="space-y-3">
            {[
              { label: "Create new cases", checked: true },
              { label: "Edit case details", checked: true },
              { label: "View toxicology results", checked: true },
              { label: "Sign death certificates", checked: false },
              { label: "Manage user accounts", checked: false },
              { label: "Export reports", checked: true },
            ].map((perm) => (
              <div key={perm.label} className="flex items-center justify-between">
                <Label className="text-sm">{perm.label}</Label>
                <Switch checked={perm.checked} disabled />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Integrations</CardTitle>
          <CardDescription>Connected external systems</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { label: "EDRS (Electronic Death Registration)", desc: "Connected to WA State EDRS", connected: true },
            { label: "Medical Records API", desc: "MIHIN health information network", connected: false },
          ].map((integration) => (
            <div key={integration.label} className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <p className="text-sm font-medium">{integration.label}</p>
                <p className="text-xs text-muted-foreground">{integration.desc}</p>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={integration.connected ? "default" : "secondary"} className="text-[10px]">
                  {integration.connected ? "Connected" : "Not Connected"}
                </Badge>
                <Switch checked={integration.connected} />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Security</CardTitle>
          <CardDescription>Update your password</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="currentPw">Current Password</Label>
              <Input id="currentPw" type="password" placeholder="Current password" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="newPw">New Password</Label>
              <Input id="newPw" type="password" placeholder="New password" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPw">Confirm Password</Label>
              <Input id="confirmPw" type="password" placeholder="Confirm password" />
            </div>
          </div>
          <div className="flex justify-end">
            <Button variant="outline" onClick={() => toast.success("Password updated")}>Update Password</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
