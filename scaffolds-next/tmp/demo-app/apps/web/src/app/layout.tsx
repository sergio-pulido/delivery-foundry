import type { ReactNode } from "react";
import "./globals.css";
import "@/styles/theme.css";
import { ThemeProvider } from "@/providers/theme-provider";
import { I18nProvider } from "@/providers/i18n-provider";

export const metadata = {
  title: "Demo App",
  description: "demo-app generated from scaffolds-next",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <I18nProvider>{children}</I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
