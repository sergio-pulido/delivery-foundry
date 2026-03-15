import type { ReactNode } from "react";
import "./globals.css";
import "@/styles/theme.css";
import { QueryProvider } from "@/providers/query-provider";
import { ThemeProvider } from "@/providers/theme-provider";
import { I18nProvider } from "@/providers/i18n-provider";
export const metadata = {
  title: "{{appTitle}}",
  description: "{{appDescription}}",
};


export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="{{defaultLocale}}" suppressHydrationWarning>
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

