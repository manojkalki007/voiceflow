
"use client"

import * as React from "react"
import { 
  PhoneIncoming, 
  PhoneOutgoing, 
  Search, 
  Filter, 
  Play, 
  CheckCircle,
  Clock,
  ExternalLink,
  MessageSquare,
  Loader2,
  AlertCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { 
  Sheet, 
  SheetContent, 
  SheetDescription, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger 
} from "@/components/ui/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useUser, useFirestore, useCollection } from "@/firebase"
import { collection, query, orderBy, limit } from "firebase/firestore"
import { cn } from "@/lib/utils"

const demoCallHistory = [
  { 
    id: "DEMO-9821", 
    customer: "Mark Stevens (Demo)", 
    phone: "+1 202-555-0143", 
    direction: "outbound", 
    status: "completed", 
    outcome: "Interested",
    agentName: "SalesBot v2", 
    duration: 252, 
    timestamp: new Date().toISOString(),
    transcript: "Agent: Hello Mark, this is SalesBot from Acme Corp... Mark: Hi, I was looking at the enterprise plan... Agent: Certainly, our enterprise plan includes voice cloning...",
    summary: "Customer is interested in the Enterprise plan specifically for the voice cloning features. Requested a follow-up email with pricing sheets.",
    sentiment: "Positive",
    interestScore: 85
  },
  { 
    id: "DEMO-9822", 
    customer: "Sarah Miller (Demo)", 
    phone: "+1 202-555-0178", 
    direction: "inbound", 
    status: "completed", 
    outcome: "Support",
    agentName: "Support Assistant", 
    duration: 150, 
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    transcript: "Agent: Hello Sarah, how can I help? Sarah: I'm having trouble connecting my Twilio account...",
    summary: "Customer had connection issues with telephony provider. Support agent guided through the API key rotation process.",
    sentiment: "Neutral",
    interestScore: 40
  }
]

export default function CallsPage() {
  const [mounted, setMounted] = React.useState(false)
  const { user } = useUser()
  const db = useFirestore()
  const [selectedCall, setSelectedCall] = React.useState<any | null>(null)
  const [searchQuery, setSearchQuery] = React.useState("")

  // Simulation for organization context
  const orgId = user ? `org_${user.uid.substring(0, 5)}` : null

  const callsQuery = React.useMemo(() => {
    if (!db || !orgId) return null
    return query(
      collection(db, "organizations", orgId, "calls"), 
      orderBy("timestamp", "desc"),
      limit(50)
    )
  }, [db, orgId])

  const { data: liveCalls, loading: callsLoading } = useCollection(callsQuery)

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

  const displayCalls = liveCalls && liveCalls.length > 0 ? liveCalls : demoCallHistory
  
  const filteredCalls = displayCalls.filter(call => 
    (call.customer?.toLowerCase() || "").includes(searchQuery.toLowerCase()) ||
    (call.phone || "").includes(searchQuery) ||
    (call.agentName?.toLowerCase() || "").includes(searchQuery.toLowerCase())
  )

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}m ${secs}s`
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Call History</h1>
          <p className="text-muted-foreground">Detailed logs of all interactions handled by your AI agents.</p>
        </div>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input 
            className="pl-10 border-none shadow-none focus-visible:ring-0" 
            placeholder="Search by name, number, or agent..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="size-4" />
          Filters
        </Button>
      </div>

      <Card className="overflow-hidden border-none shadow-sm">
        <Table>
          <TableHeader className="bg-slate-50/50">
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Agent</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Status / Outcome</TableHead>
              <TableHead>Time</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {callsLoading ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-10">
                  <Loader2 className="size-6 animate-spin mx-auto text-primary mb-2" />
                  <p className="text-xs text-muted-foreground">Loading call records...</p>
                </TableCell>
              </TableRow>
            ) : filteredCalls.map((call: any) => (
              <TableRow key={call.id} className="cursor-pointer group hover:bg-slate-50/80" onClick={() => setSelectedCall(call)}>
                <TableCell>
                  <div className="font-medium">{call.customer || 'Incoming Call'}</div>
                  <div className="text-xs text-muted-foreground font-mono">{call.phone}</div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {call.direction === "inbound" ? (
                      <PhoneIncoming className="size-3 text-blue-500" />
                    ) : (
                      <PhoneOutgoing className="size-3 text-primary" />
                    )}
                    <span className="text-xs capitalize">{call.direction}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 font-normal">
                    {call.agentName || 'AI Agent'}
                  </Badge>
                </TableCell>
                <TableCell className="text-xs tabular-nums">{formatDuration(call.duration || 0)}</TableCell>
                <TableCell>
                  <div className="flex flex-col gap-1">
                    <Badge 
                      variant={call.outcome === "Interested" ? "default" : "secondary"}
                      className={cn(
                        "w-fit text-[10px] px-2 py-0",
                        call.outcome === "Interested" && "bg-green-100 text-green-700 hover:bg-green-200 border-none",
                        call.outcome === "Not Interested" && "bg-red-100 text-red-700 hover:bg-red-200 border-none"
                      )}
                    >
                      {call.outcome || call.status}
                    </Badge>
                  </div>
                </TableCell>
                <TableCell className="text-[11px] text-muted-foreground">
                  {call.timestamp?.toDate ? call.timestamp.toDate().toLocaleString() : new Date(call.timestamp).toLocaleString()}
                </TableCell>
                <TableCell className="text-right">
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button variant="ghost" size="icon" onClick={(e) => {
                        e.stopPropagation()
                        setSelectedCall(call)
                      }}>
                        <ExternalLink className="size-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Button>
                    </SheetTrigger>
                    <SheetContent className="sm:max-w-2xl overflow-y-auto">
                      <SheetHeader className="mb-6">
                        <div className="flex items-center justify-between">
                          <SheetTitle className="text-2xl font-headline font-bold">Call Details</SheetTitle>
                          <Badge variant="outline" className="font-mono">{call.id}</Badge>
                        </div>
                        <SheetDescription>
                          AI analysis and full conversation transcript
                        </SheetDescription>
                      </SheetHeader>

                      <div className="grid grid-cols-2 gap-4 mb-8">
                        <Card className="bg-slate-50/50 border-none">
                          <CardHeader className="p-4 pb-2">
                            <CardTitle className="text-[10px] uppercase text-muted-foreground tracking-wider font-bold">Sentiment</CardTitle>
                          </CardHeader>
                          <CardContent className="p-4 pt-0">
                            <div className={cn(
                              "flex items-center gap-2 font-bold text-lg",
                              call.sentiment === 'Positive' ? 'text-green-600' : 'text-slate-600'
                            )}>
                              {call.sentiment === 'Positive' ? <CheckCircle className="size-5" /> : <AlertCircle className="size-5" />}
                              {call.sentiment || 'Neutral'}
                            </div>
                          </CardContent>
                        </Card>
                        <Card className="bg-slate-50/50 border-none">
                          <CardHeader className="p-4 pb-2">
                            <CardTitle className="text-[10px] uppercase text-muted-foreground tracking-wider font-bold">Interest Score</CardTitle>
                          </CardHeader>
                          <CardContent className="p-4 pt-0">
                            <div className="text-2xl font-bold text-primary font-headline">
                              {call.interestScore || 0}/100
                            </div>
                          </CardContent>
                        </Card>
                      </div>

                      <Tabs defaultValue="analysis" className="w-full">
                        <TabsList className="grid w-full grid-cols-2 mb-6">
                          <TabsTrigger value="analysis">AI Analysis</TabsTrigger>
                          <TabsTrigger value="transcript">Transcript</TabsTrigger>
                        </TabsList>
                        <TabsContent value="analysis" className="space-y-6">
                          <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
                            <h4 className="font-bold flex items-center gap-2 mb-3 text-primary">
                              <MessageSquare className="size-4" /> Conversation Summary
                            </h4>
                            <p className="text-sm text-slate-700 leading-relaxed italic">
                              "{call.summary || 'Summary pending analysis...'}"
                            </p>
                          </div>
                          
                          <div>
                            <h4 className="font-bold text-sm uppercase text-muted-foreground mb-3">Key Insights Extracted</h4>
                            <div className="flex flex-wrap gap-2">
                              {call.keyInformation ? call.keyInformation.split(',').map((tag: string) => (
                                <Badge key={tag} variant="secondary" className="bg-white border text-xs font-normal">{tag.trim()}</Badge>
                              )) : (
                                ["Standard Pitch", "General Inquiry"].map(tag => (
                                  <Badge key={tag} variant="secondary" className="bg-white border text-xs font-normal">{tag}</Badge>
                                ))
                              )}
                            </div>
                          </div>
                          
                          <div className="pt-4 space-y-3">
                            <h4 className="font-bold text-sm uppercase text-muted-foreground">Recording</h4>
                            <Button className="w-full gap-2 h-12 shadow-lg shadow-primary/20" disabled={!call.recordingUrl}>
                              <Play className="size-4" /> 
                              {call.recordingUrl ? "Play Recording" : "Recording Not Available"}
                            </Button>
                          </div>
                        </TabsContent>
                        <TabsContent value="transcript">
                          <ScrollArea className="h-[400px] w-full border rounded-xl p-6 bg-slate-50/30">
                            <div className="space-y-6">
                              {call.transcript ? call.transcript.split(/\n|(?=Agent:)|(?=Customer:)|(?=Mark:)|(?=Sarah:)/).filter(Boolean).map((line: string, i: number) => {
                                const isAgent = line.trim().startsWith('Agent:');
                                return (
                                  <div key={i} className={cn(
                                    "flex flex-col gap-1",
                                    isAgent ? "items-start" : "items-end"
                                  )}>
                                    <span className="text-[10px] font-bold uppercase text-muted-foreground">
                                      {isAgent ? "AI Agent" : "Customer"}
                                    </span>
                                    <div className={cn(
                                      "px-4 py-2 rounded-2xl text-sm max-w-[85%]",
                                      isAgent 
                                        ? "bg-primary text-primary-foreground rounded-tl-none" 
                                        : "bg-white border rounded-tr-none shadow-sm"
                                    )}>
                                      {line.replace(/^(Agent:|Customer:|Mark:|Sarah:)\s*/, '').trim()}
                                    </div>
                                  </div>
                                );
                              }) : (
                                <div className="text-center py-20 text-muted-foreground italic text-sm">
                                  No transcript recorded for this interaction.
                                </div>
                              )}
                            </div>
                          </ScrollArea>
                        </TabsContent>
                      </Tabs>
                    </SheetContent>
                  </Sheet>
                </TableCell>
              </TableRow>
            ))}
            {!callsLoading && filteredCalls.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-20 text-muted-foreground">
                  No call records found matching your criteria.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}
