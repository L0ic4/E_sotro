"use client";

import { useStatusBar } from "@/hooks/useStatusBar";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Keep status bar hidden
  useStatusBar(true);

  return <> {children}</>;
}
