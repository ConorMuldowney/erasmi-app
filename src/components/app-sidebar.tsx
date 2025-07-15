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
import { NavExercises } from "@/components/nav-exercises"
import { NavUser } from "@/components/nav-user"
import { NavTools } from "@/components/nav-tools"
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
  exercises: [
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
  tools: [
    {
      name: "Progress",
      url: "/progress",
      icon: ChartLine,
    },
    {
      name: "Review",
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
        <NavExercises exercises={data.exercises} />
        <NavTools tools={data.tools}/>
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>
    </Sidebar>
  )
}
