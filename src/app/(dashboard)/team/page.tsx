
"use client"

import * as React from "react"
import { 
  Users, 
  UserPlus, 
  Mail, 
  Shield, 
  MoreVertical, 
  Search, 
  Loader2,
  Trash2,
  CheckCircle2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { Label } from "@/components/ui/label"
import { useUser, useFirestore, useCollection } from "@/firebase"
import { collection, query, where, addDoc, serverTimestamp } from "firebase/firestore"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

export default function TeamPage() {
  const [mounted, setMounted] = React.useState(false)
  const { user } = useUser()
  const db = useFirestore()
  const { toast } = useToast()
  const [isInviting, setIsInviting] = React.useState(false)
  const [searchQuery, setSearchQuery] = React.useState("")

  const [inviteData, setInviteData] = React.useState({
    email: "",
    name: "",
    role: "operator"
  })

  React.useEffect(() => {
    setMounted(true)
  }, [])

  // Derive orgId (simulation matching existing logic)
  const orgId = user ? `org_${user.uid.substring(0, 5)}` : null

  const usersQuery = React.useMemo(() => {
    if (!db || !orgId) return null
    return query(collection(db, "users"), where("orgId", "==", orgId))
  }, [db, orgId])

  const { data: teamMembers, loading: teamLoading } = useCollection(usersQuery)

  const handleInvite = async () => {
    if (!orgId || !inviteData.email || !inviteData.name) return
    
    try {
      // In a real app, this would trigger an email invitation via Cloud Function
      // For the prototype, we add a "pending" user profile
      const usersRef = collection(db, "users")
      await addDoc(usersRef, {
        name: inviteData.name,
        email: inviteData.email,
        role: inviteData.role,
        orgId,
        status: "inactive", // Pending invitation
        createdAt: serverTimestamp(),
      })
      
      toast({
        title: "Invitation Sent",
        description: `${inviteData.name} has been invited to join the organization.`,
      })
      setIsInviting(false)
      setInviteData({ email: "", name: "", role: "operator" })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Invite Failed",
        description: "There was an error sending the invitation.",
      })
    }
  }

  if (!mounted) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    )
  }

  const filteredMembers = teamMembers?.filter(member => 
    member.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.email?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Team Management</h1>
          <p className="text-muted-foreground">Manage roles, permissions, and workspace access for your organization.</p>
        </div>
        <Dialog open={isInviting} onOpenChange={setIsInviting}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <UserPlus className="size-4" />
              Invite Member
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Invite to Organization</DialogTitle>
              <DialogDescription>
                Send an invitation to a new team member. They will receive an email to join your workspace.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input 
                  placeholder="e.g. John Doe" 
                  value={inviteData.name}
                  onChange={(e) => setInviteData(d => ({...d, name: e.target.value}))}
                />
              </div>
              <div className="space-y-2">
                <Label>Email Address</Label>
                <Input 
                  type="email" 
                  placeholder="john@example.com" 
                  value={inviteData.email}
                  onChange={(e) => setInviteData(d => ({...d, email: e.target.value}))}
                />
              </div>
              <div className="space-y-2">
                <Label>Role</Label>
                <Select value={inviteData.role} onValueChange={(val) => setInviteData(d => ({...d, role: val}))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="owner">Owner (Full access + Billing)</SelectItem>
                    <SelectItem value="admin">Admin (Manage agents & users)</SelectItem>
                    <SelectItem value="operator">Operator (View analytics & records)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsInviting(false)}>Cancel</Button>
              <Button onClick={handleInvite}>Send Invitation</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input 
            className="pl-10 border-none shadow-none focus-visible:ring-0" 
            placeholder="Search by name or email..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <Card className="overflow-hidden border-none shadow-sm">
        <Table>
          <TableHeader className="bg-slate-50/50">
            <TableRow>
              <TableHead>Member</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {teamLoading ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-10">
                  <Loader2 className="size-6 animate-spin mx-auto text-primary mb-2" />
                  <p className="text-xs text-muted-foreground">Loading team records...</p>
                </TableCell>
              </TableRow>
            ) : filteredMembers?.map((member: any) => (
              <TableRow key={member.id} className="group hover:bg-slate-50/80">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                      {member.name?.substring(0, 2).toUpperCase() || '??'}
                    </div>
                    <div>
                      <div className="font-medium">{member.name}</div>
                      <div className="text-xs text-muted-foreground">{member.email}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1.5">
                    <Shield className="size-3 text-muted-foreground" />
                    <span className="text-xs capitalize">{member.role}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge 
                    variant={member.status === "active" ? "default" : "secondary"}
                    className={cn(
                      "capitalize text-[10px] px-2",
                      member.status === "active" ? "bg-green-100 text-green-700 hover:bg-green-100 border-none" : "bg-slate-100 text-slate-700 hover:bg-slate-100 border-none"
                    )}
                  >
                    {member.status || 'Active'}
                  </Badge>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">
                  {member.createdAt?.toDate ? member.createdAt.toDate().toLocaleDateString() : 'New'}
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" disabled={member.role === 'owner'}>
                    <Trash2 className="size-4 text-muted-foreground hover:text-destructive transition-colors" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {!teamLoading && filteredMembers?.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-20 text-muted-foreground">
                  No team members found matching your search.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>

      <Card className="bg-primary/5 border-primary/10">
        <CardHeader className="flex flex-row items-center gap-4">
          <CheckCircle2 className="size-8 text-primary" />
          <div>
            <CardTitle className="text-lg">Role-Based Access Control</CardTitle>
            <CardDescription>
              Owners have full billing control. Admins can manage agents and campaigns. Operators can view and review calls.
            </CardDescription>
          </div>
        </CardHeader>
      </Card>
    </div>
  )
}
