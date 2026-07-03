import { motion } from "framer-motion";
import { hobbies, personalInfo } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <SectionHeading label="About" title="Who I Am" />

        <div className="about__grid">
          <motion.div
            className="about__text glass-card"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p>{personalInfo.summary}</p>
            <p>
              I specialize in React ecosystems, component architecture, and full-stack
              development with Node.js and MongoDB. From migrating legacy Backbone.js apps
              to building production dashboards and CMS platforms, I focus on clean code,
              performance, and maintainability.
            </p>
          </motion.div>

          <motion.div
            className="about__details"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="about__stat glass-card">
              <span className="about__stat-value">5+</span>
              <span className="about__stat-label">Years Experience</span>
            </div>
            <div className="about__stat glass-card">
              <span className="about__stat-value">3</span>
              <span className="about__stat-label">Companies</span>
            </div>
            <div className="about__hobbies glass-card">
              <h3>Interests</h3>
              <div className="about__hobby-tags">
                {hobbies.map((hobby) => (
                  <span key={hobby} className="tag">
                    {hobby}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
