"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
const links=[["Work","/#work"],["Services","/#services"],["Pricing","/#pricing"],["About","/#about"]];
export function Header(){
  const path=usePathname();
  const [open,setOpen]=useState(false);
  return <header className="studio-header"><div className="studio-header-inner"><Logo/><nav className="studio-nav" aria-label="Main navigation">{links.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</nav><div className="header-actions"><ThemeToggle/><Link className="studio-button primary header-cta" href={path==="/"?"#enquiry":"/#enquiry"}>Start a project</Link><button className="mobile-menu studio-button secondary" type="button" aria-expanded={open} aria-controls="mobile-nav" onClick={()=>setOpen(v=>!v)}>{open?"Close":"Menu"}</button></div></div>{open&&<nav className="mobile-nav" id="mobile-nav">{links.map(([label,href])=><Link key={href} href={href} onClick={()=>setOpen(false)}>{label}</Link>)}<Link href="/#enquiry" className="studio-button primary" onClick={()=>setOpen(false)}>Start a project</Link></nav>}</header>;
}
