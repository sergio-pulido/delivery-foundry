import type { ReactNode } from "react";
import "./globals.css";
import "@/styles/theme.css";
import { QueryProvider } from "@/providers/query-provider";
import { ThemeProvider } from "@/providers/theme-provider";
import { I18nProvider } from "@/providers/i18n-provider";

export const metadata = {
  title: "{{appTitle}}",
  description: "{{appDescription}}",
  manifest: "/manifest.json",
  themeColor: "#6d5ce7",
  viewport: "width=device-width, initial-scale=1, viewport-fit=cover",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default" as const,
    title: "{{appTitle}}",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="{{defaultLocale}}" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#6d5ce7" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
      </head>
      <body className="antialiased">
        <QueryProvider>
          <ThemeProvider>
            <I18nProvider>{children}</I18nProvider>
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
