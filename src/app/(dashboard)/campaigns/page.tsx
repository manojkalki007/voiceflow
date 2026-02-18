
"use client"

import * as React from "react"
import { 
  Megaphone, 
  Plus, 
  Search, 
  Play, 
  Pause, 
  Trash2, 
  Users, 
  Calendar,
  Upload,
  Loader2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { cn } from "@/lib/utils"

const campaignsData = [
  { 
    id: "CP-101", 
    name: "Q4 Customer Feedback", 
    agent: "SupportBot", 
    status: "Running", 
    progress: 68, 
    contacts: 1200, 
    success: 450,
    created: "2024-10-20"
  },
  { 
    id: "CP-102", 
    name: "Winter Sales Outreach", 
    agent: "SalesBot v2", 
    status: "Paused", 
    progress: 25, 
    contacts: 5000, 
    success: 120,
    created: "2024-10-22"
  },
  { 
    id: "CP-103", 
    name: "Webinar RSVPs", 
    agent: "Lead Qualifier", 
    status: "Completed", 
    progress: 100, 
    contacts: 850, 
    success: 320,
    created: "2024-09-15"
  },
]

export default function CampaignsPage() {
  const [mounted, setMounted] = React.useState(false)
  const [isCreating, setIsCreating] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Campaigns</h1>
          <p className="text-muted-foreground">Manage automated call runs and track outreach progress.</p>
        </div>
        <Dialog open={isCreating} onOpenChange={setIsCreating}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="size-4" />
              New Campaign
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Launch New Campaign</DialogTitle>
              <DialogDescription>
                Configure your call run by selecting an agent and uploading targets.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Campaign Name</Label>
                <Input id="name" placeholder="e.g. November Sales Blitz" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>AI Agent</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select an agent" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sales">SalesBot v2</SelectItem>
                      <SelectItem value="support">SupportBot</SelectItem>
                      <SelectItem value="qualifier">Lead Qualifier</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Schedule</Label>
                  <Select defaultValue="immediate">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="immediate">Start Immediately</SelectItem>
                      <SelectItem value="scheduled">Schedule for later</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-4">
                <Label>Contacts (CSV)</Label>
                <div className="border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center gap-2 hover:bg-accent/5 transition-colors cursor-pointer">
                  <Upload className="size-8 text-muted-foreground mb-2" />
                  <p className="font-medium">Drop your CSV here or click to upload</p>
                  <p className="text-xs text-muted-foreground">Columns: name, phone (required), email, custom_1...</p>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreating(false)}>Save Draft</Button>
              <Button onClick={() => setIsCreating(false)}>Launch Campaign</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        {[
          { label: "Active Campaigns", value: "4", icon: Play, color: "text-blue-600" },
          { label: "Total Contacts", value: "12.4k", icon: Users, color: "text-primary" },
          { label: "Avg. Success Rate", value: "32%", icon: Megaphone, color: "text-green-600" },
          { label: "Scheduled Runs", value: "2", icon: Calendar, color: "text-amber-600" },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-medium uppercase text-muted-foreground">{stat.label}</CardTitle>
              <stat.icon className={cn("size-4", stat.color)} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Campaigns</CardTitle>
              <CardDescription>Track the live status of your automated outreach.</CardDescription>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input className="pl-10" placeholder="Search campaigns..." />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Campaign</TableHead>
                <TableHead>Agent</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Progress</TableHead>
                <TableHead>Stats</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {campaignsData.map((campaign) => (
                <TableRow key={campaign.id}>
                  <TableCell>
                    <div className="font-medium">{campaign.name}</div>
                    <div className="text-xs text-muted-foreground">{campaign.id} • Created {campaign.created}</div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="font-normal">{campaign.agent}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant={campaign.status === "Running" ? "default" : "outline"}
                      className={cn(
                        campaign.status === "Running" && "bg-blue-100 text-blue-700 hover:bg-blue-200",
                        campaign.status === "Completed" && "bg-green-100 text-green-700 hover:bg-green-200"
                      )}
                    >
                      {campaign.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="w-[200px]">
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[10px] font-medium uppercase text-muted-foreground">
                        <span>{campaign.progress}%</span>
                        <span>{campaign.contacts} total</span>
                      </div>
                      <Progress value={campaign.progress} className="h-1.5" />
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm font-medium">{campaign.success} Successful</div>
                    <div className="text-xs text-muted-foreground">{Math.round((campaign.success / campaign.contacts) * 100)}% conversion</div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon">
                        {campaign.status === "Running" ? <Pause className="size-4" /> : <Play className="size-4" />}
                      </Button>
                      <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10">
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
