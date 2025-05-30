'use client';

import { useState } from 'react';
import { Button, Input } from '@/components/ui';
import { createClient } from '@/lib/supabase/client';

export default function Login() {
  const supabase = createClient();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);
    setError(error ? error.message : null);
  }

  return (
    <main className="p-6 h-full w-full flex items-center justify-center overflow-auto bg-[var(--accent)]">
      <div className="
        rounded-xl shadow-md p-6 space-y-6
        w-full max-w-md
        bg-[var(--background)]
      ">
        <div className="space-y-4 flex flex-col items-center justify-center">
          <h1 className="font-bold text-6xl sm:text-7xl text-[var(--accent)] m-0">
            erasmi
          </h1>
          <h2 className="text-lg sm:text-xl text-center text-[var(--accent)] px-2">
            your library is your paradise
          </h2>
          <div className="mt-6" />
          <Input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={setEmail}
            disabled={loading}
          />
          <Input
            type="password"
            placeholder="Your password"
            value={password}
            onChange={setPassword}
            disabled={loading}
          />
          <Button
            onClick={handleLogin}
            disabled={loading}
            className="w-full"
          >
            {loading ? 'Logging in...' : 'Log In'}
          </Button>
          {error && <p className="text-red-600 text-center">{error}</p>}
        </div>
      </div>
    </main>
  );
}
