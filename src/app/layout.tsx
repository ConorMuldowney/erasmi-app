import type { Metadata } from "next";
import Providers from "@/providers";
import { satoshi, satoshiItalic, chillax } from '../../public/fonts/fonts';
import "./globals.css";

export const metadata: Metadata = {
  title: "Erasmi",
  description: "Your digital study partner",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${satoshi.variable} ${satoshiItalic.variable} ${chillax.variable} antialiased`}
      >
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
