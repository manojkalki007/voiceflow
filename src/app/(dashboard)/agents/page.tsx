
"use client"

import * as React from "react"
import { Plus, Search, MoreVertical, Bot, Settings2, Languages, Mic2, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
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

const agentTemplates = [
  { id: "sales", name: "Sales Agent", description: "Persuasive and energetic for outbound sales." },
  { id: "support", name: "Support Agent", description: "Patient and helpful for inbound queries." },
  { id: "lead-qual", name: "Lead Qualification", description: "Systematic for filtering potential leads." },
  { id: "appointment", name: "Appointment Booking", description: "Organized for scheduling meetings." },
]

export default function AgentsPage() {
  const [isCreating, setIsCreating] = React.useState(false)
  const [generatePrompt, setGeneratePrompt] = React.useState("")
  const [isGenerating, setIsGenerating] = React.useState(false)
  const [agents, setAgents] = React.useState([
    { id: "1", name: "SalesBot v2", purpose: "Inbound sales for premium plans", personality: "Energetic", status: "Active" },
    { id: "2", name: "Lead Qualifier", purpose: "Filtering cold leads from CSV", personality: "Professional", status: "Inactive" },
  ])
  const { toast } = useToast()

  const handleGenerateConfig = async () => {
    if (!generatePrompt) return
    setIsGenerating(true)
    try {
      const config = await aiAgentConfigFromPrompt({ description: generatePrompt })
      toast({
        title: "Agent Configuration Generated",
        description: `Successfully generated ${config.name}. Adjust settings below.`,
      })
      // In a real app, we'd pre-fill a form here
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Could not generate configuration from that prompt.",
      })
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Agents</h1>
          <p className="text-muted-foreground">Create and manage your digital workforce.</p>
        </div>
        <Dialog open={isCreating} onOpenChange={setIsCreating}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="size-4" />
              Create New Agent
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Deploy New AI Agent</DialogTitle>
              <DialogDescription>
                Configure your agent's personality, goals, and voice profile.
              </DialogDescription>
            </DialogHeader>
            
            <Tabs defaultValue="prompt" className="w-full mt-4">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="prompt">AI Generated</TabsTrigger>
                <TabsTrigger value="manual">Manual Config</TabsTrigger>
              </TabsList>
              
              <TabsContent value="prompt" className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label>Describe your agent's role</Label>
                  <Textarea 
                    placeholder="e.g. A friendly student counselor for a coding bootcamp who handles inbound inquiries about curriculum and pricing..."
                    className="h-32"
                    value={generatePrompt}
                    onChange={(e) => setGeneratePrompt(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Info className="size-3" />
                    AI will generate the full personality, goals, and knowledge base profile.
                  </p>
                </div>
                <Button 
                  className="w-full gap-2" 
                  onClick={handleGenerateConfig}
                  disabled={isGenerating || !generatePrompt}
                >
                  <Zap className={cn("size-4", isGenerating && "animate-spin")} />
                  {isGenerating ? "Generating..." : "Generate Configuration"}
                </Button>
              </TabsContent>
              
              <TabsContent value="manual" className="space-y-6 pt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Agent Name</Label>
                    <Input id="name" placeholder="SalesBot v3" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="template">Base Template</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select template" />
                      </SelectTrigger>
                      <SelectContent>
                        {agentTemplates.map(t => (
                          <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Personality & Tone</Label>
                  <Textarea placeholder="Professional, empathetic, and slightly formal. Uses clear and concise sentences." />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Voice Model</Label>
                    <Select defaultValue="elevenlabs">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="elevenlabs">ElevenLabs Multi-lingual</SelectItem>
                        <SelectItem value="openai">OpenAI TTS-1</SelectItem>
                        <SelectItem value="deepgram">Deepgram Aura</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Language</Label>
                    <Select defaultValue="en-us">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en-us">English (US)</SelectItem>
                        <SelectItem value="en-gb">English (UK)</SelectItem>
                        <SelectItem value="es">Spanish</SelectItem>
                        <SelectItem value="fr">French</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
            
            <DialogFooter className="mt-6">
              <Button variant="outline" onClick={() => setIsCreating(false)}>Cancel</Button>
              <Button onClick={() => setIsCreating(false)}>Deploy Agent</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input className="pl-10" placeholder="Search agents..." />
        </div>
        <Button variant="outline" size="icon">
          <Settings2 className="size-4" />
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {agents.map((agent) => (
          <Card key={agent.id} className="group hover:border-primary/50 transition-all cursor-pointer">
            <CardHeader className="flex flex-row items-start justify-between space-y-0">
              <div className="space-y-1">
                <CardTitle className="flex items-center gap-2">
                  <div className="bg-primary/10 text-primary p-1 rounded">
                    <Bot className="size-5" />
                  </div>
                  {agent.name}
                </CardTitle>
                <Badge variant={agent.status === "Active" ? "default" : "secondary"}>
                  {agent.status}
                </Badge>
              </div>
              <Button variant="ghost" size="icon">
                <MoreVertical className="size-4" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-sm">
                  <p className="font-medium text-muted-foreground uppercase text-[10px] tracking-wider mb-1">Purpose</p>
                  <p className="line-clamp-2">{agent.purpose}</p>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-medium text-muted-foreground uppercase text-[10px] tracking-wider mb-1">Personality</p>
                    <p>{agent.personality}</p>
                  </div>
                  <div>
                    <p className="font-medium text-muted-foreground uppercase text-[10px] tracking-wider mb-1">Voice</p>
                    <p className="flex items-center gap-1"><Mic2 className="size-3" /> Female (Soft)</p>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="bg-accent/5 py-3 border-t flex justify-between">
              <Button variant="ghost" size="sm" className="text-xs">Analytics</Button>
              <Button size="sm" className="text-xs gap-2">
                Edit Agent
              </Button>
            </CardFooter>
          </Card>
        ))}

        <Card className="border-dashed flex flex-col items-center justify-center p-8 hover:bg-accent/5 transition-colors cursor-pointer" onClick={() => setIsCreating(true)}>
          <div className="bg-primary/5 p-4 rounded-full mb-4">
            <Plus className="size-8 text-primary" />
          </div>
          <p className="font-semibold text-lg">New Agent</p>
          <p className="text-sm text-muted-foreground text-center">Deploy another expert AI agent to your team.</p>
        </Card>
      </div>
    </div>
  )
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(" ")
}
