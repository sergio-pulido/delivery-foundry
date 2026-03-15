import type { ReactNode } from "react";

export const metadata = {
  title: "Engineering OS Web App",
  description: "Starter scaffold",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
