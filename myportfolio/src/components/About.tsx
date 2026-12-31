import { ArrowUpRight, Check, LockKeyhole, ScanEye, Workflow } from "lucide-react";
import { Reveal } from "./Reveal";

const principles = [
  { icon: LockKeyhole, title: "Secure by design", text: "Least-privilege access and sensible safeguards." },
  { icon: ScanEye, title: "Auditable", text: "Clear ownership, useful logs, and traceable actions." },
  { icon: Workflow, title: "Built to last", text: "Reliable systems your team can actually maintain." },
];

export function About() {
  return (
    <section className="section shell about-section" id="about">
      <Reveal className="about-card">
        <div className="about-photo-wrap">
          <div className="about-photo-frame">
            <img
              alt="Success Uwazie"
              className="about-photo"
              loading="lazy"
              src={`${import.meta.env.BASE_URL}my-picture.png`}
            />
          </div>
          <span className="photo-caption"><span className="status-dot" /> Product-minded. Operations-aware.</span>
          <span className="photo-decoration decoration-one" />
          <span className="photo-decoration decoration-two" />
        </div>
        <div className="about-copy">
          <span className="eyebrow"><span className="accent">03</span> / A LITTLE ABOUT ME</span>
          <h2>Good systems feel calm.<br /><span className="text-muted">Even behind the scenes.</span></h2>
          <p>
            I’m Success Uwazie, a frontend engineer and operations-minded automation partner with a
            background in IT operations in the financial sector. That experience shapes how I work:
            thoughtful about access, careful with edge cases, and focused on reliability.
          </p>
          <p>
            I don’t build fragile scripts that only work on a good day. I connect clean interfaces,
            practical AI, and well-designed workflows into systems people can trust and understand.
          </p>
          <div className="principle-list">
            {principles.map(({ icon: Icon, title, text }) => (
              <div className="principle-item" key={title}>
                <span className="principle-icon"><Icon size={16} /></span>
                <div><strong>{title}</strong><span>{text}</span></div>
                <Check className="principle-check" size={15} />
              </div>
            ))}
          </div>
          <a className="text-link" href="#contact">Let’s build something dependable <ArrowUpRight size={16} /></a>
        </div>
      </Reveal>
    </section>
  );
}
