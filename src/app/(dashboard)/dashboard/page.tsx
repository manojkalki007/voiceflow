
"use client"

import * as React from "react"
import { 
  PhoneCall, 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  Zap,
  Users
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
  { label: "Total Calls", value: "1,284", icon: PhoneCall, trend: "+12%", color: "text-blue-600" },
  { label: "Calls Completed", value: "1,142", icon: CheckCircle2, trend: "+8%", color: "text-green-600" },
  { label: "Calls Pending", value: "142", icon: Clock, trend: "-5%", color: "text-amber-600" },
  { label: "Interested Leads", value: "328", icon: TrendingUp, trend: "+18%", color: "text-primary" },
]

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, Alex. Here's what's happening with your AI agents today.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
              <stat.icon className={cn("size-4", stat.color)} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className={stat.trend.startsWith("+") ? "text-green-600 font-medium" : "text-red-600 font-medium"}>
                  {stat.trend}
                </span>{" "}
                from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Calling Trends</CardTitle>
            <CardDescription>Daily call volume across all active campaigns.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                <Tooltip />
                <Bar dataKey="calls" fill="currentColor" radius={[4, 4, 0, 0]} className="fill-primary" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Conversion Rate</CardTitle>
            <CardDescription>Percentage of calls resulting in interested leads.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />
                <Tooltip />
                <Line type="monotone" dataKey="conversion" stroke="currentColor" strokeWidth={2} className="stroke-secondary" dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Live call logs and status updates.</CardDescription>
            </div>
            <Badge variant="outline" className="flex gap-1 items-center bg-green-50 text-green-700 border-green-200">
              <span className="size-2 rounded-full bg-green-500 animate-pulse" />
              Live
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[
                { name: "John Doe", status: "Connected", agent: "SalesBot v2", duration: "2:45", time: "2 mins ago" },
                { name: "Jane Smith", status: "Interested", agent: "Lead Qualifier", duration: "4:12", time: "5 mins ago" },
                { name: "Robert Wilson", status: "Busy", agent: "SalesBot v2", duration: "0:00", time: "12 mins ago" },
                { name: "Michael Brown", status: "Connected", agent: "Support Assistant", duration: "1:30", time: "15 mins ago" },
              ].map((activity, i) => (
                <div key={i} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                  <div className="flex items-center gap-4">
                    <div className="size-10 rounded-full bg-accent/20 flex items-center justify-center">
                      <PhoneCall className="size-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-semibold">{activity.name}</p>
                      <p className="text-xs text-muted-foreground">Handled by {activity.agent}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant={activity.status === "Interested" ? "default" : "secondary"}>
                      {activity.status}
                    </Badge>
                    <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Active Campaigns</CardTitle>
            <CardDescription>Performance of current call runs.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "Q4 Sales Outreach", progress: 75, status: "Running" },
                { name: "Customer Feedback", progress: 42, status: "Running" },
                { name: "Webinar Invites", progress: 100, status: "Completed" },
              ].map((campaign) => (
                <div key={campaign.name} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{campaign.name}</span>
                    <span className="text-muted-foreground">{campaign.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className={cn("h-full transition-all", campaign.status === "Completed" ? "bg-green-500" : "bg-primary")} 
                      style={{ width: `${campaign.progress}%` }} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(" ")
}
