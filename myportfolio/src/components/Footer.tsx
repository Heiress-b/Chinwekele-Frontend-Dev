import { ArrowUpRight, BriefcaseBusiness, Code2, Mail } from "lucide-react";

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: BriefcaseBusiness },
  { label: "GitHub", href: "https://github.com/Heiress-b", icon: Code2 },
  { label: "Email", href: "mailto:uwaziesuccess02@gmail.com", icon: Mail },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">SU</span>
          <span>Success Uwazie</span>
        </a>
        <p>Building systems that give good work room to grow.</p>
        <a className="back-top" href="#home">Back to top <ArrowUpRight size={15} /></a>
      </div>
      <div className="shell footer-bottom">
        <span>© 2026 Success Uwazie. All rights reserved.</span>
        <div className="footer-socials">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              aria-label={label}
              href={href}
              key={label}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              target={href.startsWith("http") ? "_blank" : undefined}
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
