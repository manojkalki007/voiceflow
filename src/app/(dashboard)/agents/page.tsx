
"use client"

import * as React from "react"
import { Bot, Plus, Sparkles, Loader2, Mic2, Rocket, Headset, BookOpen, CalendarDays } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useUser, useFirestore, useCollection } from "@/firebase"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"
import { useToast } from "@/hooks/use-toast"
import { aiAgentConfigFromPrompt } from "@/ai/flows/generate-agent-config"

const agentTemplates = [
  { id: "sales", name: "Sales Agent", icon: Rocket, role: "Sales Rep", desc: "For outbound lead generation." },
  { id: "support", name: "Support AI", icon: Headset, role: "Support", desc: "For handling common queries." },
  { id: "counselor", name: "Counselor", icon: BookOpen, role: "Advisor", desc: "Educational admissions." },
  { id: "booking", name: "Booking Bot", icon: CalendarDays, role: "Assistant", desc: "Scheduling meetings." },
]

export default function AgentsPage() {
  const [mounted, setMounted] = React.useState(false)
  const { user } = useUser()
  const db = useFirestore()
  const { toast } = useToast()
  
  const [isCreating, setIsCreating] = React.useState(false)
  const [isGenerating, setIsGenerating] = React.useState(false)
  const [prompt, setPrompt] = React.useState("")

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const orgId = user ? `org_${user.uid.substring(0, 5)}` : null
  const agentsQuery = React.useMemo(() => {
    if (!db || !orgId) return null
    return collection(db, "organizations", orgId, "agents")
  }, [db, orgId])

  const { data: agents, loading: agentsLoading } = useCollection(agentsQuery)

  const handleCreateAgent = async (data: any) => {
    if (!orgId) return
    try {
      await addDoc(collection(db, "organizations", orgId, "agents"), {
        ...data,
        status: "Active",
        voiceId: "default_natural",
        createdAt: serverTimestamp(),
      })
      toast({ title: "Agent Deployed", description: `${data.name} is now active.` })
      setIsCreating(false)
    } catch (e) {
      toast({ variant: "destructive", title: "Error", description: "Could not save agent." })
    }
  }

  const handleGenerate = async () => {
    if (!prompt) return
    setIsGenerating(true)
    try {
      const config = await aiAgentConfigFromPrompt({ description: prompt })
      await handleCreateAgent(config)
      setPrompt("")
    } catch (e) {
      toast({ variant: "destructive", title: "AI Error", description: "Generation failed." })
    } finally {
      setIsGenerating(false)
    }
  }

  if (!mounted) return <div className="p-20 text-center"><Loader2 className="animate-spin mx-auto" /></div>

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">AI Digital Workforce</h1>
          <p className="text-muted-foreground">Manage and deploy specialized voice agents.</p>
        </div>
        <Dialog open={isCreating} onOpenChange={setIsCreating}>
          <DialogTrigger asChild>
            <Button className="gap-2"><Plus className="size-4" /> New Agent</Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl h-[80vh] flex flex-col">
            <DialogHeader>
              <DialogTitle>Deploy AI Agent</DialogTitle>
              <DialogDescription>Use templates or generate a persona with AI.</DialogDescription>
            </DialogHeader>
            <Tabs defaultValue="templates" className="flex-1 overflow-hidden flex flex-col">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="templates">Templates</TabsTrigger>
                <TabsTrigger value="ai">AI Generator</TabsTrigger>
              </TabsList>
              <TabsContent value="templates" className="flex-1 overflow-y-auto p-4">
                <div className="grid grid-cols-2 gap-4">
                  {agentTemplates.map(t => (
                    <Card key={t.id} className="cursor-pointer hover:border-primary" onClick={() => handleCreateAgent({ name: t.name, role: t.role, purpose: t.desc })}>
                      <CardHeader className="flex flex-row items-center gap-3 pb-2">
                        <t.icon className="size-5 text-primary" />
                        <CardTitle className="text-sm">{t.name}</CardTitle>
                      </CardHeader>
                      <CardContent><p className="text-xs text-muted-foreground">{t.desc}</p></CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="ai" className="flex-1 p-4 space-y-4">
                <Textarea placeholder="Describe your agent..." className="h-40" value={prompt} onChange={e => setPrompt(e.target.value)} />
                <Button className="w-full gap-2" disabled={isGenerating} onClick={handleGenerate}>
                  {isGenerating ? <Loader2 className="animate-spin size-4" /> : <Sparkles className="size-4" />}
                  Generate Expert Persona
                </Button>
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      </div>

      {agentsLoading ? <Loader2 className="animate-spin" /> : (
        <div className="grid gap-6 md:grid-cols-3">
          {agents.map((agent: any) => (
            <Card key={agent.id} className="border-l-4 border-l-primary">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <CardTitle className="flex items-center gap-2"><Bot className="size-5" /> {agent.name}</CardTitle>
                  <Badge variant="secondary">{agent.role}</Badge>
                </div>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground h-12 overflow-hidden italic">
                {`"${agent.personality || agent.purpose}"`}
              </CardContent>
              <CardFooter className="pt-2 border-t text-[10px] flex justify-between bg-slate-50/50">
                <div className="flex items-center gap-1"><Mic2 className="size-3" /> Natural Voice</div>
                <div className="text-green-600 font-bold uppercase">Ready</div>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
