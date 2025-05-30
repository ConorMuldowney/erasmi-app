'use client'

import { useAuth } from '@/providers/AuthProvider';
import { Feedback, Login, Logout, Main, ThemeToggle } from '@/features';
import { useResultStore } from '@/store';

export default function Home() {
  const { user } = useAuth();
  const { result } = useResultStore();

  if (!user) return <Login />;

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Header */}
      <header className="flex justify-center items-center py-6 sm:py-8">
        <span className="font-[var(--font-chillax)] font-bold text-4xl sm:text-6xl md:text-8xl text-[var(--accent)] pointer-events-none">
          erasmi.
        </span>
      </header>

      {/* Main content area */}
      <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
        
        {/* Main Section */}
        <main
          className={`w-full px-4 sm:px-6 md:px-8 py-4 md:py-0 flex justify-center overflow-auto transition-all duration-500 ease-in-out ${
            result ? "md:w-1/2" : "md:max-w-3xl md:mx-auto"
          }`}
        >
          <Main />
        </main>

        {/* Feedback Section */}
        <aside
          className={`transition-all duration-500 transition-opacity duration-2500 ease-in-out overflow-auto
            ${result ? "w-full md:w-1/2 opacity-100 px-4 sm:px-6 md:px-8 py-4 md:py-0" : "w-0 opacity-0 p-0 overflow-hidden"}`}
        >
          {result && <Feedback result={result} />}
        </aside>
      </div>

      {/* Footer */}
      <footer className="flex justify-center md:justify-end items-center gap-4 py-4 px-4 sm:px-6 md:px-8">
        <ThemeToggle />
        <Logout />
      </footer>
    </div>
  );
}