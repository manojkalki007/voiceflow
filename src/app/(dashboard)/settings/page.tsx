
"use client"

import * as React from "react"
import { 
  Building2, 
  Shield, 
  Bell, 
  Key, 
  Globe, 
  UserPlus, 
  Trash2, 
  Save,
  Phone,
  Cloud
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useUser, useFirestore, useDoc } from "@/firebase"
import { doc, updateDoc, serverTimestamp } from "firebase/firestore"
import { useToast } from "@/hooks/use-toast"

export default function SettingsPage() {
  const { user } = useUser()
  const db = useFirestore()
  const { toast } = useToast()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  // In production, orgId would be fetched from user profile
  // For prototype, we derive it
  const orgId = user ? `org_${user.uid.substring(0, 5)}` : null
  const orgRef = React.useMemo(() => orgId ? doc(db, "organizations", orgId) : null, [db, orgId])
  const { data: organization } = useDoc(orgRef)

  const [telephony, setTelephony] = React.useState({
    provider: "twilio",
    accountSid: "",
    apiKey: "",
    apiSecret: "",
    fromNumber: ""
  })

  React.useEffect(() => {
    if (organization?.telephonyConfig) {
      setTelephony(organization.telephonyConfig)
    }
  }, [organization])

  const handleSaveTelephony = async () => {
    if (!orgRef) return
    try {
      await updateDoc(orgRef, {
        telephonyConfig: telephony,
        updatedAt: serverTimestamp()
      })
      toast({ title: "Settings Saved", description: "Telephony provider connected successfully." })
    } catch (e) {
      toast({ variant: "destructive", title: "Save Failed", description: "Could not update telephony settings." })
    }
  }

  if (!mounted) return null

  return (
    <div className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your organization and account preferences.</p>
      </div>

      <Tabs defaultValue="organization" className="space-y-6">
        <TabsList className="bg-white p-1 rounded-xl shadow-sm border h-11">
          <TabsTrigger value="organization" className="gap-2">
            <Building2 className="size-4" /> Organization
          </TabsTrigger>
          <TabsTrigger value="telephony" className="gap-2">
            <Phone className="size-4" /> Telephony
          </TabsTrigger>
          <TabsTrigger value="api" className="gap-2">
            <Key className="size-4" /> API Keys
          </TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2">
            <Bell className="size-4" /> Notifications
          </TabsTrigger>
        </TabsList>

        <TabsContent value="organization">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Organization Profile</CardTitle>
                <CardDescription>Update your company details and workspace information.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-6 pb-6 border-b">
                  <Avatar className="size-20 border-4 border-white shadow-lg">
                    <AvatarImage src={`https://picsum.photos/seed/${orgId}/200`} />
                    <AvatarFallback>VF</AvatarFallback>
                  </Avatar>
                  <div className="space-y-2">
                    <Button variant="outline" size="sm">Change Logo</Button>
                    <p className="text-xs text-muted-foreground">JPG, PNG or GIF. Max size 2MB.</p>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="org-name">Organization Name</Label>
                    <Input id="org-name" value={organization?.name || ""} readOnly />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="org-email">Support Email</Label>
                    <Input id="org-email" type="email" value={organization?.billingEmail || ""} readOnly />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="telephony">
          <Card>
            <CardHeader>
              <CardTitle>Telephony Provider</CardTitle>
              <CardDescription>Connect VoiceFlow to your Twilio or Exotel accounts to enable real calls.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Provider</Label>
                <Select value={telephony.provider} onValueChange={(val) => setTelephony(t => ({...t, provider: val}))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="twilio">Twilio (Global)</SelectItem>
                    <SelectItem value="exotel">Exotel (India & SE Asia)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Account SID / Key</Label>
                  <Input 
                    placeholder={telephony.provider === 'twilio' ? 'AC...' : 'Exotel Key'} 
                    value={telephony.accountSid}
                    onChange={(e) => setTelephony(t => ({...t, accountSid: e.target.value}))}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Auth Token / API Secret</Label>
                  <Input 
                    type="password" 
                    placeholder="••••••••••••" 
                    value={telephony.apiKey}
                    onChange={(e) => setTelephony(t => ({...t, apiKey: e.target.value}))}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Sender ID / Phone Number</Label>
                  <Input 
                    placeholder="+1 234 567 8900" 
                    value={telephony.fromNumber}
                    onChange={(e) => setTelephony(t => ({...t, fromNumber: e.target.value}))}
                  />
                </div>
              </div>

              <div className="bg-muted/30 p-4 rounded-lg border border-dashed text-sm flex items-start gap-3">
                <Cloud className="size-5 text-primary mt-0.5" />
                <div>
                  <p className="font-semibold">Webhook URL</p>
                  <p className="text-muted-foreground mt-1">Configure your telephony provider to send events to:</p>
                  <code className="bg-background px-2 py-1 rounded mt-2 block w-fit text-primary font-mono text-xs">
                    https://api.voiceflow.ai/webhooks/{telephony.provider}/{orgId}
                  </code>
                </div>
              </div>
            </CardContent>
            <CardFooter className="bg-muted/30 border-t py-4">
              <Button onClick={handleSaveTelephony} className="ml-auto gap-2">
                <Save className="size-4" /> Save Configuration
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="api">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>API Access Tokens</CardTitle>
                  <CardDescription>Manage keys to access VoiceFlow AI programmatically.</CardDescription>
                </div>
                <Button variant="outline" size="sm">Generate New Key</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Production Key", key: "vf_live_••••••••••••••••••••", created: "Oct 12, 2024", lastUsed: "2 mins ago" },
                ].map((key) => (
                  <div key={key.name} className="flex items-center justify-between p-4 border rounded-xl bg-muted/20">
                    <div className="space-y-1">
                      <p className="font-semibold text-sm">{key.name}</p>
                      <p className="font-mono text-xs text-muted-foreground">{key.key}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
