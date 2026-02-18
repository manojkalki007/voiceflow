"use client"

import * as React from "react"
import { 
  PhoneCall, 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  Zap,
  Users,
  Mic2,
  BrainCircuit,
  Rocket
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

const data = [
  { name: "Mon", calls: 120, conversion: 2.4 },
  { name: "Tue", calls: 150, conversion: 3.1 },
  { name: "Wed", calls: 180, conversion: 2.8 },
  { name: "Thu", calls: 220, conversion: 4.2 },
  { name: "Fri", calls: 210, conversion: 3.9 },
  { name: "Sat", calls: 80, conversion: 1.5 },
  { name: "Sun", calls: 40, conversion: 1.2 },
]

const stats = [
  { label: "AI Conversations", value: "24,842", icon: Mic2, trend: "+12%", color: "text-blue-600" },
  { label: "Successful Leads", value: "3,142", icon: TrendingUp, trend: "+8%", color: "text-green-600" },
  { label: "AI Efficiency", value: "94%", icon: BrainCircuit, trend: "+5%", color: "text-primary" },
  { label: "Live Agents", value: "12", icon: Rocket, trend: "Stable", color: "text-amber-600" },
]

export default function DashboardPage() {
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
        {stats.map((stat) => (
          <Card key={stat.label} className="overflow-hidden border-t-4 border-t-primary/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</CardTitle>
              <stat.icon className={cn("size-4", stat.color)} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                <span className={stat.trend.startsWith("+") ? "text-green-600 font-medium" : "text-amber-600 font-medium"}>
                  {stat.trend}
                </span>{" "}
                vs last week
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 shadow-sm border-none bg-white">
          <CardHeader>
            <CardTitle className="text-lg">Conversation Velocity</CardTitle>
            <CardDescription>Automated AI call volume across active campaigns.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <XAxis dataKey="name" stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip cursor={{fill: 'rgba(0,0,0,0.05)'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
                <Bar dataKey="calls" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="col-span-3 shadow-sm border-none bg-white">
          <CardHeader>
            <CardTitle className="text-lg">Agent Learning Index</CardTitle>
            <CardDescription>Accuracy and sentiment improvement trends.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <XAxis dataKey="name" stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="conversion" stroke="hsl(var(--secondary))" strokeWidth={3} dot={{ r: 4, fill: 'white', strokeWidth: 2 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="col-span-2 shadow-sm border-none bg-white overflow-hidden">
          <CardHeader className="border-b pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Active AI Conversations</CardTitle>
                <CardDescription>Real-time interactions currently being handled by agents.</CardDescription>
              </div>
              <Badge variant="outline" className="text-[10px] h-6">8 Concurrent Calls</Badge>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-slate-50">
              {[
                { name: "Global Logistics", status: "Pitching", agent: "SalesBot v3", score: 85, duration: "3:42" },
                { name: "Sarah Connor", status: "Qualifying", agent: "Support AI", score: 92, duration: "1:15" },
                { name: "Innotech Corp", status: "Scheduling", agent: "Booking Agent", score: 78, duration: "4:02" },
                { name: "John Wick", status: "Closing", agent: "SalesBot v3", score: 96, duration: "2:55" },
              ].map((activity, i) => (
                <div key={i} className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center relative">
                      <Mic2 className="size-5 text-primary" />
                      <div className="absolute -bottom-1 -right-1 size-3 bg-green-500 rounded-full border-2 border-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{activity.name}</p>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-tight font-medium">{activity.agent} • {activity.status}</p>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-6">
                    <div>
                      <p className="text-xs font-bold text-primary">{activity.score}%</p>
                      <p className="text-[10px] text-muted-foreground uppercase">Insight</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium tabular-nums">{activity.duration}</p>
                      <p className="text-[10px] text-muted-foreground uppercase">Live</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-none bg-primary text-primary-foreground relative overflow-hidden">
          <CardHeader>
            <CardTitle className="text-lg">Self-Learning Summary</CardTitle>
            <CardDescription className="text-primary-foreground/70">Optimization insights generated by AI today.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 relative z-10">
            <div className="bg-white/10 p-4 rounded-xl border border-white/10">
              <p className="text-xs font-medium mb-2 opacity-80 uppercase tracking-wider">Top Insight</p>
              <p className="text-sm font-medium leading-tight">"Agents in the 'Sales' campaign show 22% higher engagement when using the 'Empathetic' tone during the first 30 seconds."</p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span>Prompt Optimization</span>
                <span className="font-bold">84% Success</span>
              </div>
              <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-white w-[84%]" />
              </div>
            </div>
            <Button variant="secondary" className="w-full h-10 font-semibold shadow-lg">Apply Recommended Updates</Button>
          </CardContent>
          <Zap className="absolute -right-8 -bottom-8 size-48 opacity-10 rotate-12" />
        </Card>
      </div>
    </div>
  )
}