"use client"

import * as React from "react"
import {
  MessagesSquare,
  WalletCards,
  Languages,
  ChartLine,
  SpellCheck2
} from "lucide-react"

import { useAuth } from '@/providers/AuthProvider';
import { NavProjects } from "@/components/nav-projects"
import { NavUser } from "@/components/nav-user"
import { NavSecondary } from "@/components/nav-secondary"
import { CourseSwitcher } from "@/components/course-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar"

const data = {
  courses: [
    {
      name: "Nederlands",
      countryCode: "NL",
    },
    // {
    //   name: "Gaeilge",
    //   countryCode: "IE",
    // },
    // {
    //   name: "Español",
    //   countryCode: "ES",
    // },
    // {
    //   name: "Français",
    //   countryCode: "FR",
    // },
    // {
    //   name: "Deutsch",
    //   countryCode: "DE",
    // },
    // { 
    //   name: "Italiano",
    //   countryCode: "IT",
    // },
    // {
    //   name: "Português",
    //   countryCode: "PT",
    // },
    // {
    //   name: "English",
    //   countryCode: "GB-UKM",
    // }
  ],
  projects: [
    {
      name: "Flashcards",
      url: "/flashcards",
      icon: WalletCards,
    },
    {
      name: "Dialogue",
      url: "/dialogue",
      icon: MessagesSquare,
    },
    {
      name: "Translate",
      url: "/translate",
      icon: Languages,
    },
  ],
  navSecondary: [
    {
      title: "Progress",
      url: "/progress",
      icon: ChartLine,
    },
    {
      title: "Review",
      url: "/review",
      icon: SpellCheck2,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { user } = useAuth();
  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader>
        <CourseSwitcher courses={data.courses} />
      </SidebarHeader>
      <SidebarContent>
        <NavProjects projects={data.projects} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>
    </Sidebar>
  )
}
