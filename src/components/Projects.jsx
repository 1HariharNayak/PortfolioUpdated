import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiChevronDown, FiLock } from "react-icons/fi";
import Reveal from "./Reveal.jsx";
import SpotlightCard from "./SpotlightCard.jsx";
import { projects } from "../data/content.js";
import styles from "./Projects.module.css";

export default function Projects() {
  const [openSlug, setOpenSlug] = useState(projects[0]?.slug ?? null);

  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal className={styles.heading}>
          <p className="eyebrow">selected projects</p>
          <h2 className={styles.title}>
            Systems I've shipped and <span className="gradient-text">operated.</span>
          </h2>
        </Reveal>

        <div className={styles.list}>
          {projects.map((project, i) => {
            const isOpen = openSlug === project.slug;
            return (
              <Reveal key={project.slug} delay={i * 0.08}>
                <SpotlightCard as="div" className={styles.card}>
                  <button
                    onClick={() => setOpenSlug(isOpen ? null : project.slug)}
                    aria-expanded={isOpen}
                    className={styles.trigger}
                  >
                    <div>
                      <div className={styles.titleRow}>
                        <span className={styles.index}>0{i + 1}</span>
                        <h3 className={styles.name}>{project.name}</h3>
                        {project.status && (
                          <span className={styles.statusBadge}>{project.status}</span>
                        )}
                      </div>
                      {project.company && (
                        <p className={styles.companyTag}>{project.company}</p>
                      )}
                      <p className={styles.tagline}>{project.tagline}</p>
                      <div className={styles.stack}>
                        {project.stack.map((tech) => (
                          <span key={tech} className={styles.tech}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <FiChevronDown
                      size={20}
                      className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className={styles.detailsWrap}
                      >
                        <div className={styles.details}>
                          <p className={styles.description}>{project.description}</p>
                          <p className={styles.solutionLabel}>Solution</p>
                          <p className={styles.solutionText}>{project.solution}</p>
                          <div className={styles.privateNote}>
                            <FiLock size={12} /> Private / internal repository — case study available on request
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}