"use client"

import {
  type LucideIcon,
} from "lucide-react"

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

export function NavTools({
  tools,
  className = "",
}: {
  tools: {
    name: string
    url: string
    icon: LucideIcon
  }[],
  className?: string
}) {
  return (
    <SidebarGroup className={`group-data-[collapsible=icon]:hidden ${className}`}>
      <SidebarGroupLabel>Tools</SidebarGroupLabel>
      <SidebarMenu>
        {tools.map((tool) => (
          <SidebarMenuItem key={tool.name}>
            <SidebarMenuButton asChild>
              <a href={tool.url}>
                <tool.icon />
                <span>{tool.name}</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  )
}
