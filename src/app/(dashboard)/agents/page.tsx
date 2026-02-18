"use client"

import * as React from "react"
import { Plus, Search, MoreVertical, Bot, Settings2, Mic2, Info, Zap, Loader2, Sparkles, BookOpen, Headset, CalendarDays, Rocket } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { aiAgentConfigFromPrompt } from "@/ai/flows/generate-agent-config"
import { useToast } from "@/hooks/use-toast"
import { useUser, useFirestore, useCollection } from "@/firebase"
import { collection, query, where, addDoc, serverTimestamp } from "firebase/firestore"
import { cn } from "@/lib/utils"

const agentTemplates = [
  { id: "sales", name: "Sales Agent", icon: Rocket, description: "Persuasive and energetic for outbound sales.", defaultPrompt: "You are a professional sales agent. Your goal is to pitch our cloud products." },
  { id: "counselor", name: "Student Counselor", icon: BookOpen, description: "Helpful guidance for educational admissions.", defaultPrompt: "You are an academic counselor. Guide students through our course catalogs." },
  { id: "support", name: "Customer Support", icon: Headset, description: "Patient and helpful for resolving queries.", defaultPrompt: "You are a patient support agent. Resolve customer technical issues." },
  { id: "booking", name: "Scheduling Assistant", icon: CalendarDays, description: "Organized for booking appointments.", defaultPrompt: "You are an appointment scheduler. Find the best slot for our clients." },
]

export default function AgentsPage() {
  const [mounted, setMounted] = React.useState(false)
  const { user } = useUser()
  const db = useFirestore()
  const { toast } = useToast()
  
  const [isCreating, setIsCreating] = React.useState(false)
  const [generatePrompt, setGeneratePrompt] = React.useState("")
  const [isGenerating, setIsGenerating] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const userQuery = React.useMemo(() => {
    if (!db || !user?.email) return null
    return query(collection(db, "users"), where("email", "==", user.email))
  }, [db, user?.email])
  
  const { data: userData } = useCollection(userData => userData)
  const orgId = userData?.[0]?.orgId

  const agentsQuery = React.useMemo(() => {
    if (!db || !orgId) return null
    return collection(db, "organizations", orgId, "agents")
  }, [db, orgId])

  const { data: agents, loading: agentsLoading } = useCollection(agentsQuery)

  const handleCreateAgent = async (data: any) => {
    if (!orgId) return
    try {
      const agentsRef = collection(db, "organizations", orgId, "agents")
      await addDoc(agentsRef, {
        ...data,
        status: "Active",
        createdAt: serverTimestamp(),
      })
      toast({ title: "Agent Created", description: `Successfully deployed ${data.name}.` })
      setIsCreating(false)
    } catch (error) {
      toast({ variant: "destructive", title: "Creation Failed", description: "Error saving agent." })
    }
  }

  const handleGenerateConfig = async () => {
    if (!generatePrompt || !orgId) return
    setIsGenerating(true)
    try {
      const config = await aiAgentConfigFromPrompt({ description: generatePrompt })
      await handleCreateAgent(config)
      setGeneratePrompt("")
    } catch (error) {
      toast({ variant: "destructive", title: "Generation Failed", description: "AI could not process prompt." })
    } finally {
      setIsGenerating(false)
    }
  }

  if (!mounted) return <div className="flex justify-center py-20"><Loader2 className="size-8 animate-spin text-primary" /></div>

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Digital Workforce</h1>
          <p className="text-muted-foreground">Deploy specialized agents using templates or custom AI prompts.</p>
        </div>
        <Dialog open={isCreating} onOpenChange={setIsCreating}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="size-4" />
              New Agent
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl h-[85vh] flex flex-col p-0 overflow-hidden">
            <DialogHeader className="p-6 pb-2">
              <DialogTitle>Create New Agent</DialogTitle>
              <DialogDescription>Choose a template or let AI build a custom agent for you.</DialogDescription>
            </DialogHeader>
            
            <Tabs defaultValue="templates" className="flex-1 flex flex-col">
              <div className="px-6 border-b">
                <TabsList className="grid w-full grid-cols-2 max-w-sm mb-4">
                  <TabsTrigger value="templates">Templates</TabsTrigger>
                  <TabsTrigger value="ai">AI Prompt</TabsTrigger>
                </TabsList>
              </div>
              
              <TabsContent value="templates" className="flex-1 overflow-y-auto p-6 m-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {agentTemplates.map((template) => (
                    <Card key={template.id} className="cursor-pointer hover:border-primary/50 transition-colors" onClick={() => handleCreateAgent({ name: template.name, role: template.name, personality: template.description, purpose: template.defaultPrompt })}>
                      <CardHeader className="flex flex-row items-center gap-4 pb-2">
                        <div className="bg-primary/10 p-2 rounded-lg text-primary">
                          <template.icon className="size-5" />
                        </div>
                        <CardTitle className="text-lg">{template.name}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">{template.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="ai" className="flex-1 p-6 space-y-4 m-0">
                <div className="space-y-2">
                  <Label>Describe your agent's role</Label>
                  <Textarea 
                    placeholder="e.g. A friendly student counselor for a coding bootcamp who can answer questions about curriculum and pricing."
                    className="h-40"
                    value={generatePrompt}
                    onChange={(e) => setGeneratePrompt(e.target.value)}
                  />
                </div>
                <Button 
                  className="w-full gap-2 h-12" 
                  onClick={handleGenerateConfig}
                  disabled={isGenerating || !generatePrompt}
                >
                  {isGenerating ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
                  {isGenerating ? "Generating Expert Persona..." : "Generate with VoiceFlow AI"}
                </Button>
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input className="pl-10 border-none shadow-none focus-visible:ring-0" placeholder="Filter agents by name or role..." />
        </div>
        <Button variant="outline" size="icon">
          <Settings2 className="size-4" />
        </Button>
      </div>

      {agentsLoading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1,2,3].map(i => <Card key={i} className="h-48 animate-pulse bg-muted" />)}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {agents?.map((agent: any) => (
            <Card key={agent.id} className="group hover:shadow-md transition-all border-l-4 border-l-primary">
              <CardHeader className="flex flex-row items-start justify-between space-y-0">
                <div className="space-y-1">
                  <CardTitle className="flex items-center gap-2">
                    <div className="bg-primary/10 text-primary p-1.5 rounded-lg">
                      <Bot className="size-5" />
                    </div>
                    {agent.name}
                  </CardTitle>
                  <div className="flex gap-2 items-center">
                    <Badge variant="secondary" className="font-normal">{agent.role}</Badge>
                    <div className="flex items-center text-[10px] text-muted-foreground gap-1">
                      <div className="size-1.5 rounded-full bg-green-500" /> Live
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="size-4" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground line-clamp-2 italic">"{agent.personality}"</p>
                <div className="flex items-center justify-between text-xs bg-accent/30 p-2 rounded">
                  <div className="flex items-center gap-1"><Mic2 className="size-3" /> Voice: AI Natural</div>
                  <div className="flex items-center gap-1 text-primary"><Sparkles className="size-3" /> Self-Evolving</div>
                </div>
              </CardContent>
              <CardFooter className="pt-2 flex justify-between gap-2 border-t">
                <Button variant="ghost" size="sm" className="flex-1">Logs</Button>
                <Button size="sm" className="flex-1">Settings</Button>
              </CardFooter>
            </Card>
          ))}
          {agents?.length === 0 && (
            <div className="col-span-full py-20 text-center space-y-4">
              <div className="bg-muted p-6 rounded-full inline-block">
                <Bot className="size-12 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground">No agents found. Click "New Agent" to build your workforce.</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
