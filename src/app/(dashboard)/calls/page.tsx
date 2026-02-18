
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
  Loader2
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
import { cn } from "@/lib/utils"

const callHistory = [
  { 
    id: "CALL-9821", 
    customer: "Mark Stevens", 
    phone: "+1 202-555-0143", 
    type: "Outbound", 
    status: "Interested", 
    agent: "SalesBot v2", 
    duration: "4m 12s", 
    time: "Oct 24, 2:15 PM",
    transcript: "Agent: Hello Mark, this is SalesBot from Acme Corp... Mark: Hi, I was looking at the enterprise plan... Agent: Certainly, our enterprise plan includes voice cloning...",
    summary: "Customer is interested in the Enterprise plan specifically for the voice cloning features. Requested a follow-up email with pricing sheets."
  },
  { 
    id: "CALL-9822", 
    customer: "Sarah Miller", 
    phone: "+1 202-555-0178", 
    type: "Inbound", 
    status: "Support", 
    agent: "Support Assistant", 
    duration: "2m 30s", 
    time: "Oct 24, 1:45 PM",
    transcript: "Agent: Hello Sarah, how can I help? Sarah: I'm having trouble connecting my Twilio account...",
    summary: "Customer had connection issues with telephony provider. Support agent guided through the API key rotation process."
  },
  { 
    id: "CALL-9823", 
    customer: "David Chen", 
    phone: "+1 202-555-0199", 
    type: "Outbound", 
    status: "Not Interested", 
    agent: "Lead Qualifier", 
    duration: "0m 45s", 
    time: "Oct 24, 1:12 PM",
    transcript: "Agent: Hello David... David: Not interested, please remove me from the list.",
    summary: "Lead expressed no interest and requested removal from marketing list."
  },
]

export default function CallsPage() {
  const [mounted, setMounted] = React.useState(false)
  const [selectedCall, setSelectedCall] = React.useState<typeof callHistory[0] | null>(null)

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
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Call History</h1>
          <p className="text-muted-foreground">Detailed logs of all interactions handled by your AI agents.</p>
        </div>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input className="pl-10" placeholder="Search by name, number, or agent..." />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="size-4" />
          Filters
        </Button>
      </div>

      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Agent</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Time</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {callHistory.map((call) => (
              <TableRow key={call.id} className="cursor-pointer" onClick={() => setSelectedCall(call)}>
                <TableCell>
                  <div className="font-medium">{call.customer}</div>
                  <div className="text-xs text-muted-foreground">{call.phone}</div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {call.type === "Inbound" ? (
                      <PhoneIncoming className="size-3 text-blue-500" />
                    ) : (
                      <PhoneOutgoing className="size-3 text-primary" />
                    )}
                    <span className="text-sm">{call.type}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">
                    {call.agent}
                  </Badge>
                </TableCell>
                <TableCell>{call.duration}</TableCell>
                <TableCell>
                  <Badge 
                    variant={call.status === "Interested" ? "default" : "secondary"}
                    className={cn(
                      call.status === "Interested" && "bg-green-100 text-green-700 hover:bg-green-200",
                      call.status === "Not Interested" && "bg-red-100 text-red-700 hover:bg-red-200"
                    )}
                  >
                    {call.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">{call.time}</TableCell>
                <TableCell className="text-right">
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button variant="ghost" size="icon" onClick={(e) => {
                        e.stopPropagation()
                        setSelectedCall(call)
                      }}>
                        <ExternalLink className="size-4" />
                      </Button>
                    </SheetTrigger>
                    <SheetContent className="sm:max-w-2xl">
                      <SheetHeader className="mb-6">
                        <div className="flex items-center justify-between">
                          <SheetTitle className="text-2xl">Call Details</SheetTitle>
                          <Badge variant="outline">{call.id}</Badge>
                        </div>
                        <SheetDescription>
                          Analysis and recording for call with {call.customer}
                        </SheetDescription>
                      </SheetHeader>

                      <div className="grid grid-cols-2 gap-4 mb-8">
                        <Card className="bg-muted/30">
                          <CardHeader className="p-4 pb-2">
                            <CardTitle className="text-xs uppercase text-muted-foreground">Sentiment</CardTitle>
                          </CardHeader>
                          <CardContent className="p-4 pt-0">
                            <div className="flex items-center gap-2 font-bold text-lg text-green-600">
                              <CheckCircle className="size-5" /> Positive
                            </div>
                          </CardContent>
                        </Card>
                        <Card className="bg-muted/30">
                          <CardHeader className="p-4 pb-2">
                            <CardTitle className="text-xs uppercase text-muted-foreground">Interest Score</CardTitle>
                          </CardHeader>
                          <CardContent className="p-4 pt-0">
                            <div className="text-2xl font-bold text-primary">85/100</div>
                          </CardContent>
                        </Card>
                      </div>

                      <Tabs defaultValue="analysis" className="w-full">
                        <TabsList className="grid w-full grid-cols-2 mb-4">
                          <TabsTrigger value="analysis">AI Analysis</TabsTrigger>
                          <TabsTrigger value="transcript">Transcript</TabsTrigger>
                        </TabsList>
                        <TabsContent value="analysis" className="space-y-6">
                          <div>
                            <h4 className="font-semibold flex items-center gap-2 mb-2">
                              <MessageSquare className="size-4" /> Conversation Summary
                            </h4>
                            <p className="text-sm text-muted-foreground bg-accent/5 p-4 rounded-lg leading-relaxed">
                              {call.summary}
                            </p>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-2">Key Topics Detected</h4>
                            <div className="flex flex-wrap gap-2">
                              {["Enterprise Pricing", "Voice Cloning", "API Integration", "Support SLA"].map(tag => (
                                <Badge key={tag} variant="secondary">{tag}</Badge>
                              ))}
                            </div>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-2">Next Steps</h4>
                            <ul className="text-sm space-y-2">
                              <li className="flex items-center gap-2">
                                <Clock className="size-4 text-amber-500" /> Send pricing brochure via Email
                              </li>
                              <li className="flex items-center gap-2">
                                <Clock className="size-4 text-amber-500" /> Schedule demo call for Thursday
                              </li>
                            </ul>
                          </div>
                          <div className="pt-4">
                            <Button className="w-full gap-2">
                              <Play className="size-4" /> Play Recording
                            </Button>
                          </div>
                        </TabsContent>
                        <TabsContent value="transcript">
                          <ScrollArea className="h-[400px] w-full border rounded-md p-4 bg-muted/20">
                            <div className="space-y-4">
                              {call.transcript.split('...').map((line, i) => (
                                <div key={i} className="text-sm">
                                  {line.trim()}
                                </div>
                              ))}
                            </div>
                          </ScrollArea>
                        </TabsContent>
                      </Tabs>
                    </SheetContent>
                  </Sheet>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}
