"use client";
import { useEffect } from "react";
export function StudioMotion(){
  useEffect(()=>{
    const root=document.querySelector<HTMLElement>(".studio-home");
    if(!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const items=[...root.querySelectorAll<HTMLElement>(".section-heading,.service-card,.price-card,.portfolio-card,.studio-about,.faq-section,.enquiry-shell")];
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("revealed");observer.unobserve(entry.target);}}),{threshold:0.08});
    items.forEach(el=>{if(el.getBoundingClientRect().top>window.innerHeight){el.classList.add("reveal-ready");observer.observe(el);}});
    return ()=>{observer.disconnect();items.forEach(el=>el.classList.remove("reveal-ready","revealed"));};
  },[]);
  return null;
}
