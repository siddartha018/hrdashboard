"use client"

import * as React from "react"
import {
  Home,
  Users,
  Briefcase,
  Building,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

// This is sample data.
const data = {
  user: {
    name: "John Doe",
    email: "john.doe@company.com",
    avatar: "/avatars/john.jpg",
  },
  teams: [
    {
      name: "HR Dashboard",
      logo: Home,
      plan: "Admin",
    },
  ],
  navMain: [
    {
      title: "ASD",
      url: "/dashboard",
      icon: Home,
      isActive: true,
    },
    {
      title: "NDV",
      url: "/ndv",
      icon: Users,
    },
    {
      title: "Deficiencies",
      url: "/deficiencies",
      icon: Briefcase,
    },
    {
      title: "Allied Units",
      url: "#",
      icon: Building,
      items: [
        {
          title: "OWC",
          url: "/owc",
        },
        {
          title: "AOB",
          url: "/aob",
        },
        {
          title: "NRW",
          url: "/nrw",
        },
        {
          title: "SPV",
          url: "/spv",
        },
      ],
    },
  ]
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
    
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
