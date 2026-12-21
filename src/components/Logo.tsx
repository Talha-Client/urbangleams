import Link from "next/link";
export function Logo({size="md"}:{size?:"sm"|"md"}){
 return <Link href="/" className={`studio-logo ${size==="sm"?"logo-small":""}`} aria-label="Veyro Studio home"><span className="logo-mark" aria-hidden="true"><i/><i/></span><span>veyro<span>studio.</span></span></Link>;
}
