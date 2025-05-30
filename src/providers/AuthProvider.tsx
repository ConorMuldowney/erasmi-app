'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { createClient } from '@/lib/supabase/client';
import type { SupabaseClient, User, Session } from '@supabase/supabase-js';
import type { Database } from '@/types/supabase';

type AuthContextType = {
  user: User | null;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * Provides the authenticated user to children via React context.
 *
 * @param props.children - React children that require authentication context.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const supabase: SupabaseClient<Database> = createClient();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Initial session load
    supabase.auth.getSession().then(({ data }) => {
      const currentUser = data.session?.user ?? null;
      setUser(currentUser);

      if (currentUser) {
        syncUserToDB(currentUser);
      }
    });

    // Listen for auth state changes
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session: Session | null) => {
        const currentUser = session?.user ?? null;
        setUser(currentUser);

        if (currentUser) {
          syncUserToDB(currentUser);
        }
      }
    );

    return () => {
      listener?.subscription.unsubscribe();
    };
  }, [supabase]);

  /**
   * Signs the user out of Supabase and clears local state.
   */
  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  /**
   * Optionally syncs the user to the database via API.
   */
  const syncUserToDB = (user: User) => {
    fetch('/api/user', {
      method: 'POST',
      body: JSON.stringify({
        id: user.id,
        email: user.email,
        name: user.user_metadata?.full_name ?? null,
      }),
      headers: { 'Content-Type': 'application/json' },
    });
  };

  return (
    <AuthContext.Provider value={{ user, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * A hook to access the current authenticated user and sign-out function.
 * Must be used within an `AuthProvider`.
 *
 * @throws Error if used outside of `AuthProvider`.
 */
export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
