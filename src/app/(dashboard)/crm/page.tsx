"use client"

import * as React from "react"
import { Database, Plus, CheckCircle2, Cloud, ExternalLink, Settings, UserCheck, Phone, Mail, DollarSign, Calendar, Filter, Search } from "lucide-react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { useFirestore, useUser, useCollection } from "@/firebase"
import { collection, query, orderBy } from "firebase/firestore"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function CRMPage() {
  const { user } = useUser()
  const db = useFirestore()
  
  // Get Org ID from User Profile
  const [orgId, setOrgId] = React.useState<string | null>(null)
  
  React.useEffect(() => {
    if (user) {
      // In a real app we'd fetch the user profile, for MVP we use the same orgId logic
      setOrgId(`org_${user.uid.substring(0, 5)}`) // simplified
    }
  }, [user])

  const leadsQuery = React.useMemo(() => {
    if (!db || !orgId) return null
    return query(collection(db, "organizations", orgId, "leads"), orderBy("name", "asc"))
  }, [db, orgId])

  const { data: leads, loading: leadsLoading } = useCollection(leadsQuery)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Lead Intelligence</h1>
        <p className="text-muted-foreground">Extracted insights from AI conversations, synced with your CRM.</p>
      </div>

      <Tabs defaultValue="leads" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="leads">Captured Leads</TabsTrigger>
          <TabsTrigger value="integrations">CRM Integrations</TabsTrigger>
        </TabsList>
        
        <TabsContent value="leads" className="space-y-4 pt-4">
          <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input className="pl-10 border-none shadow-none" placeholder="Search leads by name, email or intent..." />
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="size-4" />
              Filters
            </Button>
          </div>

          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Lead Info</TableHead>
                  <TableHead>Intent</TableHead>
                  <TableHead>Budget/Timeline</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {leadsLoading ? (
                  <TableRow><TableCell colSpan={5} className="text-center py-10">Loading leads...</TableCell></TableRow>
                ) : (
                  leads?.map((lead: any) => (
                    <TableRow key={lead.id}>
                      <TableCell>
                        <div className="font-medium">{lead.name || 'Anonymous'}</div>
                        <div className="text-xs text-muted-foreground flex flex-col">
                          <span className="flex items-center gap-1"><Phone className="size-3" /> {lead.phone}</span>
                          <span className="flex items-center gap-1"><Mail className="size-3" /> {lead.email || 'N/A'}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={lead.intent === 'interested' ? 'default' : 'secondary'}>
                          {lead.intent?.replace('_', ' ') || 'detected...'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="text-xs space-y-1">
                          <div className="flex items-center gap-1 font-medium"><DollarSign className="size-3 text-green-600" /> {lead.budget || 'Unspecified'}</div>
                          <div className="flex items-center gap-1"><Calendar className="size-3 text-blue-600" /> {lead.timeline || 'Unknown'}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="capitalize">{lead.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">Details</Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
                {!leadsLoading && leads?.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-20 text-muted-foreground">
                      <UserCheck className="size-12 mx-auto mb-4 opacity-10" />
                      <p>No leads captured yet. Leads will appear here once AI agents finish qualifying calls.</p>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="integrations" className="space-y-6 pt-4">
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { id: "salesforce", name: "Salesforce", status: "Connected", desc: "Sync leads & call logs." },
              { id: "hubspot", name: "HubSpot", status: "Disconnected", desc: "Automate deal pipelines." },
              { id: "zoho", name: "Zoho CRM", status: "Disconnected", desc: "Update contacts in real-time." },
              { id: "zapier", name: "Zapier", status: "Connected", desc: "Connect to 5000+ apps." },
            ].map((crm) => (
              <Card key={crm.id}>
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Cloud className="size-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{crm.name}</CardTitle>
                      <Badge variant={crm.status === "Connected" ? "default" : "secondary"}>{crm.status}</Badge>
                    </div>
                    <CardDescription>{crm.desc}</CardDescription>
                  </div>
                </CardHeader>
                <CardFooter className="bg-muted/30 py-3 flex justify-between">
                  <Button variant="ghost" size="sm" className="gap-2"><Settings className="size-4" /> Config</Button>
                  <Button variant={crm.status === 'Connected' ? 'outline' : 'default'} size="sm">
                    {crm.status === 'Connected' ? 'Disconnect' : 'Connect'}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
