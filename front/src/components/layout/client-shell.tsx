"use client";

import { SessionProvider } from "next-auth/react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Navbar } from "@/components/layout/Navbar";
import { LanguageProvider } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n-config";
import { ThemeProvider } from "@/components/theme/theme-provider";

export default function ClientShell({
  children,
  initialLang = "fr",
}: {
  children: React.ReactNode;
  initialLang?: Lang;
}) {
  return (
    <LanguageProvider lang={initialLang}>
      <ThemeProvider>
        <SessionProvider>
          <SidebarProvider>
            <Navbar />
            {children}
          </SidebarProvider>
        </SessionProvider>
      </ThemeProvider>
    </LanguageProvider>
  );
}
