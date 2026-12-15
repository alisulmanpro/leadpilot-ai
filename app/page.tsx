import { Entry } from "./entry";
import { PlanButton } from "./plan-button";
import { faqs, features, plans, steps } from "./content";

const nav = [["Features", "#features"], ["How it works", "#how-it-works"], ["Pricing", "#pricing"], ["FAQ", "#faq"]] as const;
const rows = [
  ["Northstar Studio", "Agency", "Review draft"],
  ["Relay Works", "B2B SaaS", "Add context"],
  ["Fieldnote Labs", "Agency", "Draft ready"],
] as const;

function Brand() {
  return <a href="#top" className="brand">
    <span className="brand-mark"><img src="/leadpilot-mark.svg" width={17.1875} height={17.1875} alt="" /></span>
    <span>LeadPilot AI</span>
  </a>;
}

function SectionHeading({ id, label, title, description }: { id: string; label: string; title: string; description: string }) {
  return <div className="section-heading"><p className="eyebrow">{label}</p><h2 id={id}>{title}</h2><p className="section-summary">{description}</p></div>;
}

function Dashboard() {
  return <section id="preview" className="preview" aria-labelledby="preview-heading">
    <Entry delay={0.17}>
      <div className="preview-label"><h2 id="preview-heading" className="eyebrow">01 / Product preview</h2><span>Campaign workspace</span></div>
      <div className="dashboard"><div className="dashboard-window">
        <div className="window-bar">
          <span className="window-controls" aria-hidden="true"><i /><i /><i /></span>
          <span>Workspace / Campaigns</span><span className="tag">Demo data</span>
        </div>
        <div className="app-body">
          <div className="app-sidebar" aria-label="Sample workspace navigation">
            <p className="eyebrow">Workspace</p>
            <ul>{["Overview", "Prospects", "Campaigns", "Settings"].map(v => <li key={v} className={v === "Campaigns" ? "active" : undefined}><i aria-hidden="true" />{v}</li>)}</ul>
          </div>
          <div className="workspace">
            <div className="campaign-header"><div><h3>Agency prospecting</h3><p>Draft sequence · B2B agencies</p></div><span className="tag review">Review mode</span></div>
            <ol className="sequence" aria-label="Sample campaign sequence">{["Find leads", "Draft copy", "Review"].map((step, i) => <li key={step}>0{i + 1} <span>{step}</span></li>)}</ol>
            <div className="table-shell"><table aria-label="Sample prospects"><thead><tr><th scope="col">Company</th><th scope="col">Fit</th><th scope="col">Next step</th></tr></thead>
              <tbody>{rows.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>)}</tbody>
            </table></div>
            <p className="workspace-note">Illustrative data. No campaigns are sent from this demo.</p>
          </div>
        </div>
      </div></div>
    </Entry>
  </section>;
}

export default function Home() {
  return <>
    <a href="#main" className="skip-link">Skip to main content</a>
    <header id="top" className="site-header">
      <div className="container nav-shell">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">{nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
        <a className="button button-outline" href="#preview">Explore demo <span className="arrow-up-right" aria-hidden="true" /></a>
      </div>
    </header>
    <main id="main">
      <section className="hero" aria-labelledby="hero-title"><div className="container hero-inner">
        <Entry className="hero-badge"><i aria-hidden="true" />AI outreach for B2B teams</Entry>
        <Entry delay={0.055}><h1 id="hero-title">Find the right leads.<span className="hero-accent">Write a better <span>first email.</span></span></h1></Entry>
        <Entry delay={0.11}><p className="hero-summary">Research prospects, draft personalized outreach and review every message before it goes out. Built for agencies and B2B teams.</p></Entry>
        <Entry delay={0.165} className="hero-actions">
          <a className="button" href="#preview">Explore demo <span className="arrow-up-right" aria-hidden="true" /></a>
          <a className="button button-outline" href="#how-it-works">See how it works</a>
        </Entry>
        <p className="hero-note">Product concept · No account required</p>
      </div></section>
      <Dashboard />
      <section id="features" className="container section" aria-labelledby="features-heading">
        <SectionHeading id="features-heading" label="02 / Features" title="From prospect list to first touch." description="One workspace for the work that makes outbound personal." />
        <div className="card-grid list-none">{features.map(([label, title, description]) => <article className="card feature-card" key={label}>
          <p className="eyebrow">{label}</p><h3>{title}</h3><p>{description}</p>
        </article>)}</div>
      </section>
      <section id="how-it-works" className="workflow-band" aria-labelledby="workflow-heading"><div className="container section">
        <SectionHeading id="workflow-heading" label="03 / How it works" title="From search to send-ready." description="A three-step workflow that keeps the final decision with your team." />
        <ol className="card-grid">{steps.map(([number, title, description]) => <li className="card step-card" key={number}>
          <span className="tag tag-lime" aria-hidden="true">{number}</span><h3>{title}</h3><p>{description}</p>
        </li>)}</ol>
      </div></section>
      <section id="pricing" className="container section" aria-labelledby="pricing-heading">
        <SectionHeading id="pricing-heading" label="04 / Pricing" title="Choose a workspace for your team." description="Illustrative monthly pricing for this product concept." />
        <div className="card-grid">{plans.map(plan => {
          const featured = "featured" in plan;
          return <article className={featured ? "card plan plan-featured" : "card plan"} key={plan.name}>
            <div><div className="plan-header"><h3>{plan.name}</h3>{featured && <span className="tag tag-lime">For agencies</span>}</div>
              <p className="price"><strong>${plan.price}</strong><span>/ month</span></p>
              <p>{plan.intro}</p>
            </div>
            <ul className="benefits">{plan.benefits.map(item => <li key={item}>{item}</li>)}</ul>
            <PlanButton name={plan.name} price={plan.price} featured={featured} />
          </article>;
        })}</div>
      </section>
      <section id="faq" className="container section faq" aria-labelledby="faq-heading">
        <SectionHeading id="faq-heading" label="05 / FAQ" title="Good to know." description="What this concept demo does and what it doesn’t." />
        <div className="questions">{faqs.map(([q, a], i) => <details className="card question" key={q} open id={i === 3 ? "pricing-faq" : undefined}>
          <summary>{q}</summary><p>{a}</p>
        </details>)}</div>
      </section>
      <section className="container closing" aria-labelledby="closing-heading"><div className="closing-panel">
        <p className="eyebrow">Your next campaign</p><h2 id="closing-heading">Start with a better list.</h2>
        <p>See how LeadPilot AI takes a prospect from discovery to a draft you can review.</p>
        <a href="#preview" className="button">Explore the demo <span className="arrow-up-right" aria-hidden="true" /></a>
      </div></section>
    </main>
    <footer className="site-footer"><div className="container">
      <div className="footer-grid">
        <div className="footer-brand"><Brand /><p>A fictional SaaS concept for agencies and B2B teams that want to research prospects and draft more personal outreach.</p></div>
        <nav aria-label="Footer product links"><h2>Product</h2><a href="#preview">Dashboard preview</a><a href="#features">Features</a><a href="#how-it-works">How it works</a></nav>
        <nav aria-label="Footer information links"><h2>Resources</h2><a href="#pricing">Sample plans</a><a href="#faq">Frequently asked questions</a><a href="#pricing-faq">About pricing</a></nav>
        <nav aria-label="Footer project links"><h2>Project</h2><a href="https://github.com/alisulmanpro/leadpilot-ai">Source on GitHub <span className="arrow-up-right" aria-hidden="true" /></a><a href="#top">Back to top <span aria-hidden="true">↑</span></a></nav>
      </div>
      <div className="footer-bottom"><p>LeadPilot AI · Portfolio demo</p><p>No real outreach, accounts or payments.</p></div>
    </div></footer>
  </>;
}
