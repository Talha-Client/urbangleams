import Link from "next/link";
export function Logo({size="md"}:{size?:"sm"|"md"}){
 return <Link href="/" className={`studio-logo ${size==="sm"?"logo-small":""}`} aria-label="Urban Gleams home"><span className="logo-mark" aria-hidden="true"><i/><i/><i/><i/></span><span>urban<span>gleams.</span></span></Link>;
}
