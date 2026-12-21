"use client";
import type { PackageType } from "@/lib/pricing";
export function PackageSelect({id,featured}:{id:PackageType;featured?:boolean}){
 return <a href="#estimate" className={`studio-button ${featured?"primary":"secondary"}`} onClick={()=>window.dispatchEvent(new CustomEvent("ug-package",{detail:id}))}>Build your estimate</a>;
}
