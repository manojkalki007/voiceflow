
"use client"

import * as React from "react"
import { Database, Plus, CheckCircle2, Cloud, ExternalLink, Settings } from "lucide-react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

const crms = [
  { 
    id: "salesforce", 
    name: "Salesforce", 
    logo: "https://picsum.photos/seed/salesforce/64/64", 
    status: "Connected", 
    description: "Sync leads, contacts, and call activities directly to Salesforce objects." 
  },
  { 
    id: "zoho", 
    name: "Zoho CRM", 
    logo: "https://picsum.photos/seed/zoho/64/64", 
    status: "Disconnected", 
    description: "Automate Zoho CRM workflows based on VoiceFlow call outcomes." 
  },
  { 
    id: "hubspot", 
    name: "HubSpot", 
    logo: "https://picsum.photos/seed/hubspot/64/64", 
    status: "Disconnected", 
    description: "Update HubSpot timelines with call transcripts and AI summaries." 
  },
  { 
    id: "webhook", 
    name: "Custom Webhook", 
    logo: "https://picsum.photos/seed/api/64/64", 
    status: "Disconnected", 
    description: "Push call data to any endpoint via secure REST API webhooks." 
  },
]

export default function CRMPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">CRM Integrations</h1>
        <p className="text-muted-foreground">Sync your AI call data with your existing business tools.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {crms.map((crm) => (
          <Card key={crm.id} className={cn("overflow-hidden", crm.status === "Connected" && "border-primary/40")}>
            <CardHeader className="flex flex-row items-center gap-4 space-y-0">
              <div className="size-12 rounded-xl border bg-white flex items-center justify-center p-2">
                <Cloud className="size-6 text-muted-foreground" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <CardTitle>{crm.name}</CardTitle>
                  <Badge variant={crm.status === "Connected" ? "default" : "secondary"}>
                    {crm.status}
                  </Badge>
                </div>
                <CardDescription className="line-clamp-1">{crm.description}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="pt-2">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <Label htmlFor={`${crm.id}-sync`} className="cursor-pointer">Real-time Lead Sync</Label>
                  <Switch id={`${crm.id}-sync`} disabled={crm.status !== "Connected"} checked={crm.status === "Connected"} />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <Label htmlFor={`${crm.id}-transcript`} className="cursor-pointer">Upload Transcripts</Label>
                  <Switch id={`${crm.id}-transcript`} disabled={crm.status !== "Connected"} checked={crm.status === "Connected"} />
                </div>
              </div>
            </CardContent>
            <CardFooter className="bg-muted/30 border-t py-3 flex justify-between">
              {crm.status === "Connected" ? (
                <>
                  <Button variant="ghost" size="sm" className="gap-2">
                    <Settings className="size-4" /> Configuration
                  </Button>
                  <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive/10">Disconnect</Button>
                </>
              ) : (
                <Button className="w-full gap-2">
                  <Plus className="size-4" /> Connect {crm.name}
                </Button>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Sync Settings</CardTitle>
          <CardDescription>Global preferences for how data is pushed to external systems.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <h4 className="font-semibold text-sm">Lead Capture Trigger</h4>
              <p className="text-xs text-muted-foreground mb-4">When should we push a new lead to your CRM?</p>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Switch id="trigger-any" defaultChecked />
                  <Label htmlFor="trigger-any">Any connected call</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="trigger-interested" defaultChecked />
                  <Label htmlFor="trigger-interested">Only if AI detects "Interested" intent</Label>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-sm">Data Fields</h4>
              <p className="text-xs text-muted-foreground mb-4">Select which AI data points to include in the CRM record.</p>
              <div className="grid grid-cols-2 gap-2">
                {["Transcript", "Sentiment", "Duration", "Summary", "Agent Name", "Lead Score"].map(field => (
                  <div key={field} className="flex items-center space-x-2">
                    <Switch id={field} defaultChecked />
                    <Label htmlFor={field} className="text-xs">{field}</Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(" ")
}
