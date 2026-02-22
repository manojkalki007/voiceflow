
"use client"

import * as React from "react"
import { Phone, Plus, Network, Globe, AlertCircle, Loader2, MoreVertical, LayoutDashboard, Users, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useUser, useFirestore, useCollection } from "@/firebase"
import { collection, addDoc, query, serverTimestamp, doc, updateDoc } from "firebase/firestore"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

export default function TelephonyPage() {
  const [mounted, setMounted] = React.useState(false)
  const { user } = useUser()
  const db = useFirestore()
  const { toast } = useToast()

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const orgId = user ? `org_${user.uid.substring(0, 5)}` : null
  
  const providersQuery = React.useMemo(() => {
    if (!db || !orgId) return null
    return collection(db, "organizations", orgId, "telephony_providers")
  }, [db, orgId])
  const { data: providers, loading: providersLoading } = useCollection(providersQuery)

  const numbersQuery = React.useMemo(() => {
    if (!db || !orgId) return null
    return collection(db, "organizations", orgId, "phone_numbers")
  }, [db, orgId])
  const { data: numbers, loading: numbersLoading } = useCollection(numbersQuery)

  const agentsQuery = React.useMemo(() => {
    if (!db || !orgId) return null
    return collection(db, "organizations", orgId, "agents")
  }, [db, orgId])
  const { data: agents } = useCollection(agentsQuery)

  const handleConnect = async (type: string) => {
    if (!orgId) return
    try {
      await addDoc(collection(db, "organizations", orgId, "telephony_providers"), {
        providerName: type,
        status: "connected",
        connectedAt: serverTimestamp(),
        orgId
      })
      toast({ title: "Provider Connected", description: `Linked your ${type} account.` })
    } catch (e) {
      toast({ variant: "destructive", title: "Error", description: "Failed to connect." })
    }
  }

  if (!mounted) return <div className="p-20 text-center"><Loader2 className="animate-spin mx-auto" /></div>

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Telephony Hub</h1>
          <p className="text-muted-foreground">Manage your voice lines and carriers.</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="gap-2"><Plus className="size-4" /> Connect Provider</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Link Carrier</DialogTitle>
              <DialogDescription>Choose a provider to connect your voice infrastructure.</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <Button variant="outline" className="h-24 flex flex-col gap-2" onClick={() => handleConnect("twilio")}>
                <span className="font-bold">Twilio</span>
                <span className="text-[10px] uppercase">Global Reach</span>
              </Button>
              <Button variant="outline" className="h-24 flex flex-col gap-2" onClick={() => handleConnect("exotel")}>
                <span className="font-bold">Exotel</span>
                <span className="text-[10px] uppercase">Asia/Pacific</span>
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: "Phone Numbers", value: numbers?.length || 0, icon: Phone, color: "text-blue-600" },
          { label: "Active Providers", value: providers?.length || 0, icon: Network, color: "text-primary" },
          { label: "Service Health", value: "Optimal", icon: CheckCircle2, color: "text-green-600" },
          { label: "Daily Calls", value: "1.2k", icon: Globe, color: "text-amber-600" },
        ].map(s => (
          <Card key={s.label}>
            <CardHeader className="pb-2 flex flex-row items-center justify-between">
              <CardTitle className="text-[10px] uppercase text-muted-foreground">{s.label}</CardTitle>
              <s.icon className={cn("size-4", s.color)} />
            </CardHeader>
            <CardContent><div className="text-2xl font-bold">{s.value}</div></CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="numbers">
        <TabsList className="mb-6">
          <TabsTrigger value="numbers">Phone Numbers</TabsTrigger>
          <TabsTrigger value="providers">Carriers</TabsTrigger>
          <TabsTrigger value="routing">Routing Rules</TabsTrigger>
        </TabsList>
        <TabsContent value="numbers">
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Number</TableHead>
                  <TableHead>Carrier</TableHead>
                  <TableHead>Assigned Agent</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {numbersLoading ? <TableRow><TableCell colSpan={4} className="text-center">Loading...</TableCell></TableRow> : 
                  numbers.length === 0 ? <TableRow><TableCell colSpan={4} className="text-center py-10 text-muted-foreground">No numbers registered.</TableCell></TableRow> :
                  numbers.map((n: any) => (
                    <TableRow key={n.id}>
                      <TableCell className="font-mono">{n.number}</TableCell>
                      <TableCell className="capitalize">{n.provider}</TableCell>
                      <TableCell>{agents?.find(a => a.id === n.assignedAgentId)?.name || 'Unassigned'}</TableCell>
                      <TableCell><Badge variant="outline" className="bg-green-50 text-green-700">Active</Badge></TableCell>
                    </TableRow>
                  ))
                }
              </TableBody>
            </Table>
          </Card>
        </TabsContent>
        <TabsContent value="providers" className="grid gap-4 md:grid-cols-2">
           {providers?.map((p: any) => (
             <Card key={p.id}>
               <CardHeader className="flex flex-row items-center gap-4">
                 <div className="bg-primary/10 p-2 rounded-lg text-primary"><Network className="size-5" /></div>
                 <div>
                   <CardTitle className="capitalize">{p.providerName}</CardTitle>
                   <CardDescription>Connected via API</CardDescription>
                 </div>
               </CardHeader>
               <CardFooter className="justify-end gap-2 bg-slate-50/50 pt-4">
                 <Button variant="outline" size="sm">Sync</Button>
                 <Button variant="destructive" size="sm">Remove</Button>
               </CardFooter>
             </Card>
           ))}
        </TabsContent>
        <TabsContent value="routing">
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="border-2 border-primary bg-primary/5 p-6">
              <BotIcon className="size-8 text-primary mb-4" />
              <h3 className="font-bold">Direct to Agent</h3>
              <p className="text-xs text-muted-foreground">Calls are handled immediately by AI experts.</p>
            </Card>
            <Card className="p-6 opacity-50">
              <LayoutDashboard className="size-8 mb-4" />
              <h3 className="font-bold">IVR Menu</h3>
              <p className="text-xs text-muted-foreground">Interactive menu before AI connection.</p>
            </Card>
            <Card className="p-6 opacity-50">
              <Users className="size-8 mb-4" />
              <h3 className="font-bold">Team Routing</h3>
              <p className="text-xs text-muted-foreground">Human-in-the-loop escalation.</p>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function BotIcon({ className }: { className?: string }) {
  return (
    <div className={className}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>
    </div>
  )
}
