import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flowra — Smart Task Management",
  description: "AI-powered task manager",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={GeistSans.className}>
      <body className="bg-[#F8FAFC] antialiased">{children}</body>
    </html>
  );
}