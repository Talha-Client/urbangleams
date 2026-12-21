import Link from "next/link";
export function Logo({size="md"}:{size?:"sm"|"md"}){
 return <Link href="/" className={`studio-logo ${size==="sm"?"logo-small":""}`} aria-label="Justin Studio home"><span className="logo-mark" aria-hidden="true">J</span><span>justin<span> studio.</span></span></Link>;
}
