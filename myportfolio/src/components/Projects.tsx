import { useState } from "react";
import { ArrowUpRight, Bot, CalendarDays, Code2, Layers3, Workflow } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal } from "./Reveal";

type ProjectCategory = "Frontend" | "AI Agents" | "Executive Ops";
type Filter = "All" | ProjectCategory;

const filters: Filter[] = ["All", "Frontend", "AI Agents", "Executive Ops"];
const projects: {
  title: string;
  summary: string;
  category: ProjectCategory;
  stack: string[];
  problem: string;
  solution: string;
  result: string;
  icon: typeof Bot;
  visual: string;
  liveUrl?: string;
}[] = [
  {
    title: "Enterprise AI Operations Copilot",
    summary: "A permission-aware knowledge assistant that gives teams grounded answers from their internal playbooks.",
    category: "AI Agents",
    stack: ["RAG", "n8n", "OpenAI", "PostgreSQL"],
    problem: "Scattered knowledge",
    solution: "Searchable, cited answers",
    result: "Faster team decisions",
    icon: Bot,
    visual: "project-visual-ai",
  },
  {
    title: "Executive Inbox & Calendar Triage",
    summary: "An assistant workflow that sorts incoming mail, drafts replies, and coordinates appointments with Slack visibility.",
    category: "Executive Ops",
    stack: ["AI email", "Calendar API", "Slack", "n8n"],
    problem: "Inbox overload",
    solution: "Triage and scheduling",
    result: "More focus time",
    icon: CalendarDays,
    visual: "project-visual-calendar",
  },
  {
    title: "Employee Onboarding Automation",
    summary: "A one-approval onboarding path that coordinates access provisioning, tasks, and clear ownership.",
    category: "Executive Ops",
    stack: ["Google Workspace", "n8n", "Approvals", "Audit log"],
    problem: "Manual setup steps",
    solution: "One approval, clear tasks",
    result: "Consistent onboarding",
    icon: Workflow,
    visual: "project-visual-onboarding",
  },
  {
    title: "Customer Support & Lead Agent",
    summary: "A grounded AI assistant that answers common questions, qualifies new leads, and keeps the CRM up to date.",
    category: "AI Agents",
    stack: ["Claude", "Make", "Airtable", "CRM"],
    problem: "Slow first response",
    solution: "Guided agent handoffs",
    result: "Cleaner lead pipeline",
    icon: Bot,
    visual: "project-visual-support",
  },
  {
    title: "Mondilla Connects Landing Page",
    summary: "A polished responsive landing page for a digital services and technology company.",
    category: "Frontend",
    stack: ["React", "TypeScript", "Responsive UI"],
    problem: "Weak digital first impression",
    solution: "A clear, conversion-focused website",
    result: "Professional online presence",
    icon: Code2,
    visual: "project-visual-dashboard",
    liveUrl: "https://mondilla-connects-landing-page.vercel.app",
  },
  {
    title: "HNG Color Matching Game",
    summary: "An interactive browser game that tests speed and color recognition with instant feedback.",
    category: "Frontend",
    stack: ["React", "JavaScript", "CSS"],
    problem: "A static game interface",
    solution: "Interactive game states",
    result: "Engaging, testable UX",
    icon: Code2,
    visual: "project-visual-dashboard",
    liveUrl: "https://hng-stage1-intern-task.vercel.app",
  },
  {
    title: "Chowdeck Landing Page Recreation",
    summary: "A responsive recreation of a popular food delivery experience with careful visual and layout detail.",
    category: "Frontend",
    stack: ["HTML", "CSS", "JavaScript"],
    problem: "Complex reference interface",
    solution: "Faithful component recreation",
    result: "Pixel-focused responsive build",
    icon: Code2,
    visual: "project-visual-dashboard",
    liveUrl: "https://redesigning-chow-deck.vercel.app",
  },
];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const visibleProjects = projects.filter(
    (project) => activeFilter === "All" || project.category === activeFilter,
  );

  return (
    <section className="section projects-section" id="projects">
      <div className="shell">
        <Reveal className="section-heading projects-heading">
          <div>
            <span className="eyebrow"><span className="accent">02</span> / SELECTED WORK</span>
            <h2>Systems built for<br /><span className="text-muted">the way work happens.</span></h2>
          </div>
          <p className="section-intro">
            A closer look at the product interfaces, AI workflows, and operational systems I build
            around real business needs.
          </p>
        </Reveal>

        <div className="project-filters" role="group" aria-label="Filter projects">
          {filters.map((filter) => (
            <button
              aria-pressed={activeFilter === filter}
              className={`filter-button${activeFilter === filter ? " is-active" : ""}`}
              key={filter}
              onClick={() => setActiveFilter(filter)}
              type="button"
            >
              {filter}
            </button>
          ))}
        </div>

        <motion.div className="projects-grid" layout>
          {visibleProjects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.article
                animate={{ opacity: 1, y: 0 }}
                className="project-card"
                initial={{ opacity: 0, y: 14 }}
                key={project.title}
                layout
                transition={{ duration: 0.3, delay: index * 0.035 }}
              >
                <div className={`project-visual ${project.visual}`}>
                  <div className="project-visual-top">
                    <span className="visual-icon"><Icon size={17} /></span>
                    <span className="eyebrow">{project.category.toUpperCase()}</span>
                    {project.liveUrl ? (
                      <a
                        aria-label={`View ${project.title} live`}
                        className="project-arrow"
                        href={project.liveUrl}
                        rel="noreferrer"
                        target="_blank"
                      >
                        <ArrowUpRight size={18} />
                      </a>
                    ) : (
                    <ArrowUpRight className="project-arrow" size={18} />
                  )}
                  </div>
                  <div className="visual-art" aria-hidden="true">
                    <div className="visual-orb" />
                    <div className="visual-line line-one" />
                    <div className="visual-line line-two" />
                    <div className="visual-line line-three" />
                    <span className="visual-node node-one"><Layers3 size={15} /></span>
                    <span className="visual-node node-two"><Icon size={15} /></span>
                    <span className="visual-node node-three"><Workflow size={15} /></span>
                  </div>
                  <span className="visual-index">CASE / 0{index + 1}</span>
                </div>
                <div className="project-content">
                  <div className="project-title-row">
                    <h3>
                      {project.liveUrl ? (
                        <a href={project.liveUrl} rel="noreferrer" target="_blank">
                          {project.title}
                        </a>
                      ) : project.title}
                    </h3>
                    <span className="category-chip">{project.category}</span>
                  </div>
                  <p>{project.summary}</p>
                  <div className="tag-list project-tags">
                    {project.stack.map((item) => <span className="tech-tag" key={item}>{item}</span>)}
                  </div>
                  <div className="case-flow">
                    <div><span>PROBLEM</span><strong>{project.problem}</strong></div>
                    <span className="flow-arrow">→</span>
                    <div><span>SOLUTION</span><strong>{project.solution}</strong></div>
                    <span className="flow-arrow">→</span>
                    <div><span>RESULT</span><strong>{project.result}</strong></div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
