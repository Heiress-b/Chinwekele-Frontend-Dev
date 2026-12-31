import { ArrowRight, Search, Boxes, Wrench, TestTube2, Rocket, Gauge } from "lucide-react";
import { Reveal } from "./Reveal";

const steps = [
  { number: "01", name: "Discovery", detail: "Understand goals, constraints, and the people doing the work.", icon: Search },
  { number: "02", name: "Architecture & workflow design", detail: "Map the experience, data flow, and safeguards before building.", icon: Boxes },
  { number: "03", name: "Build & AI setup", detail: "Develop the interface, integrations, and agent behavior.", icon: Wrench },
  { number: "04", name: "Testing", detail: "Test edge cases, permissions, and the full end-to-end workflow.", icon: TestTube2 },
  { number: "05", name: "Deployment", detail: "Ship with clear handoff notes and a dependable rollout.", icon: Rocket },
  { number: "06", name: "Optimization", detail: "Review real usage and improve the system as needs evolve.", icon: Gauge },
];

export function Process() {
  return (
    <section className="section process-section" id="process">
      <div className="shell">
        <Reveal className="section-heading process-heading">
          <div>
            <span className="eyebrow"><span className="accent">04</span> / HOW WE WORK</span>
            <h2>Clear steps.<br /><span className="text-muted">No black boxes.</span></h2>
          </div>
          <p className="section-intro">
            You’ll know what we’re solving, how the pieces connect, and what success looks like
            before anything goes live.
          </p>
        </Reveal>
        <div className="process-grid">
          {steps.map(({ number, name, detail, icon: Icon }, index) => (
            <Reveal className="process-step" delay={index * 0.055} key={number}>
              <div className="process-step-top">
                <span className="eyebrow">{number}</span>
                <span className="process-icon"><Icon size={18} /></span>
              </div>
              <h3>{name}</h3>
              <p>{detail}</p>
              {index < steps.length - 1 && <ArrowRight className="process-arrow" size={17} />}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
