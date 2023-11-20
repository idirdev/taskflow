import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "TaskFlow — Kanban Project Management",
  description:
    "A beautiful Kanban-style project management app with drag-and-drop support, built with Next.js, TypeScript, and Tailwind CSS.",
  keywords: ["kanban", "project management", "task board", "nextjs", "react"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body
        className={`${inter.className} bg-board-bg text-slate-100 min-h-screen antialiased`}
      >
        <div className="flex flex-col min-h-screen">{children}</div>
      </body>
    </html>
  );
}
