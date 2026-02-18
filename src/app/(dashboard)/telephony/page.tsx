"use client"

import * as React from "react"
import { 
  Phone, 
  Plus, 
  ShieldCheck, 
  Network, 
  History, 
  Settings2, 
  ExternalLink, 
  RefreshCw, 
  AlertCircle,
  CheckCircle2,
  Globe,
  Loader2,
  MoreVertical,
  Zap,
  LayoutDashboard,
  Users
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { useUser, useFirestore, useCollection } from "@/firebase"
import { collection, addDoc, query, where, serverTimestamp, doc, updateDoc } from "firebase/firestore"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

export default function TelephonyPage() {
  const [mounted, setMounted] = React.useState(false)
  const { user } = useUser()
  const db = useFirestore()
  const { toast } = useToast()

  const [isConnecting, setIsConnecting] = React.useState(false)
  const [activeTab, setActiveTab] = React.useState("numbers")
  
  // Simulation for organization context
  const orgId = user ? `org_${user.uid.substring(0, 5)}` : null

  // Fetch Providers
  const providersQuery = React.useMemo(() => {
    if (!db || !orgId) return null
    return query(collection(db, "organizations", orgId, "telephony_providers"))
  }, [db, orgId])
  const { data: providers, loading: providersLoading } = useCollection(providersQuery)

  // Fetch Numbers
  const numbersQuery = React.useMemo(() => {
    if (!db || !orgId) return null
    return query(collection(db, "organizations", orgId, "phone_numbers"))
  }, [db, orgId])
  const { data: numbers, loading: numbersLoading } = useCollection(numbersQuery)

  // Fetch Agents for assignment
  const agentsQuery = React.useMemo(() => {
    if (!db || !orgId) return null
    return query(collection(db, "organizations", orgId, "agents"))
  }, [db, orgId])
  const { data: agents } = useCollection(agentsQuery)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const handleConnectProvider = async (providerName: string, formData: any) => {
    if (!orgId) return
    try {
      const providersRef = collection(db, "organizations", orgId, "telephony_providers")
      await addDoc(providersRef, {
        providerName,
        ...formData,
        status: "connected",
        isDefault: providers?.length === 0,
        connectedAt: serverTimestamp(),
        orgId
      })
      toast({ title: "Provider Connected", description: `Your ${providerName} account is now ready.` })
      setIsConnecting(false)
    } catch (e) {
      toast({ variant: "destructive", title: "Connection Failed", description: "Please check your credentials." })
    }
  }

  const handleRegisterNumber = async (formData: any) => {
    if (!orgId) return
    try {
      const numbersRef = collection(db, "organizations", orgId, "phone_numbers")
      await addDoc(numbersRef, {
        ...formData,
        status: "active",
        createdAt: serverTimestamp(),
        orgId
      })
      toast({ title: "Number Registered", description: `Number ${formData.number} added to your pool.` })
    } catch (e) {
      toast({ variant: "destructive", title: "Error", description: "Could not register phone number." })
    }
  }

  const handleAssignAgent = async (numberId: string, agentId: string) => {
    if (!orgId) return
    try {
      const numRef = doc(db, "organizations", orgId, "phone_numbers", numberId)
      await updateDoc(numRef, { assignedAgentId: agentId })
      toast({ title: "Agent Assigned", description: "Calls to this number will now be handled by the selected agent." })
    } catch (e) {
      toast({ variant: "destructive", title: "Update Failed", description: "Could not assign agent." })
    }
  }

  if (!mounted) return null

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Telephony Module</h1>
          <p className="text-muted-foreground">Manage your voice infrastructure, providers, and global phone numbers.</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={isConnecting} onOpenChange={setIsConnecting}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="size-4" />
                Connect Provider
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Connect Telephony Provider</DialogTitle>
                <DialogDescription>Select your carrier and provide API credentials to link your accounts.</DialogDescription>
              </DialogHeader>
              <Tabs defaultValue="twilio" className="mt-4">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="twilio">Twilio</TabsTrigger>
                  <TabsTrigger value="exotel">Exotel</TabsTrigger>
                </TabsList>
                <TabsContent value="twilio" className="space-y-4 pt-4">
                  <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg flex gap-3 text-sm text-blue-700">
                    <AlertCircle className="size-5 shrink-0" />
                    <p>Log in to your <strong>Twilio Console</strong> to find your Account SID and Auth Token.</p>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Account SID</Label>
                      <Input placeholder="ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx" />
                    </div>
                    <div className="space-y-2">
                      <Label>Auth Token</Label>
                      <Input type="password" placeholder="••••••••••••••••••••••••••••••••" />
                    </div>
                  </div>
                  <Button className="w-full h-11" onClick={() => handleConnectProvider("twilio", { accountSid: "sim_sid", authToken: "sim_token" })}>
                    Connect Twilio Account
                  </Button>
                </TabsContent>
                <TabsContent value="exotel" className="space-y-4 pt-4">
                  <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg flex gap-3 text-sm text-amber-700">
                    <AlertCircle className="size-5 shrink-0" />
                    <p>Enter your <strong>Exotel API Key</strong> and <strong>Secret</strong> from the dashboard.</p>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>API Key</Label>
                      <Input placeholder="Enter your Exotel Key" />
                    </div>
                    <div className="space-y-2">
                      <Label>API Secret</Label>
                      <Input type="password" placeholder="••••••••••••" />
                    </div>
                    <div className="space-y-2">
                      <Label>Subdomain / Account Name</Label>
                      <Input placeholder="e.g. acme-inc" />
                    </div>
                  </div>
                  <Button className="w-full h-11" onClick={() => handleConnectProvider("exotel", { apiKey: "sim_key", apiSecret: "sim_secret", subdomain: "acme" })}>
                    Connect Exotel Account
                  </Button>
                </TabsContent>
              </Tabs>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        {[
          { label: "Active Numbers", value: numbers?.length || 0, icon: Phone, color: "text-blue-600" },
          { label: "Connected Providers", value: providers?.length || 0, icon: Network, color: "text-primary" },
          { label: "System Health", value: "Optimal", icon: ShieldCheck, color: "text-green-600" },
          { label: "Daily Calls", value: "1.2k", icon: Zap, color: "text-amber-600" },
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

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="bg-white p-1 rounded-xl shadow-sm border h-11 w-fit mb-6">
          <TabsTrigger value="numbers" className="gap-2 px-6">
            <Globe className="size-4" /> Phone Numbers
          </TabsTrigger>
          <TabsTrigger value="providers" className="gap-2 px-6">
            <Network className="size-4" /> Providers
          </TabsTrigger>
          <TabsTrigger value="config" className="gap-2 px-6">
            <Settings2 className="size-4" /> Inbound Routing
          </TabsTrigger>
        </TabsList>

        <TabsContent value="numbers" className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Phone Number Pool</CardTitle>
                <CardDescription>Numbers available for outbound campaigns and inbound routing.</CardDescription>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="gap-2">
                    <Plus className="size-4" /> Buy New Number
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Aquire New Phone Number</DialogTitle>
                    <DialogDescription>Purchase directly from your provider or register an existing one.</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <Card className="cursor-pointer hover:border-primary border-2 p-4 flex flex-col items-center gap-3" onClick={() => window.open('https://www.twilio.com/console/phone-numbers/search', '_blank')}>
                        <div className="size-10 rounded-full bg-red-50 flex items-center justify-center">
                          <ExternalLink className="size-5 text-red-600" />
                        </div>
                        <div className="text-center">
                          <p className="font-bold">Twilio</p>
                          <p className="text-[10px] text-muted-foreground uppercase">Buy on Twilio Site</p>
                        </div>
                      </Card>
                      <Card className="cursor-pointer hover:border-primary border-2 p-4 flex flex-col items-center gap-3">
                        <div className="size-10 rounded-full bg-blue-50 flex items-center justify-center">
                          <Plus className="size-5 text-blue-600" />
                        </div>
                        <div className="text-center">
                          <p className="font-bold">Exotel</p>
                          <p className="text-[10px] text-muted-foreground uppercase">Manual Register</p>
                        </div>
                      </Card>
                    </div>
                    <div className="space-y-4 border-t pt-4">
                      <div className="space-y-2">
                        <Label>Register Number Manually</Label>
                        <Input placeholder="+1 234 567 8900" id="manual_num" />
                      </div>
                      <div className="space-y-2">
                        <Label>Provider</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select Carrier" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="twilio">Twilio</SelectItem>
                            <SelectItem value="exotel">Exotel</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <Button className="w-full" onClick={() => {
                        const input = document.getElementById('manual_num') as HTMLInputElement
                        if (input.value) handleRegisterNumber({ number: input.value, provider: 'twilio', friendlyName: 'Main Line' })
                      }}>Add to Pool</Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Phone Number</TableHead>
                    <TableHead>Provider</TableHead>
                    <TableHead>Assigned Agent</TableHead>
                    <TableHead>Inbound Route</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {numbersLoading ? (
                    <TableRow><TableCell colSpan={6} className="text-center py-10"><Loader2 className="size-6 animate-spin mx-auto text-primary" /></TableCell></TableRow>
                  ) : numbers?.length === 0 ? (
                    <TableRow><TableCell colSpan={6} className="text-center py-10 text-muted-foreground italic">No numbers found. Connect a provider and buy a number to start.</TableCell></TableRow>
                  ) : (
                    numbers?.map((num: any) => (
                      <TableRow key={num.id}>
                        <TableCell className="font-medium font-mono text-primary">{num.number}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="capitalize">{num.provider}</Badge>
                        </TableCell>
                        <TableCell>
                          <Select value={num.assignedAgentId} onValueChange={(val) => handleAssignAgent(num.id, val)}>
                            <SelectTrigger className="h-8 border-none bg-transparent hover:bg-muted p-2 w-[160px]">
                              <SelectValue placeholder="Unassigned" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="none">Unassigned</SelectItem>
                              {agents?.map(agent => (
                                <SelectItem key={agent.id} value={agent.id}>{agent.name}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="text-[10px]">{num.inboundRouting || 'Direct AI'}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1.5">
                            <div className="size-1.5 rounded-full bg-green-500" />
                            <span className="text-xs uppercase font-medium">{num.status}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon"><MoreVertical className="size-4" /></Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="providers" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {providers?.map((provider: any) => (
              <Card key={provider.id} className="relative overflow-hidden">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className={cn(
                    "size-12 rounded-xl flex items-center justify-center",
                    provider.providerName === 'twilio' ? "bg-red-50 text-red-600" : "bg-amber-50 text-amber-600"
                  )}>
                    <Network className="size-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <CardTitle className="capitalize">{provider.providerName}</CardTitle>
                      {provider.isDefault && <Badge>Default</Badge>}
                    </div>
                    <CardDescription>Connected on {provider.connectedAt?.toDate ? provider.connectedAt.toDate().toLocaleDateString() : 'Just now'}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between text-sm py-2 border-b">
                    <span className="text-muted-foreground">API Health</span>
                    <span className="text-green-600 font-medium flex items-center gap-1"><CheckCircle2 className="size-3" /> Healthy</span>
                  </div>
                  <div className="flex items-center justify-between text-sm py-2 border-b">
                    <span className="text-muted-foreground">Active Numbers</span>
                    <span>{numbers?.filter(n => n.provider === provider.providerName).length || 0} Lines</span>
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/30 py-3 flex justify-between">
                  <Button variant="ghost" size="sm" className="gap-2"><RefreshCw className="size-3" /> Sync Data</Button>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Settings</Button>
                    <Button variant="destructive" size="sm">Disconnect</Button>
                  </div>
                </CardFooter>
              </Card>
            ))}
            {providers?.length === 0 && (
              <div className="col-span-full py-20 border-2 border-dashed rounded-2xl text-center space-y-4">
                <div className="bg-muted p-4 rounded-full inline-block">
                  <Network className="size-8 text-muted-foreground opacity-20" />
                </div>
                <p className="text-muted-foreground">No telephony providers connected yet.</p>
                <Button variant="outline" onClick={() => setIsConnecting(true)}>Setup Provider</Button>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="config">
          <Card>
            <CardHeader>
              <CardTitle>Inbound Routing Logic</CardTitle>
              <CardDescription>Configure how incoming calls are processed globally for your organization.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 md:grid-cols-3">
                {[
                  { title: "Direct to Agent", desc: "Calls are automatically picked up by assigned AI agent.", icon: BotIcon, active: true },
                  { title: "Interactive Menu", desc: "Show an IVR menu before connecting to an AI agent.", icon: LayoutDashboard },
                  { title: "Department Routing", desc: "Route based on the number called.", icon: Users },
                ].map((option, i) => (
                  <Card key={i} className={cn("cursor-pointer border-2 hover:border-primary transition-all p-6", option.active && "border-primary bg-primary/5")}>
                    <option.icon className="size-8 text-primary mb-4" />
                    <h3 className="font-bold mb-1">{option.title}</h3>
                    <p className="text-xs text-muted-foreground">{option.desc}</p>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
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
