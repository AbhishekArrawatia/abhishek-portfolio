import { motion } from "framer-motion";
import { ArrowDown, Code2, Link, Mail } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="hero__greeting">Hello, I'm</p>
          <h1 className="hero__name">{personalInfo.name}</h1>
          <h2 className="hero__title">{personalInfo.title}</h2>
          <p className="hero__tagline">{personalInfo.tagline}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              View Projects
            </a>
            <a href="#contact" className="btn btn--ghost">
              Get in Touch
            </a>
          </div>

          <div className="hero__social">
            <a href={`mailto:${personalInfo.email}`} aria-label="Email">
              <Mail size={20} />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Code2 size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Link size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="hero__card">
            <div className="hero__card-header">
              <span className="dot dot--red" />
              <span className="dot dot--yellow" />
              <span className="dot dot--green" />
            </div>
            <pre className="hero__code">
              <code>
                <span className="code-keyword">const</span> developer = {"{"}
                {"\n"}  name: <span className="code-string">"Abhishek"</span>,
                {"\n"}  role: <span className="code-string">"{personalInfo.title}"</span>,
                {"\n"}  stack: [<span className="code-string">"React"</span>, <span className="code-string">"Node"</span>],
                {"\n"}  passion: <span className="code-string">"Building great UIs"</span>
                {"\n"}{"}"};
              </code>
            </pre>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        aria-label="Scroll down"
      >
        <ArrowDown size={20} />
      </motion.a>
    </section>
  );
}
