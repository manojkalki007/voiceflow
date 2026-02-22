
"use client"

import * as React from "react"
import { 
  Mic2, 
  BrainCircuit, 
  Rocket, 
  TrendingUp, 
  Zap,
  Loader2
} from "lucide-react"
import { 
  Bar, 
  BarChart, 
  Line, 
  LineChart, 
  ResponsiveContainer, 
  Tooltip, 
  XAxis, 
  YAxis 
} from "recharts"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useUser, useFirestore, useCollection } from "@/firebase"
import { collection, query, where, limit } from "firebase/firestore"

const chartData = [
  { name: "Mon", calls: 120, conversion: 2.4 },
  { name: "Tue", calls: 150, conversion: 3.1 },
  { name: "Wed", calls: 180, conversion: 2.8 },
  { name: "Thu", calls: 220, conversion: 4.2 },
  { name: "Fri", calls: 210, conversion: 3.9 },
  { name: "Sat", calls: 80, conversion: 1.5 },
  { name: "Sun", calls: 40, conversion: 1.2 },
]

export default function DashboardPage() {
  const [mounted, setMounted] = React.useState(false)
  const { user } = useUser()
  const db = useFirestore()

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const orgId = user ? `org_${user.uid.substring(0, 5)}` : null

  const callsQuery = React.useMemo(() => {
    if (!db || !orgId) return null
    return query(collection(db, "organizations", orgId, "calls"), limit(4))
  }, [db, orgId])

  const { data: activeCalls, loading: callsLoading } = useCollection(callsQuery)

  if (!mounted) return <div className="flex justify-center py-20"><Loader2 className="animate-spin" /></div>

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Intelligence Hub</h1>
          <p className="text-muted-foreground">Real-time performance of your self-evolving AI workforce.</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 gap-1 px-3 py-1">
            <span className="size-1.5 rounded-full bg-green-500 animate-pulse" />
            Live Voice Processing Active
          </Badge>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "AI Conversations", value: "24,842", icon: Mic2, trend: "+12%", color: "text-blue-600" },
          { label: "Successful Leads", value: "3,142", icon: TrendingUp, trend: "+8%", color: "text-green-600" },
          { label: "AI Efficiency", value: "94%", icon: BrainCircuit, trend: "+5%", color: "text-primary" },
          { label: "Live Agents", value: "12", icon: Rocket, trend: "Stable", color: "text-amber-600" },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground uppercase">{stat.label}</CardTitle>
              <stat.icon className={cn("size-4", stat.color)} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-green-600 font-medium">{stat.trend}</span> vs last week
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Conversation Velocity</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip cursor={{fill: 'rgba(0,0,0,0.05)'}} />
                <Bar dataKey="calls" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Agent Learning Index</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <XAxis dataKey="name" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="conversion" stroke="hsl(var(--secondary))" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {callsLoading ? <div className="p-4 text-center">Loading...</div> : (
              <div className="divide-y">
                {activeCalls.length > 0 ? activeCalls.map((call: any) => (
                  <div key={call.id} className="flex items-center justify-between p-4 hover:bg-slate-50">
                    <div className="flex items-center gap-3">
                      <Mic2 className="size-5 text-primary" />
                      <div>
                        <p className="font-semibold text-sm">{call.contactPhone}</p>
                        <p className="text-[10px] text-muted-foreground uppercase">{call.outcome || 'Processing'}</p>
                      </div>
                    </div>
                    <p className="text-xs font-bold text-primary">{call.interestScore || 0}% Score</p>
                  </div>
                )) : <div className="p-8 text-center text-muted-foreground">No recent calls found.</div>}
              </div>
            )}
          </CardContent>
        </Card>
        <Card className="bg-primary text-primary-foreground relative overflow-hidden">
          <CardHeader>
            <CardTitle>AI Optimization</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 relative z-10">
            <div className="bg-white/10 p-4 rounded-xl border border-white/10">
              <p className="text-sm font-medium">"Agents show 22% higher engagement when using the 'Empathetic' tone during first 30 seconds."</p>
            </div>
            <Button variant="secondary" className="w-full">Apply Recommendations</Button>
          </CardContent>
          <Zap className="absolute -right-8 -bottom-8 size-48 opacity-10 rotate-12" />
        </Card>
      </div>
    </div>
  )
}
