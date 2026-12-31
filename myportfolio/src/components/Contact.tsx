import { useState, type FormEvent } from "react";
import { ArrowUpRight, ArrowRight, Mail, MessageSquareText } from "lucide-react";
import { Reveal } from "./Reveal";

const emailAddress = "uwaziesuccess02@gmail.com";

export function Contact() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const company = String(formData.get("company") ?? "");
    const email = String(formData.get("email") ?? "");
    const service = String(formData.get("service") ?? "");
    const details = String(formData.get("message") ?? "");
    const subject = `Portfolio inquiry — ${name}`;
    const body = [
      `Name: ${name}`,
      `Company: ${company || "Not provided"}`,
      `Email: ${email}`,
      `Service: ${service}`,
      "",
      details,
    ].join("\n");
    setMessage("Opening your email app with the project details…");
    window.location.href = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section className="section shell contact-section" id="contact">
      <Reveal className="contact-card">
        <div className="contact-copy">
          <span className="eyebrow"><span className="accent">06</span> / GET IN TOUCH</span>
          <h2>Let’s make your<br /><span className="text-gradient">next system simpler.</span></h2>
          <p>
            Tell me what you’re trying to improve. I’ll get back to you with a clear next step—no
            hard sell, just a useful conversation.
          </p>
          <a className="contact-email" href={`mailto:${emailAddress}`}>
            <span><Mail size={18} /></span>
            <div><small>EMAIL ME DIRECTLY</small><strong>{emailAddress}</strong></div>
            <ArrowUpRight size={17} />
          </a>
          <div className="contact-note">
            <MessageSquareText size={17} />
            <span>Typical response time: within 1–2 business days</span>
          </div>
          <div className="contact-decoration">SU<span>↗</span></div>
        </div>
        <div className="contact-form-wrap">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <label>
                <span>Name</span>
                <input autoComplete="name" name="name" placeholder="Your name" required />
              </label>
              <label>
                <span>Company</span>
                <input autoComplete="organization" name="company" placeholder="Company name" />
              </label>
              <label className="form-full">
                <span>Email</span>
                <input autoComplete="email" name="email" placeholder="you@company.com" required type="email" />
              </label>
              <label className="form-full">
                <span>What do you need help with?</span>
                <select defaultValue="" name="service" required>
                  <option disabled value="">Choose a service</option>
                  <option>Frontend</option>
                  <option>AI Automation</option>
                  <option>Executive Ops</option>
                  <option>Full Package</option>
                </select>
              </label>
              <label className="form-full">
                <span>Message</span>
                <textarea name="message" placeholder="A little about the challenge, the team, or the outcome you have in mind…" required rows={4} />
              </label>
            </div>
            <div className="form-footer">
              <span className="form-disclaimer">Your details stay between us.</span>
              <button className="button button-primary" type="submit">
                Send inquiry <ArrowRight size={16} />
              </button>
            </div>
            <p aria-live="polite" className="form-status">{message}</p>
          </form>
        </div>
      </Reveal>
    </section>
  );
}
