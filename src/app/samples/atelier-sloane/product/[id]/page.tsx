import {notFound} from "next/navigation";
import {garments} from "@/lib/sloane";
import {RetailProduct} from "@/components/RetailDemo";
export const dynamicParams=false;
export function generateStaticParams(){return garments.map(p=>({id:p.id}))}
export default async function ProductPage({params}:{params:Promise<{id:string}>}){const {id}=await params;const p=garments.find(p=>p.id===id);if(!p)notFound();return <RetailProduct p={p}/>}
