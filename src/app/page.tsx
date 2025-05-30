// 'use client'
// import { Feedback, Landing, Main, ThemeToggle } from '@/features';
// import { useResultStore } from '@/store';
'use client';

import { useAuth } from '@/providers/AuthProvider';
import { Login } from '@/features';

export default function Home() {
  const { user, signOut } = useAuth();

  if (!user) return <Login />;

  return (
    <div>
      <h1>Welcome, {user.email}</h1>
      <button onClick={signOut}>Sign Out</button>
    </div>
  );
}

// export default function Home() {
  // const { result } = useResultStore();

  // <div className="flex flex-col h-screen">
  //   <header className="flex items-center p-8">
  //     <div className="flex-1 flex justify-center">
  //       <span className="font-[var(--font-chillax)] font-bold text-6xl text-[var(--accent)] pointer-events-none">
  //         erasmi.
  //       </span>
  //     </div>
  //     <ThemeToggle />
  //   </header>

  //   <div className="flex flex-1 overflow-hidden">
  //     <main className={`transition-all duration-500 ease-in-out ${result ? "w-1/2" : "max-w-3xl w-full mx-auto"} flex flex-col justify-center overflow-auto px-8`}>
  //       <Main />
  //     </main>

  //     {result && (
  //       <aside className="w-1/2 h-full overflow-auto transition-opacity duration-500 ease-in-out flex flex-col justify-center px-8">
  //         <Feedback result={result} />
  //       </aside>
  //     )}
  //   </div>
  // </div>

//   return (
//     <Landing />
//   );
// }
