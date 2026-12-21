import type { Metadata } from "next";
import { PortfolioGrid, PortfolioLab } from "@/components/PortfolioGrid";
export const metadata: Metadata = {
 title: "Portfolio",
 description: "Interactive website design concepts from Justin Studio. Browse responsive website demos and see what is possible.",
 alternates:{canonical:"/work"}
};
export default function WorkPage(){
 return <div className="studio-home ug-wrap ug-section"><div className="section-heading"><div><p className="studio-kicker">Portfolio</p><h1 className="font-display text-5xl md:text-7xl font-semibold tracking-tight">Design you can explore.</h1></div><p>Every project here is a clearly labelled design concept. Browse the live sites, interact with them and see the responsive layouts in action.</p></div><PortfolioGrid/><section className="ug-section"><div className="section-heading"><div><p className="studio-kicker">Interactive preview</p><h2>Try it yourself.</h2></div><p>Choose a project and switch between screen sizes. The previews are live webpages, not generated images.</p></div><PortfolioLab/></section></div>;
}
