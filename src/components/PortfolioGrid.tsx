"use client";
import Link from "next/link";
import { useState } from "react";
const projects=[
  {id:"harbour-batch",name:"Harbour Batch",type:"Hospitality",desc:"An expressive cafe experience with a menu, visit information and catering.",theme:"harbour",tag:"Hospitality website"},
  {id:"relay",name:"Relay Network",type:"Engineering",desc:"An interactive distributed ledger observability console with live simulated telemetry.",theme:"clearhold",tag:"Data & engineering"},
  {id:"clearhold",name:"Clearhold",type:"Interfaces",desc:"A clean, data-led product interface concept with an illustrative dashboard.",theme:"clearhold",tag:"Product interface"},
];
export function PortfolioGrid(){
 const [filter,setFilter]=useState("All");
 return <><div className="portfolio-filters" role="group" aria-label="Filter portfolio">{["All","Hospitality","Engineering","Interfaces"].map(f=><button key={f} type="button" aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div>
 <div className="portfolio-grid">{projects.filter(p=>filter==="All"||p.type===filter).map(p=><article className="portfolio-card" key={p.id}><div className={`portfolio-visual ${p.theme}`}><div className="live-screen"><div className="live-screen-bar"><i/><i/><i/><span>{p.name}</span></div><div className="live-screen-viewport"><iframe src={`/samples/${p.id}?edition=relay1`} title={`${p.name} preview`} loading="lazy" tabIndex={-1} aria-hidden="true" /></div></div><Link className="portfolio-overlay" href={`/samples/${p.id}?edition=relay1`} aria-label={`Open ${p.name} showcase`}><span className="preview-label">Open concept</span></Link></div><div className="portfolio-info"><div><p>{p.tag} · Concept</p><h3>{p.name}</h3><p className="project-desc">{p.desc}</p></div><Link className="project-link" href={`/work/${p.id}`}>Details</Link></div></article>)}</div></>;
}

export function PortfolioLab(){
 const [project,setProject]=useState(projects[0].id);
 const [device,setDevice]=useState<"desktop"|"mobile">("desktop");
 const current=projects.find(p=>p.id===project)!;
 return <div className="portfolio-lab">
  <div className="lab-controls"><label>Project <select value={project} onChange={e=>setProject(e.target.value)}>{projects.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></label><div className="portfolio-filters" role="group" aria-label="Preview device"><button type="button" aria-pressed={device==="desktop"} onClick={()=>setDevice("desktop")}>Desktop</button><button type="button" aria-pressed={device==="mobile"} onClick={()=>setDevice("mobile")}>Mobile</button></div><Link href={`/samples/${project}?edition=relay1`} className="studio-button secondary">Open full site</Link></div>
  <div className={`lab-stage ${device}`}><div className="lab-frame"><div className="live-screen-bar"><i/><i/><i/><span>{current.name} · Interactive concept</span></div><iframe key={project} src={`/samples/${project}?edition=relay1`} title={`Interactive ${current.name} project preview`}/></div></div>
 </div>;
}
