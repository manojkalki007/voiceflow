
"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { 
  LayoutDashboard, 
  UserRound, 
  Megaphone, 
  PhoneCall, 
  BarChart3, 
  Database, 
  Settings, 
  LogOut,
  Mic2,
  Wallet,
  Users,
  Phone,
  UserPlus
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"
import { useAuth } from "@/firebase"
import { signOut } from "firebase/auth"

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Agents", href: "/agents", icon: UserRound },
  { name: "Campaigns", href: "/campaigns", icon: Megaphone },
  { name: "Telephony", href: "/telephony", icon: Phone },
  { name: "Lead CRM", href: "/crm", icon: Users },
  { name: "Team", href: "/team", icon: UserPlus },
  { name: "Call Records", href: "/calls", icon: PhoneCall },
  { name: "Billing", href: "/billing", icon: Wallet },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Integrations", href: "/settings", icon: Database },
  { name: "Settings", href: "/settings", icon: Settings },
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const auth = useAuth()
  const { state } = useSidebar()

  const handleSignOut = async () => {
    try {
      await signOut(auth)
      router.push("/")
    } catch (error) {
      console.error("Sign out error", error)
    }
  }

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="h-16 flex items-center px-6">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="bg-primary text-primary-foreground p-1.5 rounded-lg shadow-lg">
            <Mic2 className="size-6" />
          </div>
          {state !== "collapsed" && (
            <span className="font-headline font-bold text-xl tracking-tight">VoiceFlow AI</span>
          )}
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu className="px-3 gap-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <SidebarMenuItem key={item.name}>
                <SidebarMenuButton asChild isActive={isActive} tooltip={item.name}>
                  <Link href={item.href} className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-md transition-all group",
                    isActive ? "bg-primary text-primary-foreground shadow-md" : "hover:bg-accent hover:text-accent-foreground"
                  )}>
                    <item.icon className={cn("size-5", isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-primary")} />
                    <span>{item.name}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton 
              className="w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/10"
              onClick={handleSignOut}
            >
              <LogOut className="size-5" />
              <span>Sign Out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
