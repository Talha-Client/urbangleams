import type { Metadata } from "next";
import { ShowcaseBar } from "@/components/ShowcaseBar";
import styles from "./ch.module.css";
import { ClearholdShell } from "./ui";

export const metadata: Metadata = {
  title: "Clearhold (showcase)",
  description: "Showcase operations analytics concept by Justin Studio. Not a real company.",
  robots: { index: false, follow: true },
};

export default function ClearholdLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${styles.wrap}`}>
      <ShowcaseBar name="Clearhold" />
      <ClearholdShell>{children}</ClearholdShell>
    </div>
  );
}
