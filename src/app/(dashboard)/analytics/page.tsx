"use client"

import * as React from "react"
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  PhoneCall, 
  Calendar, 
  Download,
  Filter,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react"
import { 
  Bar, 
  BarChart, 
  Line, 
  LineChart, 
  ResponsiveContainer, 
  Tooltip, 
  XAxis, 
  YAxis,
  PieChart,
  Pie,
  Cell,
  CartesianGrid
} from "recharts"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"

const performanceData = [
  { name: "Mon", outbound: 400, inbound: 240, success: 320 },
  { name: "Tue", outbound: 300, inbound: 139, success: 280 },
  { name: "Wed", outbound: 200, inbound: 980, success: 590 },
  { name: "Thu", outbound: 278, inbound: 390, success: 400 },
  { name: "Fri", outbound: 189, inbound: 480, success: 350 },
  { name: "Sat", outbound: 239, inbound: 380, success: 310 },
  { name: "Sun", outbound: 349, inbound: 430, success: 390 },
]

const sentimentData = [
  { name: "Positive", value: 400, color: "hsl(var(--primary))" },
  { name: "Neutral", value: 300, color: "hsl(var(--secondary))" },
  { name: "Negative", value: 100, color: "hsl(var(--destructive))" },
]

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Performance Analytics</h1>
          <p className="text-muted-foreground">Deep dive into your AI agent effectiveness and campaign ROI.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="size-4" /> Export Report
          </Button>
          <Select defaultValue="7d">
            <SelectTrigger className="w-[180px]">
              <Calendar className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Select range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="24h">Last 24 Hours</SelectItem>
              <SelectItem value="7d">Last 7 Days</SelectItem>
              <SelectItem value="30d">Last 30 Days</SelectItem>
              <SelectItem value="90d">Last 90 Days</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Call Volume", value: "12,842", trend: "+12.5%", positive: true, icon: PhoneCall },
          { label: "Avg. Duration", value: "4m 32s", trend: "-2.1%", positive: true, icon: BarChart3 },
          { label: "Conversion Rate", value: "32.4%", trend: "+4.3%", positive: true, icon: TrendingUp },
          { label: "Active Agents", value: "18", trend: "0%", positive: true, icon: Users },
        ].map((stat, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
              <stat.icon className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                <span className={cn(
                  "font-medium flex items-center",
                  stat.positive ? "text-green-600" : "text-red-600"
                )}>
                  {stat.positive ? <ArrowUpRight className="size-3" /> : <ArrowDownRight className="size-3" />}
                  {stat.trend}
                </span>
                from last period
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Call Volume Trends</CardTitle>
            <CardDescription>Daily breakdown of inbound vs outbound interactions.</CardDescription>
          </CardHeader>
          <CardContent className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
                <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'white', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                  itemStyle={{ fontSize: '12px' }}
                />
                <Bar dataKey="outbound" name="Outbound" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="inbound" name="Inbound" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sentiment Analysis</CardTitle>
            <CardDescription>Overall customer mood detection.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] flex flex-col items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sentimentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sentimentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-3 gap-4 w-full mt-4 text-center">
              {sentimentData.map((item) => (
                <div key={item.name}>
                  <p className="text-xs font-medium text-muted-foreground uppercase">{item.name}</p>
                  <p className="text-lg font-bold">{Math.round((item.value / 800) * 100)}%</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Agent Performance</CardTitle>
                <CardDescription>Comparison of your top AI agents.</CardDescription>
              </div>
              <Button variant="ghost" size="sm">View All</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[
                { name: "SalesBot v2", success: 85, calls: 1240 },
                { name: "Support Assistant", success: 72, calls: 940 },
                { name: "Lead Qualifier", success: 91, calls: 620 },
                { name: "Booking Pro", success: 64, calls: 410 },
              ].map((agent) => (
                <div key={agent.name} className="flex items-center gap-4">
                  <div className="size-8 rounded bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                    {agent.name.substring(0, 2)}
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{agent.name}</span>
                      <span className="text-muted-foreground">{agent.calls} calls</span>
                    </div>
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary transition-all" 
                        style={{ width: `${agent.success}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold">{agent.success}%</p>
                    <p className="text-[10px] text-muted-foreground uppercase font-medium">Success</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Conversion Funnel</CardTitle>
            <CardDescription>Success rate across call stages.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
                <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="success" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={3} 
                  dot={{ r: 4, fill: 'white', strokeWidth: 2 }} 
                  activeDot={{ r: 6 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
