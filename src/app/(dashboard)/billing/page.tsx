
"use client"

import * as React from "react"
import { 
  CreditCard, 
  History, 
  PlusCircle, 
  Zap, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Download,
  ArrowUpRight
} from "lucide-react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function BillingPage() {
  const [balance, setBalance] = React.useState(2450)
  const [plan, setPlan] = React.useState("Pro")

  const invoices = [
    { id: "INV-2024-001", amount: 299, status: "Paid", date: "Oct 1, 2024", due: "Oct 7, 2024" },
    { id: "INV-2024-002", amount: 450, status: "Overdue", date: "Nov 1, 2024", due: "Nov 7, 2024" },
    { id: "INV-2024-003", amount: 299, status: "Pending", date: "Dec 1, 2024", due: "Dec 7, 2024" },
  ]

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Billing & Credits</h1>
          <p className="text-muted-foreground">Manage your subscription, credits, and usage-based costs.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="size-4" /> Download Statement
          </Button>
          <Button className="gap-2">
            <PlusCircle className="size-4" /> Buy Credits
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="relative overflow-hidden bg-primary text-primary-foreground shadow-xl shadow-primary/20">
          <CardHeader>
            <CardTitle className="text-lg font-medium opacity-80">Current Plan</CardTitle>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-4xl font-bold tracking-tighter">{plan}</span>
              <span className="text-sm opacity-60">/ annually</span>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1">
              <div className="flex justify-between text-xs opacity-70">
                <span>Monthly Credits Included</span>
                <span>5000</span>
              </div>
              <Progress value={80} className="h-1.5 bg-white/20" indicatorClassName="bg-white" />
            </div>
          </CardContent>
          <CardFooter className="bg-black/10">
            <Button variant="ghost" className="w-full text-white hover:bg-white/10 gap-2">
              Upgrade Plan <ArrowUpRight className="size-4" />
            </Button>
          </CardFooter>
          <Zap className="absolute -right-4 -bottom-4 size-32 opacity-10" />
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Credit Balance</CardTitle>
                <CardDescription>Available credits for AI usage and calls.</CardDescription>
              </div>
              <Badge variant="outline" className="px-4 py-1 text-lg font-bold">
                {balance.toLocaleString()} Credits
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Voice (min)", usage: "1,240", icon: Clock },
                { label: "STT (msgs)", usage: "8,400", icon: CheckCircle2 },
                { label: "TTS (msgs)", usage: "3,100", icon: Zap },
                { label: "CRM Syncs", usage: "450", icon: History },
              ].map((item) => (
                <div key={item.label} className="p-4 rounded-xl border bg-muted/30">
                  <div className="bg-background size-8 rounded-lg flex items-center justify-center mb-2">
                    <item.icon className="size-4 text-primary" />
                  </div>
                  <p className="text-xs text-muted-foreground font-medium uppercase">{item.label}</p>
                  <p className="text-lg font-bold">{item.usage}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="invoices" className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-md">
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="history">Usage History</TabsTrigger>
          <TabsTrigger value="methods">Payment Methods</TabsTrigger>
        </TabsList>
        <TabsContent value="invoices" className="pt-4">
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice #</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Issue Date</TableHead>
                  <TableHead>Due In</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.map((inv) => (
                  <TableRow key={inv.id}>
                    <TableCell className="font-medium">{inv.id}</TableCell>
                    <TableCell>${inv.amount}</TableCell>
                    <TableCell>{inv.date}</TableCell>
                    <TableCell>
                      {inv.status !== 'Paid' ? (
                        <div className="flex items-center gap-2 text-amber-600 font-medium">
                          <Clock className="size-3" /> 2d 14h 05m
                        </div>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={inv.status === "Paid" ? "default" : "secondary"}
                        className={cn(
                          inv.status === "Paid" && "bg-green-100 text-green-700",
                          inv.status === "Overdue" && "bg-red-100 text-red-700"
                        )}
                      >
                        {inv.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">View PDF</Button>
                      {inv.status !== 'Paid' && <Button size="sm" className="ml-2">Pay Now</Button>}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>
        <TabsContent value="history" className="pt-4">
          <Card className="p-8 text-center text-muted-foreground">
            <History className="size-12 mx-auto mb-4 opacity-20" />
            <p>Detailed daily usage logs will appear here.</p>
          </Card>
        </TabsContent>
        <TabsContent value="methods" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Saved Payment Methods</CardTitle>
              <CardDescription>Securely manage your credit cards and billing information.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-xl">
                <div className="flex items-center gap-4">
                  <div className="bg-muted p-2 rounded">
                    <CreditCard className="size-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Visa ending in 4242</p>
                    <p className="text-xs text-muted-foreground">Expires 12/26</p>
                  </div>
                </div>
                <Badge>Default</Badge>
              </div>
              <Button variant="outline" className="w-full border-dashed">
                <PlusCircle className="size-4 mr-2" /> Add New Card
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Card className="border-amber-200 bg-amber-50/50">
        <CardHeader className="flex flex-row items-center gap-4">
          <AlertCircle className="size-8 text-amber-600" />
          <div>
            <CardTitle className="text-amber-800">Auto-Recharge Active</CardTitle>
            <CardDescription className="text-amber-700">Your account will automatically purchase 1,000 credits when balance falls below 100.</CardDescription>
          </div>
        </CardHeader>
      </Card>
    </div>
  )
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(" ")
}
