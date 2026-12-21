import {garments} from "@/lib/sloane";
import {RetailProduct} from "@/components/RetailDemo";
export default function ProductPage(){return <RetailProduct p={garments.find(p=>p.id==="denimjacket")!}/>}
