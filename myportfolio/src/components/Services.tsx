import { ArrowUpRight, Bot, Code2, Settings2, ShieldCheck } from "lucide-react";
import { Reveal } from "./Reveal";

const services = [
  {
    number: "01",
    title: "Frontend & internal tools",
    description:
      "Thoughtful, production-ready web experiences that turn complex workflows into clear, fast interfaces your team can use with confidence.",
    icon: Code2,
    tags: ["React / TypeScript", "SaaS interfaces", "Dashboards", "Figma to code"],
  },
  {
    number: "02",
    title: "AI agents & business automation",
    description:
      "Useful AI that works inside your real business processes—from grounded knowledge copilots to lead qualification and customer support.",
    icon: Bot,
    tags: ["n8n / Make", "RAG copilots", "OpenAI / Claude", "CRM integrations"],
  },
  {
    number: "03",
    title: "Executive operations",
    description:
      "A calmer operating rhythm with intelligent inbox management, appointment setting, calendar coordination, and meeting prep.",
    icon: Settings2,
    tags: ["Inbox triage", "Calendar workflows", "Meeting briefs", "Slack sync"],
  },
  {
    number: "04",
    title: "IT operations & onboarding",
    description:
      "Reliable employee onboarding, ticket routing, and financial workflows designed with the access controls and audit trails teams need.",
    icon: ShieldCheck,
    tags: ["Secure provisioning", "Ticket routing", "Audit trails", "Approvals"],
  },
];

export function Services() {
  return (
    <section className="section shell" id="services">
      <Reveal className="section-heading">
        <div>
          <span className="eyebrow"><span className="accent">01</span> / WHAT I DO</span>
          <h2>One thoughtful partner.<br /><span className="text-muted">Four ways to move forward.</span></h2>
        </div>
        <p className="section-intro">
          I connect product engineering, practical AI, and the operations behind the scenes—so
          improvements stick long after launch.
        </p>
      </Reveal>

      <div className="services-grid">
        {services.map(({ number, title, description, icon: Icon, tags }, index) => (
          <Reveal className="service-card" delay={index * 0.07} key={title}>
            <div className="service-top">
              <span className="service-icon"><Icon size={20} strokeWidth={1.7} /></span>
              <span className="eyebrow service-number">{number}</span>
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
            <div className="tag-list">
              {tags.map((tag) => <span className="tech-tag" key={tag}>{tag}</span>)}
            </div>
            <a className="service-link" href="#contact" aria-label={`Discuss ${title}`}>
              <ArrowUpRight size={17} />
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
