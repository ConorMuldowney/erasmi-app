import type { Metadata } from "next";
import './globals.css';
import { satoshi, satoshiItalic, chillax } from './fonts/fonts';
import { AuthProvider } from '@/providers/AuthProvider';

export const metadata: Metadata = {
  title: "Erasmi",
  description: "Learn languages one step at a time.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${satoshi.variable} ${satoshiItalic.variable} ${chillax.variable}`}>
      <body className="font-chillax">
        <main className="h-screen">
          <AuthProvider>{children}</AuthProvider>
        </main>
      </body>
    </html>
  );
}