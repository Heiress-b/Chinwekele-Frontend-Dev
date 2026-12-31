import { Plus } from "lucide-react";
import { Reveal } from "./Reveal";

const faqs = [
  {
    question: "Can you work with our existing tools and systems?",
    answer:
      "Yes. I start with your current stack, access model, and working habits, then connect or improve what’s already useful before recommending anything new.",
  },
  {
    question: "How do you make AI workflows dependable?",
    answer:
      "We define clear boundaries, test real scenarios, and include human review where it matters. For knowledge agents, I focus on grounded answers and traceable sources rather than confident guesses.",
  },
  {
    question: "Can you build the interface and the automation behind it?",
    answer:
      "That’s one of the advantages of working across frontend engineering and operations. I can build the dashboard people use and connect it to the workflows that keep the work moving.",
  },
  {
    question: "What happens after launch?",
    answer:
      "You receive a clear handoff, and we can continue with monitoring, refinements, and workflow improvements as your team and requirements grow.",
  },
];

export function Faq() {
  return (
    <section className="section shell faq-section" id="faq">
      <Reveal className="section-heading faq-heading">
        <div>
          <span className="eyebrow"><span className="accent">05</span> / FAQ</span>
          <h2>A few things<br /><span className="text-muted">you might be wondering.</span></h2>
        </div>
        <p className="section-intro">If your question isn’t here, send a note and we can talk through it.</p>
      </Reveal>
      <div className="faq-list">
        {faqs.map(({ question, answer }, index) => (
          <Reveal className="faq-item-wrap" delay={index * 0.05} key={question}>
            <details className="faq-item">
              <summary><span>{question}</span><Plus size={18} /></summary>
              <p>{answer}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
