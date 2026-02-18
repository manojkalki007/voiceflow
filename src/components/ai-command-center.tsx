
"use client"

import * as React from "react"
import { Sparkles, Send, X, Bot, Command, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { executeAiCommand, type ExecuteCommandOutput } from "@/ai/flows/execute-command-flow"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"

export function AiCommandCenter() {
  const [isOpen, setIsOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const [loading, setLoading] = React.useState(false)
  const [history, setHistory] = React.useState<{ q: string; r: ExecuteCommandOutput }[]>([])
  const router = useRouter()

  const handleCommand = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim() || loading) return

    setLoading(true)
    try {
      const result = await executeAiCommand({ command: query })
      setHistory(prev => [{ q: query, r: result }, ...prev])
      setQuery("")
      
      // Auto-navigation if high confidence
      if (result.suggestedRoute && result.suggestedRoute !== "#") {
        setTimeout(() => router.push(result.suggestedRoute), 2000)
      }
    } catch (error) {
      console.error("AI Command Error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <Button 
          size="lg" 
          className="rounded-full size-14 shadow-2xl shadow-primary/40 gap-0 p-0"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="size-6" /> : <Sparkles className="size-6 animate-pulse" />}
        </Button>
      </div>

      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-full max-w-md animate-in slide-in-from-bottom-4 duration-300">
          <Card className="shadow-2xl border-primary/20 bg-background/95 backdrop-blur-sm overflow-hidden h-[500px] flex flex-col">
            <CardHeader className="bg-primary text-primary-foreground p-4">
              <div className="flex items-center gap-2">
                <Bot className="size-5" />
                <CardTitle className="text-lg">AI Command Center</CardTitle>
              </div>
              <p className="text-xs text-primary-foreground/70">Control VoiceFlow with natural language</p>
            </CardHeader>
            <CardContent className="flex-1 overflow-hidden p-0 flex flex-col">
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {history.length === 0 && (
                    <div className="text-center py-10 text-muted-foreground space-y-4">
                      <Command className="size-12 mx-auto opacity-20" />
                      <p className="text-sm">Try asking:<br/>"Show me last month's billing insights"<br/>"Create a new sales agent for real estate"</p>
                    </div>
                  )}
                  {history.map((item, i) => (
                    <div key={i} className="space-y-2 animate-in fade-in slide-in-from-top-2">
                      <div className="flex justify-end">
                        <div className="bg-muted px-3 py-2 rounded-2xl rounded-tr-none text-sm max-w-[80%]">
                          {item.q}
                        </div>
                      </div>
                      <div className="flex justify-start">
                        <div className="bg-primary/5 border border-primary/10 px-3 py-2 rounded-2xl rounded-tl-none text-sm max-w-[80%]">
                          <p className="font-medium text-primary mb-1">VoiceFlow AI</p>
                          <p className="text-muted-foreground mb-2">{item.r.response}</p>
                          {item.r.suggestedRoute && (
                            <Button size="sm" variant="outline" className="h-7 text-xs gap-1" onClick={() => router.push(item.r.suggestedRoute)}>
                              Go to {item.r.suggestedRoute.replace('/', '') || 'Home'} <ArrowRight className="size-3" />
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  {loading && (
                    <div className="flex justify-start">
                      <div className="bg-primary/5 border border-primary/10 px-3 py-2 rounded-2xl rounded-tl-none text-sm animate-pulse">
                        Analyzing command...
                      </div>
                    </div>
                  )}
                </div>
              </ScrollArea>
              
              <div className="p-4 border-t bg-muted/30">
                <form onSubmit={handleCommand} className="flex gap-2">
                  <Input 
                    placeholder="Type a command..." 
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    disabled={loading}
                    className="bg-background shadow-inner"
                  />
                  <Button type="submit" disabled={loading || !query.trim()}>
                    <Send className="size-4" />
                  </Button>
                </form>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  )
}
