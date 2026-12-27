import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientShell from "@/components/layout/client-shell";
import { getDictionary, LANG_COOKIE, normalizeLang } from "@/lib/i18n-config";
import { THEME_INIT_SCRIPT } from "@/lib/theme-config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const store = await cookies();
  const lang = normalizeLang(store.get(LANG_COOKIE)?.value);
  return {
    title: "Keepgoing",
    description: getDictionary(lang).meta.description,
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const store = await cookies();
  const lang = normalizeLang(store.get(LANG_COOKIE)?.value);

  return (
    <html
      lang={lang}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col">
        <ClientShell initialLang={lang}>{children}</ClientShell>
      </body>
    </html>
  );
}
