import Link from "next/link";
import { PackageSelect } from "@/components/PackageSelect";
import { PricingCalculator } from "@/components/PricingCalculator";
import { ContactForm } from "@/components/ContactForm";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { StudioMotion } from "@/components/StudioMotion";
import { packages } from "@/lib/packages";
import { site } from "@/lib/site";

const services = [
  { icon: "✳", name: "Web design & development", description: "A distinctive, responsive website built around your brand, not a recycled template.", detail: "Custom design · Mobile-first · SEO foundations" },
  { icon: "◎", name: "Digital experiences", description: "Interactive product interfaces, compelling landing pages and purposeful motion.", detail: "UI/UX · Web apps · Animations" },
  { icon: "⤢", name: "Website redesigns", description: "Turn an outdated or difficult-to-use website into a clean experience that converts interest into enquiries.", detail: "Audits · Performance · Navigation" },
];
const questions = [
  ["How long will my website take?", "Starter projects are usually 3–5 business days, business sites 5–7, and growth projects around 1–2 weeks once content and scope are agreed."],
  ["Will it work on a phone?", "Yes. Responsive layouts, touch-friendly controls and mobile usability are included in every website package."],
  ["Are the portfolio websites real client work?", "They are original showcase concepts, clearly labelled as such. They demonstrate design and functionality rather than claiming results for real clients."],
  ["What happens after launch?", "You can choose an optional care plan or request future updates as needed. The scope and support arrangements are agreed before work begins."],
  ["Do I need a domain or hosting?", "I can help you work out what you need and connect the website to your domain. Third-party costs are discussed before building."],
];
export default function Home() {
  return <div className="studio-home">
    <StudioMotion />
    <section className="ug-hero ug-wrap">
      <div className="hero-copy">
        <div className="hero-label"><span className="live-dot"/> Independent digital studio · Australia</div>
        <h1>Make your<br/> <span>first impression</span><br/> unforgettable.</h1>
        <p>Custom websites and digital experiences designed to make your business stand out, feel effortless to use and turn visitors into customers.</p>
        <div className="hero-actions">
          <Link href="#enquiry" className="studio-button primary">Start a project</Link>
          <Link href="#work" className="studio-button secondary">Explore my work</Link>
        </div>
        <div className="hero-note">Designed with care. Built for real businesses.</div>
      </div>
      <div className="hero-visual" aria-label="Responsive interface design preview">
        <div className="visual-glow" />
        <div className="hero-browser">
          <div className="browser-bar"><span/><span/><span/><div>justin.studio / concept</div></div>
          <div className="hero-demo">
            <div className="demo-head"><b>forma<span>studio.</span></b><small>MENU &nbsp; VISIT &nbsp; ABOUT</small></div>
            <div className="demo-content"><div className="demo-geometry" aria-hidden="true"><i/><i/><i/><i/></div><div className="demo-copy"><small>INDEPENDENT DESIGN STUDIO</small><h2>Built to be different.</h2><span>Explore the work</span></div></div>
          </div>
        </div>
        <div className="hero-phone">
          <div className="phone-notch"/>
          <div className="phone-brand">forma<span>studio.</span></div>
          <div className="phone-photo"><i/><i/><i/></div>
          <h3>Built to be<br/>different.</h3>
          <div className="phone-btn">Explore work</div>
        </div>
        <div className="visual-caption">Responsive by design <span>Desktop / Mobile</span></div>
      </div>
    </section>
    <div className="capabilities-strip"><div className="ug-wrap"><span>Strategy</span><i>✳</i><span>Design</span><i>✳</i><span>Development</span><i>✳</i><span>Launch & support</span></div></div>
    <section id="work" className="ug-wrap ug-section">
      <div className="section-heading"><div><p className="studio-kicker">Selected work</p><h2>See the difference.</h2></div><p>Original concept websites, built to explore different industries and showcase real interactive design.</p></div>
      <PortfolioGrid />
      <div className="section-bottom"><Link href="/work" className="studio-button secondary">Explore all concepts</Link></div>
    </section>
    <section id="services" className="ug-section ug-tinted">
      <div className="ug-wrap"><div className="section-heading"><div><p className="studio-kicker">What I do</p><h2>Good design.<br/>Better functionality.</h2></div><p>Everything your customers need, nothing that gets in their way.</p></div>
      <div className="studio-services">{services.map(s=><article className="service-card" key={s.name}><span className="service-icon" aria-hidden="true">{s.icon}</span><h3>{s.name}</h3><p>{s.description}</p><small>{s.detail}</small></article>)}</div></div>
    </section>
    <section id="pricing" className="ug-section ug-wrap">
      <div className="section-heading"><div><p className="studio-kicker">Transparent pricing · AUD</p><h2>Pick your starting point.</h2></div><p>Clear packages, agreed scope and no surprise costs. Launch pricing while the portfolio grows.</p></div>
      <div className="studio-pricing">{packages.map(pkg=><article key={pkg.id} className={`price-card ${pkg.featured ? "featured":""}`}><div className="price-head"><h3>{pkg.name}</h3>{pkg.featured && <span>Recommended</span>}</div><div className="price-value">{pkg.price}</div><p className="price-timeline">{pkg.timeline}</p><p>{pkg.summary}</p><ul>{pkg.includes.map(i=><li key={i}><span aria-hidden="true">✓</span>{i}</li>)}</ul><PackageSelect id={pkg.id} featured={pkg.featured} /></article>)}</div>
      <div id="estimate" className="estimate-shell"><div className="section-heading"><div><p className="studio-kicker">Project estimator</p><h2>Make it yours.</h2></div><p>Choose your pages and features for an instant indicative quote. Final scope is confirmed together.</p></div><PricingCalculator /></div>
    </section>
    <section id="about" className="ug-tinted ug-section"><div className="ug-wrap studio-about"><div><p className="studio-kicker">An independent studio</p><h2>Direct communication.<br/>Thoughtful execution.</h2><p>I'm Justin, the developer behind Justin Studio. I work directly with Australian businesses to make websites that look considered and work properly.</p><Link href="/about" className="studio-button secondary">Get to know the studio</Link></div><div className="process-list">{[["Discover","Define your audience, goals and what your website needs to do."],["Design & build","Shape the visual direction, develop the pages and review together."],["Launch","Test the experience, connect your domain and hand over with support."]].map(([name,description],i)=><div key={name}><span className="process-num">0{i+1}</span><div><h3>{name}</h3><p>{description}</p></div></div>)}</div></div></section>
    <section className="ug-section ug-wrap faq-section"><div><p className="studio-kicker">FAQs</p><h2>Good to know.</h2></div><div className="faq-list">{questions.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></section>
    <section id="enquiry" className="ug-section ug-wrap"><div className="enquiry-shell"><div><p className="studio-kicker">Let's talk</p><h2>Ready for a<br/>better website?</h2><p>Tell me about your business and what you need. I'll help you find the right starting point.</p><a href={`mailto:${site.email}`} className="contact-link">{site.email}</a><a href={site.phoneHref} className="contact-link">{site.phone}</a></div><div className="enquiry-form"><ContactForm /></div></div></section>
  </div>;
}
