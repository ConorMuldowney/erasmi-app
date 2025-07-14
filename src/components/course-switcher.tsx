"use client"

import * as React from "react"
import { ChevronsUpDown, Plus } from "lucide-react"
import Flag from 'react-flagpack'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"

export function CourseSwitcher({
  courses,
}: {
  courses: {
    name: string
    countryCode: string
  }[]
}) {
  const { isMobile } = useSidebar()
  const [activeCourse, setActiveCourse] = React.useState(courses[0])

  if (!activeCourse) {
    return null
  }

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <div className="text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center">
                <Flag
                  code={activeCourse.countryCode}
                  gradient="real-linear"
                  hasBorder={false}
                  hasDropShadow={true}
                  size="m"
                />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{activeCourse.name}</span>
              </div>
              <ChevronsUpDown className="ml-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            align="start"
            side={isMobile ? "bottom" : "right"}
            sideOffset={4}
          >
            <DropdownMenuLabel className="text-muted-foreground text-xs">
              Courses
            </DropdownMenuLabel>
            {courses.map((course, index) => (
              <DropdownMenuItem
                key={course.name}
                onClick={() => setActiveCourse(course)}
                className="gap-2 p-2"
              >
                <div className="flex size-6 items-center justify-center">
                  <Flag
                    code={courses[index].countryCode}
                    gradient="real-linear"
                    hasBorder={false}
                    hasDropShadow={true}
                    size="m"
                  />
                </div>
                {course.name}
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem className="gap-2 p-2" disabled>
              <div className="flex size-6 items-center justify-center rounded-md border bg-transparent">
                <Plus className="size-4" />
              </div>
              <div className="text-muted-foreground font-medium">Add course<br />(coming soon)</div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
