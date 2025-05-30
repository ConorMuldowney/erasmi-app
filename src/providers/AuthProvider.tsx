'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { User } from '@supabase/supabase-js';

type AuthContextType = {
  user: User | null;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const supabase = createClient();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      const user = data.session?.user ?? null;
      setUser(user);
  
      if (user) {
        // Sync to Prisma DB
        fetch('/api/user', {
          method: 'POST',
          body: JSON.stringify({ id: user.id, email: user.email, name: user.user_metadata?.full_name }),
          headers: { 'Content-Type': 'application/json' },
        });
      }
    });
  
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      const user = session?.user ?? null;
      setUser(user);
  
      if (user) {
        fetch('/api/user', {
          method: 'POST',
          body: JSON.stringify({ id: user.id, email: user.email, name: user.user_metadata?.full_name }),
          headers: { 'Content-Type': 'application/json' },
        });
      }
    });
  
    return () => {
      listener?.subscription.unsubscribe();
    };
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}