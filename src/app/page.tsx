'use client'
import { useAuth } from '@/providers/AuthProvider';
import { Feedback, Login, Logout, Main, ThemeToggle } from '@/features';
import { useResultStore } from '@/store';

export default function Home() {
  const { user } = useAuth();
  const { result } = useResultStore();

  if (!user) return <Login />;

  return (
    <div className="flex flex-col h-screen">
      <header className="flex justify-center items-center py-8">
        <span className="font-[var(--font-chillax)] font-bold text-8xl text-[var(--accent)] pointer-events-none">
          erasmi.
        </span>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <main className={`transition-all duration-500 ease-in-out ${result ? "w-1/2" : "max-w-3xl w-full mx-auto"} flex flex-col justify-center overflow-auto px-8`}>
          <Main />
        </main>
        <aside className={`transition-all duration-500 ease-in-out ${result ? 'w-1/2 opacity-100' : 'w-0 opacity-0'} transition-opacity duration-3000 overflow-auto flex flex-col justify-center px-8`}>
          <Feedback result={result} />
        </aside>
      </div>
      <footer className="flex justify-end gap-x-4 items-center py-4 px-8">
        <ThemeToggle />
        <Logout />
      </footer>
    </div>
  );
}



