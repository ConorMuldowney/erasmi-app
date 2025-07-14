'use client'

import { useAuth } from '@/providers/AuthProvider'
import { LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Logout() {
  const { signOut } = useAuth()

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={signOut}
      aria-label="Logout"
    >
      <LogOut className="w-5 h-5" />
    </Button>
  )
}
