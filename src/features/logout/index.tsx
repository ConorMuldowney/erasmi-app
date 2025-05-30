'use client';

import { useAuth } from '@/providers/AuthProvider';
import { useEffect, useState } from 'react';
import { ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline';

export default function Logout() {
  const { signOut } = useAuth();

  return (
    <button
      onClick={signOut}
      className="flex items-center justify-center cursor-pointer hover:text-[var(--accent)] transition-colors duration-300 ease-in-out"
      aria-label="logout"
    >
      <ArrowRightOnRectangleIcon className="w-6 h-6" />
    </button>
  );
}