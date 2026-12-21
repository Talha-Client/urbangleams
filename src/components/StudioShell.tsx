"use client";

import { usePathname } from "next/navigation";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { ThemeProvider } from "./ThemeProvider";

export function StudioShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const sample = path.startsWith("/samples");

  if (sample) {
    return <div className="flex min-h-full flex-col">{children}</div>;
  }

  return (
    <ThemeProvider>
      <div className="flex min-h-full flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
