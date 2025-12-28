"use client"

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Bell, LucideLogOut, Moon, Settings, Sidebar, Sun, User } from 'lucide-react'
import Link from 'next/link'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from './ui/button'
import { useTheme } from 'next-themes'
import { SidebarTrigger } from './ui/sidebar'

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  return (
    <nav className='p-4 flex items-center justify-between sticky top-0 bg-background z-10'>
      <SidebarTrigger />

      <div className='flex items-center gap-4'>
        <Link href="/">Dashboard</Link>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon">
              <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
              <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setTheme("light")}>
              Light
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("dark")}>
              Dark
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("system")}>
              System
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button variant="ghost">
          <Bell />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger><Avatar>
            <AvatarImage src="https://avatars.githubusercontent.com/u/137613216" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar></DropdownMenuTrigger>
          <DropdownMenuContent sideOffset={10}>
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem><User className='mr-2' />Profile</DropdownMenuItem>
            <DropdownMenuItem><Settings className='mr-2' />Settings</DropdownMenuItem>
            <DropdownMenuItem variant='destructive'><LucideLogOut className='mr-2' />Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  )
}
