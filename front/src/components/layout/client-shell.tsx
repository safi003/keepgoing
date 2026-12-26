"use client";

import { SessionProvider } from "next-auth/react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Navbar } from "@/components/layout/Navbar";

export default function ClientShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProvider>
      <SidebarProvider>
        <Navbar />
        {children}
      </SidebarProvider>
    </SessionProvider>
  );
}
