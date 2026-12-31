import { ArrowDown, ArrowRight, ArrowUpRight, CircleCheck } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal } from "./Reveal";

const tools = [
  "React",
  "TypeScript",
  "n8n",
  "Zapier",
  "Make",
  "OpenAI",
  "Claude",
  "Gemini",
  "PostgreSQL",
  "Google Workspace",
  "Slack",
  "Airtable",
  "Notion",
];

export function Hero() {
  return (
    <section className="hero-section section shell" id="home">
      <div className="hero-grid">
        <div className="hero-copy">
          <Reveal>
            <div className="eyebrow hero-eyebrow">
              <span className="status-dot" />
              Frontend engineering <span>·</span> AI automation <span>·</span> executive operations
            </div>
            <h1>
              I build intelligent web apps and{" "}
              <span className="text-gradient">automated systems</span> that run themselves.
            </h1>
            <p className="hero-description">
              Helping founders and businesses scale with custom React and TypeScript development,
              autonomous AI agents, and automated executive workflows—from inbox triage to calendar
              management.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                View case studies <ArrowRight size={16} />
              </a>
              <a className="button button-outline" href="#contact">
                Book a call <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="hero-proof">
              <div className="avatar-stack" aria-hidden="true">
                <span>SU</span>
                <span><CircleCheck size={16} /></span>
              </div>
              <p>One partner for your product, systems, and day-to-day operations.</p>
            </div>
          </Reveal>
        </div>

        <Reveal className="hero-visual" delay={0.12}>
          <div className="visual-glow" />
          <div className="workspace-card">
            <div className="workspace-topbar">
              <div className="window-dots"><i /><i /><i /></div>
              <span>operations / overview</span>
              <span className="live-tag"><span className="status-dot" /> LIVE</span>
            </div>
            <div className="workspace-content">
              <div className="workspace-heading">
                <div>
                  <span className="eyebrow">MONDAY, 09:41 AM</span>
                  <h2>Your operations, in sync.</h2>
                </div>
                <div className="workspace-badge"><CircleCheck size={17} /> All systems healthy</div>
              </div>
              <div className="workspace-metrics">
                <div className="workspace-metric">
                  <span>Inbox triage</span>
                  <strong>24 <small>sorted</small></strong>
                  <div className="metric-bar"><i style={{ width: "76%" }} /></div>
                </div>
                <div className="workspace-metric">
                  <span>Workflows</span>
                  <strong>08 <small>running</small></strong>
                  <div className="metric-bar"><i style={{ width: "52%" }} /></div>
                </div>
              </div>
              <div className="workflow-list">
                <div className="workflow-row">
                  <span className="workflow-icon ai-icon">AI</span>
                  <div><strong>Lead qualification</strong><small>New inquiry matched and routed</small></div>
                  <span className="row-status">Complete</span>
                </div>
                <div className="workflow-row">
                  <span className="workflow-icon calendar-icon">↗</span>
                  <div><strong>Calendar coordination</strong><small>Meeting booked · 10:30 AM</small></div>
                  <span className="row-status">Complete</span>
                </div>
                <div className="workflow-row">
                  <span className="workflow-icon sync-icon">⟳</span>
                  <div><strong>CRM data sync</strong><small>Contact details updated</small></div>
                  <span className="row-status">Running</span>
                </div>
              </div>
              <div className="workspace-foot">
                <span><span className="status-dot" /> 3 workflows active</span>
                <span>Last sync just now</span>
              </div>
            </div>
          </div>
          <motion.div
            animate={{ y: [0, -7, 0] }}
            className="floating-note"
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="floating-note-icon"><CircleCheck size={17} /></span>
            <div><strong>Meeting prep is ready</strong><small>Brief sent to your inbox</small></div>
          </motion.div>
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
        </Reveal>
      </div>

      <Reveal className="tool-marquee-wrap" delay={0.16}>
        <div className="marquee-label">TOOLS I WORK WITH</div>
        <div className="tool-marquee">
          <div className="tool-track">
            {[...tools, ...tools].map((tool, index) => (
              <span className="tool-name" key={`${tool}-${index}`}>
                <span className="tool-spark">✳</span>{tool}
              </span>
            ))}
          </div>
        </div>
        <a className="scroll-cue" href="#stats"><ArrowDown size={14} /> Explore the work</a>
      </Reveal>
    </section>
  );
}
