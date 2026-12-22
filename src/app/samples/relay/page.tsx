import type { Metadata } from "next";
import { ShowcaseBar } from "@/components/ShowcaseBar";
import { RelayConsole } from "@/components/RelayConsole";
export const metadata:Metadata={title:"Relay — Network explorer",description:"Interactive fictional distributed ledger observability showcase.",robots:{index:false,follow:true}};
export default function Page(){return <><ShowcaseBar name="Relay Network"/><RelayConsole/></>}
