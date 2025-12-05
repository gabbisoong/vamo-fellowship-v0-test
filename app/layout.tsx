import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import GlobalCounters from "@/components/GlobalCounters";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Vamo - 100 Days to 100K",
  description: "Get 10 paying customers in 100 days, and unlock the $100K prize.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <GlobalCounters />
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
