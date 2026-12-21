"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import styles from "./ch.module.css";
import { IconDesk, IconKeys, IconLedger, IconShield } from "./icons";

const links = [
  ["", "Overview", IconDesk],
  ["/product", "Product", IconLedger],
  ["/security", "Security", IconShield],
  ["/contact", "Contact", IconKeys],
] as const;

export function ClearholdShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const clock = useMemo(
    () =>
      new Intl.DateTimeFormat("en-AU", {
        timeZone: "Australia/Sydney",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        weekday: "short",
      }).format(new Date()),
    [],
  );

  return (
    <div className={styles.shell}>
      <aside className={styles.rail}>
        <Link href="/samples/clearhold" className={styles.brand}>
          CLEARHOLD
        </Link>
        <div>
          <p className={styles.railLabel}>Workspace</p>
          {links.map(([href, label, Icon]) => {
            const to = `/samples/clearhold${href}`;
            return (
              <Link key={label} href={to} data-active={path === to ? "true" : "false"}>
                <Icon />
                {label}
              </Link>
            );
          })}
        </div>
        <div className={styles.status}>
          <span className={styles.dot} />
          SYD {clock}
          <br />
          Sample workspace · fictional data
        </div>
      </aside>
      <div className={styles.main}>
        <div className={styles.topbar}>
          <Link href="/samples/clearhold" className={styles.brand}>
            CLEARHOLD
          </Link>
          <span>Operations · showcase</span>
          <button type="button" className={styles.menuBtn} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            {open ? "Close" : "Nav"}
          </button>
        </div>
        {open ? (
          <nav className={styles.drawer}>
            {links.map(([href, label]) => (
              <Link key={label} href={`/samples/clearhold${href}`} onClick={() => setOpen(false)}>
                {label}
              </Link>
            ))}
          </nav>
        ) : null}
        {children}
        <footer className={styles.foot}>Sydney · Showcase concept · Fictional analytics data</footer>
      </div>
    </div>
  );
}

