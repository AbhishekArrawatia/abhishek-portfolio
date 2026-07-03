import { motion } from "framer-motion";
import { Code2, ExternalLink, ImageIcon } from "lucide-react";

export default function ProjectCard({ project, index }) {
  const hasImage = project.image && project.image !== "#";
  const hasGithub = project.github && project.github !== "#";
  const hasLiveDemo = project.liveDemo && project.liveDemo !== "#";

  return (
    <motion.article
      className="project-card glass-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
    >
      <div className="project-card__image-wrap">
        {hasImage ? (
          <img src={project.image} alt={project.title} className="project-card__image" />
        ) : (
          <div className="project-card__placeholder">
            <ImageIcon size={40} strokeWidth={1.2} />
            <span>Add project screenshot</span>
            <code>image: "/projects/your-image.png"</code>
          </div>
        )}
        <div className="project-card__overlay">
          <div className="project-card__links">
            <a
              href={hasGithub ? project.github : undefined}
              className={`project-card__link ${!hasGithub ? "project-card__link--disabled" : ""}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub repository"
              onClick={(e) => !hasGithub && e.preventDefault()}
              title={hasGithub ? "View on GitHub" : "Add github link in portfolioData.js"}
            >
              <Code2 size={18} />
              <span>GitHub</span>
            </a>
            <a
              href={hasLiveDemo ? project.liveDemo : undefined}
              className={`project-card__link ${!hasLiveDemo ? "project-card__link--disabled" : ""}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Live demo"
              onClick={(e) => !hasLiveDemo && e.preventDefault()}
              title={hasLiveDemo ? "View live demo" : "Add liveDemo link in portfolioData.js"}
            >
              <ExternalLink size={18} />
              <span>Live Demo</span>
            </a>
          </div>
        </div>
      </div>

      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.description}</p>
        <div className="project-card__tags">
          {project.tags.map((tag) => (
            <span key={tag} className="tag tag--sm">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
