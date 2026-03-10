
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
  Loader2,
  Phone
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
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
import { useUser, useFirestore, useCollection } from "@/firebase"
import { collection, addDoc, serverTimestamp, query, orderBy } from "firebase/firestore"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

export default function CampaignsPage() {
  const { user } = useUser()
  const db = useFirestore()
  const { toast } = useToast()
  const [mounted, setMounted] = React.useState(false)
  const [isCreating, setIsCreating] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  // In prototype, derive orgId
  const orgId = user ? `org_${user.uid.substring(0, 5)}` : null
  
  const agentsQuery = React.useMemo(() => {
    if (!db || !orgId) return null
    return collection(db, "organizations", orgId, "agents")
  }, [db, orgId])
  const { data: agents } = useCollection(agentsQuery)

  const campaignsQuery = React.useMemo(() => {
    if (!db || !orgId) return null
    return query(collection(db, "organizations", orgId, "campaigns"), orderBy("createdAt", "desc"))
  }, [db, orgId])
  const { data: campaigns, loading: campaignsLoading } = useCollection(campaignsQuery)

  const [newCampaign, setNewCampaign] = React.useState({
    name: "",
    agentId: "",
    telephonyProvider: "twilio",
    schedule: "immediate"
  })

  const handleLaunchCampaign = async () => {
    if (!orgId || !newCampaign.name || !newCampaign.agentId) return
    try {
      const campRef = collection(db, "organizations", orgId, "campaigns")
      await addDoc(campRef, {
        ...newCampaign,
        orgId,
        status: "Running",
        progress: 0,
        totalContacts: 100, // Simulated
        successCount: 0,
        processedCount: 0,
        createdAt: serverTimestamp()
      })
      toast({ title: "Campaign Launched", description: `${newCampaign.name} is now connecting to ${newCampaign.telephonyProvider}.` })
      setIsCreating(false)
    } catch (e) {
      toast({ variant: "destructive", title: "Launch Failed", description: "Error creating campaign." })
    }
  }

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
                <Input 
                  id="name" 
                  placeholder="e.g. November Sales Blitz" 
                  value={newCampaign.name}
                  onChange={(e) => setNewCampaign(c => ({...c, name: e.target.value}))}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>AI Agent</Label>
                  <Select value={newCampaign.agentId} onValueChange={(val) => setNewCampaign(c => ({...c, agentId: val}))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select an agent" />
                    </SelectTrigger>
                    <SelectContent>
                      {agents?.map(agent => (
                        <SelectItem key={agent.id} value={agent.id}>{agent.name}</SelectItem>
                      ))}
                      {agents?.length === 0 && <p className="p-2 text-xs text-muted-foreground">No agents found</p>}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Telephony Provider</Label>
                  <Select value={newCampaign.telephonyProvider} onValueChange={(val) => setNewCampaign(c => ({...c, telephonyProvider: val}))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="twilio">Twilio</SelectItem>
                      <SelectItem value="exotel">Exotel</SelectItem>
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
              <Button onClick={handleLaunchCampaign}>Launch Campaign</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        {[
          { label: "Active Campaigns", value: campaigns?.filter(c => c.status === 'Running').length || 0, icon: Play, color: "text-blue-600" },
          { label: "Total Contacts", value: "12.4k", icon: Users, color: "text-primary" },
          { label: "Avg. Success Rate", value: "32%", icon: Megaphone, color: "text-green-600" },
          { label: "Scheduled Runs", value: campaigns?.filter(c => c.status === 'scheduled').length || 0, icon: Calendar, color: "text-amber-600" },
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
                <TableHead>Provider</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Progress</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {campaignsLoading ? (
                 <TableRow><TableCell colSpan={6} className="text-center py-10">Loading campaigns...</TableCell></TableRow>
              ) : (
                campaigns?.map((campaign: any) => (
                  <TableRow key={campaign.id}>
                    <TableCell>
                      <div className="font-medium">{campaign.name}</div>
                      <div className="text-xs text-muted-foreground">{campaign.id} • Created {campaign.createdAt?.toDate ? campaign.createdAt.toDate().toLocaleDateString() : 'Just now'}</div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="font-normal">
                        {agents?.find(a => a.id === campaign.agentId)?.name || 'Agent'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        <Phone className="size-3 text-muted-foreground" />
                        <span className="text-xs uppercase font-medium">{campaign.telephonyProvider}</span>
                      </div>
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
                          <span>{campaign.progress || 0}%</span>
                          <span>{campaign.totalContacts || 0} total</span>
                        </div>
                        <Progress value={campaign.progress || 0} className="h-1.5" />
                      </div>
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
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
