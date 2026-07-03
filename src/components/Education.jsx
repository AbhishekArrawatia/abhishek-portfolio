import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <SectionHeading label="Education" title="Academic Background" />

        <div className="education__list">
          {education.map((item, index) => (
            <motion.div
              key={item.degree}
              className="education__card glass-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="education__icon">
                <GraduationCap size={28} />
              </div>
              <div>
                <h3>{item.degree}</h3>
                <p className="education__institute">{item.institute}</p>
                <div className="education__meta">
                  <span>Class of {item.year}</span>
                  <span className="education__cgpa">CGPA: {item.cgpa}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
