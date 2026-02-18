
"use client"

import * as React from "react"
import { 
  Building2, 
  Shield, 
  Bell, 
  Key, 
  Globe, 
  UserPlus, 
  Trash2, 
  Save 
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function SettingsPage() {
  return (
    <div className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your organization and account preferences.</p>
      </div>

      <Tabs defaultValue="organization" className="space-y-6">
        <TabsList className="bg-white p-1 rounded-xl shadow-sm border h-11">
          <TabsTrigger value="organization" className="gap-2">
            <Building2 className="size-4" /> Organization
          </TabsTrigger>
          <TabsTrigger value="team" className="gap-2">
            <UserPlus className="size-4" /> Team
          </TabsTrigger>
          <TabsTrigger value="api" className="gap-2">
            <Key className="size-4" /> API Keys
          </TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2">
            <Bell className="size-4" /> Notifications
          </TabsTrigger>
          <TabsTrigger value="security" className="gap-2">
            <Shield className="size-4" /> Security
          </TabsTrigger>
        </TabsList>

        <TabsContent value="organization">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Organization Profile</CardTitle>
                <CardDescription>Update your company details and workspace information.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-6 pb-6 border-b">
                  <Avatar className="size-20 border-4 border-white shadow-lg">
                    <AvatarImage src="https://picsum.photos/seed/org/200" />
                    <AvatarFallback>AC</AvatarFallback>
                  </Avatar>
                  <div className="space-y-2">
                    <Button variant="outline" size="sm">Change Logo</Button>
                    <p className="text-xs text-muted-foreground">JPG, PNG or GIF. Max size 2MB.</p>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="org-name">Organization Name</Label>
                    <Input id="org-name" defaultValue="Acme Corp" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="org-email">Support Email</Label>
                    <Input id="org-email" type="email" defaultValue="support@acme.com" />
                  </div>
                  <div className="space-y-2">
                    <Label>Default Currency</Label>
                    <Select defaultValue="usd">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="usd">USD - US Dollar</SelectItem>
                        <SelectItem value="inr">INR - Indian Rupee</SelectItem>
                        <SelectItem value="eur">EUR - Euro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Default Language</Label>
                    <Select defaultValue="en">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en">English (US)</SelectItem>
                        <SelectItem value="es">Spanish</SelectItem>
                        <SelectItem value="fr">French</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="bg-muted/30 border-t py-4">
                <Button className="ml-auto gap-2">
                  <Save className="size-4" /> Save Changes
                </Button>
              </CardFooter>
            </Card>

            <Card className="border-destructive/20 bg-destructive/5">
              <CardHeader>
                <CardTitle className="text-destructive">Danger Zone</CardTitle>
                <CardDescription>Irreversible actions for your organization.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">Delete Workspace</p>
                    <p className="text-sm text-muted-foreground">Once you delete a workspace, there is no going back. Please be certain.</p>
                  </div>
                  <Button variant="destructive" className="gap-2">
                    <Trash2 className="size-4" /> Delete Acme Corp
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="api">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>API Access Tokens</CardTitle>
                  <CardDescription>Manage keys to access VoiceFlow AI programmatically.</CardDescription>
                </div>
                <Button variant="outline" size="sm">Generate New Key</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Production Key", key: "vf_live_••••••••••••••••••••", created: "Oct 12, 2024", lastUsed: "2 mins ago" },
                  { name: "Development Hook", key: "vf_test_••••••••••••••••••••", created: "Nov 01, 2024", lastUsed: "Never" },
                ].map((key) => (
                  <div key={key.name} className="flex items-center justify-between p-4 border rounded-xl bg-muted/20">
                    <div className="space-y-1">
                      <p className="font-semibold text-sm">{key.name}</p>
                      <p className="font-mono text-xs text-muted-foreground">{key.key}</p>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="text-xs text-muted-foreground">Created {key.created}</p>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm" className="h-7 text-xs">Copy</Button>
                        <Button variant="ghost" size="sm" className="h-7 text-xs text-destructive">Revoke</Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Control how and when you receive alerts.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Billing Alerts</h3>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Low Credit Warning</Label>
                    <p className="text-xs text-muted-foreground">Notify when balance falls below 500 credits.</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Invoices Generated</Label>
                    <p className="text-xs text-muted-foreground">Receive a PDF copy of all new invoices.</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
              
              <div className="pt-6 border-t space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Campaign Alerts</h3>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Campaign Completed</Label>
                    <p className="text-xs text-muted-foreground">Get a summary report when a call run finishes.</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>High Sentiment Detection</Label>
                    <p className="text-xs text-muted-foreground">Alert when positive leads are detected in real-time.</p>
                  </div>
                  <Switch />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
