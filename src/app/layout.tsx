import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "TESOT — AI bilan savdo", description: "TESOT mobile commerce design prototype" };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="uz"><body>{children}</body></html>; }
