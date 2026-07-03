import { motion } from "framer-motion";
import { skills } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

const categories = [
  { key: "frontend", label: "Frontend" },
  { key: "backend", label: "Backend" },
  { key: "core", label: "Core" },
];

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <SectionHeading
          label="Skills"
          title="Technologies I Work With"
          subtitle="A toolkit honed across front-end, back-end, and production systems"
        />

        <div className="skills__grid">
          {categories.map((cat, catIndex) => (
            <motion.div
              key={cat.key}
              className="skills__category glass-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: catIndex * 0.1 }}
            >
              <h3 className="skills__category-title">{cat.label}</h3>
              <div className="skills__tags">
                {skills
                  .filter((s) => s.category === cat.key)
                  .map((skill, i) => (
                    <motion.span
                      key={skill.name}
                      className="skill-pill"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.04 }}
                      whileHover={{ scale: 1.05, y: -2 }}
                    >
                      {skill.name}
                    </motion.span>
                  ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
