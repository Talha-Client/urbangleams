import type { Metadata } from "next";
import { ShowcaseBar } from "@/components/ShowcaseBar";
import styles from "./hb.module.css";
import { HarbourShell } from "./ui";

export const metadata: Metadata = {
  title: "Harbour Batch (showcase)",
  description: "Showcase cafe concept by Justin Studio. Not a real business.",
  robots: { index: false, follow: true },
};

export default function HarbourLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${styles.wrap}`}>
      <ShowcaseBar name="Harbour Batch" />
      <HarbourShell>{children}</HarbourShell>
    </div>
  );
}
