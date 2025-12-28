
import { BookMarked, CalendarCheck, ChevronDown, ChevronUp, PersonStanding, Plus, School, User2 } from 'lucide-react'
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, SidebarMenuSubItem, SidebarSeparator } from './ui/sidebar'
import Link from 'next/link'
import Image from 'next/image'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu'
import { Collapsible, CollapsibleContent } from './ui/collapsible'
import { CollapsibleTrigger } from '@radix-ui/react-collapsible'
import { courseMaster, classRoomMaster, studentMaster, sessionMaster, scheduleMaster, teacherMaster, examMaster, resultMaster, instituteMaster } from './data/sidebarData'
import { Avatar, AvatarImage } from './ui/avatar'

const items = [
  {
    title: "Course Master",
    icon: BookMarked
  },
  {
    title: "ClassRoom Master",
    icon: School
  },
  {
    title: "Student Master",
    icon: PersonStanding
  },
  {
    title: "Session Master",
    icon: School
  },
  {
    title: "Schedule Master",
    icon: CalendarCheck
  },
  {
    title: "Teacher Master",
    icon: School
  },
  {
    title: "Examination Master",
    icon: School
  },
  {
    title: "Result Master",
    icon: School
  },
  {
    title: "Institute  Master",
    icon: School
  },
]

export default function AppSidebar() {
  return (
    <Sidebar collapsible='icon'>
      <SidebarHeader className='py-4'>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="/">
                <Avatar>
                  <AvatarImage src="https://avatars.githubusercontent.com/u/137613216" />
                </Avatar>
                <span className='ml-2'>SIDEBAR</span></Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarContent>

        <Collapsible className='group/collapsible'>
          <SidebarGroup>
            <SidebarGroupLabel asChild className='text-lg'>
              <CollapsibleTrigger>
                Course Master <ChevronUp className='ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180' />
              </CollapsibleTrigger>
            </SidebarGroupLabel>
            <CollapsibleContent>
              <SidebarGroupContent>
                <SidebarMenu>
                  {courseMaster.map((course) => (
                    <SidebarMenuItem key={course.item}>
                      <SidebarMenuButton asChild>
                        <Link href="#"><BookMarked /><span>{course.item}</span></Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>

        <Collapsible className='group/collapsible'>
          <SidebarGroup>
            <SidebarGroupLabel asChild className='text-lg'>
              <CollapsibleTrigger >
                Classroom Master <ChevronUp className='ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180' />
              </CollapsibleTrigger>
            </SidebarGroupLabel>
            <CollapsibleContent>
              <SidebarGroupContent>
                <SidebarMenu>
                  {classRoomMaster.map((course) => (
                    <SidebarMenuItem key={course.item}>
                      <SidebarMenuButton asChild>
                        <Link href="#"><BookMarked /><span>{course.item}</span></Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>

        <Collapsible className='group/collapsible'>
          <SidebarGroup>
            <SidebarGroupLabel asChild className='text-lg'>
              <CollapsibleTrigger>
                Student Master <ChevronUp className='ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180' />
              </CollapsibleTrigger>
            </SidebarGroupLabel>
            <CollapsibleContent>
              <SidebarGroupContent>
                <SidebarMenu>
                  {studentMaster.map((course) => (
                    <SidebarMenuItem key={course.item}>
                      <SidebarMenuButton asChild>
                        <Link href="#"><BookMarked /><span>{course.item}</span></Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>

        <Collapsible className='group/collapsible'>
          <SidebarGroup>
            <SidebarGroupLabel asChild className='text-lg'>
              <CollapsibleTrigger>
                Session Master <ChevronUp className='ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180' />
              </CollapsibleTrigger>
            </SidebarGroupLabel>
            <CollapsibleContent>
              <SidebarGroupContent>
                <SidebarMenu>
                  {sessionMaster.map((course) => (
                    <SidebarMenuItem key={course.item}>
                      <SidebarMenuButton asChild>
                        <Link href="#"><BookMarked /><span>{course.item}</span></Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>

        <Collapsible className='group/collapsible'>
          <SidebarGroup>
            <SidebarGroupLabel asChild className='text-lg'>
              <CollapsibleTrigger>
                Schedule Master <ChevronUp className='ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180' />
              </CollapsibleTrigger>
            </SidebarGroupLabel>
            <CollapsibleContent>
              <SidebarGroupContent>
                <SidebarMenu>
                  {scheduleMaster.map((course) => (
                    <SidebarMenuItem key={course.item}>
                      <SidebarMenuButton asChild>
                        <Link href="#"><BookMarked /><span>{course.item}</span></Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>

        <Collapsible className='group/collapsible'>
          <SidebarGroup>
            <SidebarGroupLabel asChild className='text-lg'>
              <CollapsibleTrigger>
                Teacher Master <ChevronUp className='ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180' />
              </CollapsibleTrigger>
            </SidebarGroupLabel>
            <CollapsibleContent>
              <SidebarGroupContent>
                <SidebarMenu>
                  {teacherMaster.map((course) => (
                    <SidebarMenuItem key={course.item}>
                      <SidebarMenuButton asChild>
                        <Link href="#"><BookMarked /><span>{course.item}</span></Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>

        <Collapsible className='group/collapsible'>
          <SidebarGroup>
            <SidebarGroupLabel asChild className='text-lg'>
              <CollapsibleTrigger>
                Examination Master <ChevronUp className='ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180' />
              </CollapsibleTrigger>
            </SidebarGroupLabel>
            <CollapsibleContent>
              <SidebarGroupContent>
                <SidebarMenu>
                  {examMaster.map((course) => (
                    <SidebarMenuItem key={course.item}>
                      <SidebarMenuButton asChild>
                        <Link href="#"><BookMarked /><span>{course.item}</span></Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>

        <Collapsible className='group/collapsible'>
          <SidebarGroup>
            <SidebarGroupLabel asChild className='text-lg'>
              <CollapsibleTrigger>
                Result Master <ChevronUp className='ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180' />
              </CollapsibleTrigger>
            </SidebarGroupLabel>
            <CollapsibleContent>
              <SidebarGroupContent>
                <SidebarMenu>
                  {resultMaster.map((course) => (
                    <SidebarMenuItem key={course.item}>
                      <SidebarMenuButton asChild>
                        <Link href="#"><BookMarked /><span>{course.item}</span></Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>

        <Collapsible className='group/collapsible'>
          <SidebarGroup>
            <SidebarGroupLabel asChild className='text-lg'>
              <CollapsibleTrigger>
                Institute Master <ChevronUp className='ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180' />
              </CollapsibleTrigger>
            </SidebarGroupLabel>
            <CollapsibleContent>
              <SidebarGroupContent>
                <SidebarMenu>
                  {instituteMaster.map((course) => (
                    <SidebarMenuItem key={course.item}>
                      <SidebarMenuButton asChild>
                        <Link href="#"><BookMarked /><span>{course.item}</span></Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>

      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton>
                  <User2 /> User <ChevronUp className='ml-auto' />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent align='end' sideOffset={10}>
                <DropdownMenuItem>Account</DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuItem variant='destructive'>Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
