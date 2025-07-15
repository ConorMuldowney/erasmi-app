"use client"

import { type LucideIcon } from "lucide-react"

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

export function NavExercises({
  exercises,
}: {
  exercises: {
    name: string
    url: string
    icon: LucideIcon
    isActive?: boolean
  }[]
}) {
  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      <SidebarGroupLabel>Exercises</SidebarGroupLabel>
      <SidebarMenu>
        {exercises.map((exercise, index) => (
          <SidebarMenuItem key={exercise.name}>
            <SidebarMenuButton asChild>
              <a href={exercise.url}>
                <exercise.icon />
                <span>{exercise.name}</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  )
}
