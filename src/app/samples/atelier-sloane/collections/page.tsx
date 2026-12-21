import {Suspense} from "react";
import {RetailCollection,RetailCollectionFallback} from "@/components/RetailDemo";
export default function CollectionsPage(){return <Suspense fallback={<RetailCollectionFallback/>}><RetailCollection/></Suspense>}
