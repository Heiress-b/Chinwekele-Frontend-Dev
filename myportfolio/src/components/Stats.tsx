import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { Reveal } from "./Reveal";

const stats = [
  { value: 15, suffix: "+", label: "Systems & web apps built" },
  { value: 40, suffix: "+", label: "Workflows automated" },
  { value: 500, suffix: "+", label: "Executive hours saved" },
  { value: 99.9, suffix: "%", label: "Reliable, auditable execution", decimals: 1 },
];

function AnimatedValue({ value, suffix, decimals = 0 }: { value: number; suffix: string; decimals?: number }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => `${latest.toFixed(decimals)}${suffix}`);

  return (
    <motion.span
      initial={{ opacity: 0, y: 8 }}
      onViewportEnter={() => animate(count, value, { duration: 1.4, ease: "easeOut" })}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
    >
      {rounded}
    </motion.span>
  );
}

export function Stats() {
  return (
    <section className="stats-section" id="stats">
      <div className="shell">
        <Reveal className="stats-panel">
          {stats.map((stat, index) => (
            <div className="stat-item" key={stat.label}>
              <div className="stat-value"><AnimatedValue {...stat} /></div>
              <p>{stat.label}</p>
              {index < stats.length - 1 && <span className="stat-divider" />}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
