import type { Metadata } from "next";
import { ShowcaseBar } from "@/components/ShowcaseBar";
import styles from "./as.module.css";
import { RetailShell } from "@/components/RetailDemo";

export const metadata: Metadata = {
  title: "Atelier Sloane (showcase)",
  description: "Showcase womenswear concept by Justin Studio. Not a real label.",
  robots: { index: false, follow: true },
};

export default function SloaneLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${styles.wrap}`}>
      <ShowcaseBar name="Atelier Sloane" />
      <RetailShell>{children}</RetailShell>
    </div>
  );
}
