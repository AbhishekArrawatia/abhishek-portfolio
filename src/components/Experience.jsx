import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <SectionHeading
          label="Experience"
          title="Professional Journey"
          subtitle="Building products across fintech, industrial, and SaaS domains"
        />

        <div className="timeline">
          {experience.map((job, index) => (
            <motion.article
              key={job.id}
              className="timeline__item glass-card"
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="timeline__marker">
                <Briefcase size={18} />
              </div>
              <div className="timeline__content">
                <div className="timeline__header">
                  <div>
                    <h3 className="timeline__role">{job.role}</h3>
                    <p className="timeline__company">
                      {job.company}
                      {job.note && <span className="timeline__note"> — {job.note}</span>}
                    </p>
                  </div>
                  <span className="timeline__period">{job.period}</span>
                </div>
                <ul className="timeline__highlights">
                  {job.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
