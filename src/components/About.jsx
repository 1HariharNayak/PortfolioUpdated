import { FiTarget, FiBookOpen, FiAward } from "react-icons/fi";
import Reveal from "./Reveal.jsx";
import SpotlightCard from "./SpotlightCard.jsx";
import { personal, education } from "../data/content.js";
import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal className={styles.heading}>
          <p className="eyebrow">about me</p>
          <h2 className={styles.title}>
            The short version: I like shipping things that <span className="gradient-text">stay shipped.</span>
          </h2>
        </Reveal>

        <div className={styles.grid}>
          <Reveal delay={0.05}>
            <SpotlightCard className={styles.summaryCard}>
              <p className={styles.summaryText}>{personal.summary}</p>
              <div className={styles.objective}>
                <FiTarget size={18} className={styles.icon} />
                <div>
                  <p className={styles.objectiveLabel}>Career objective</p>
                  <p className={styles.objectiveText}>{personal.objective}</p>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          <div className={styles.side}>
            <Reveal delay={0.1}>
              <SpotlightCard className={styles.smallCard}>
                <div className={styles.cardHead}>
                  <FiAward size={16} className={styles.icon} />
                  <p className={styles.cardTitle}>Education</p>
                </div>
                {education.map((edu) => (
                  <div key={edu.degree} className={styles.eduItem}>
                    <p className={styles.eduDegree}>{edu.degree}</p>
                    <p className={styles.eduSchool}>{edu.school}</p>
                    <p className={styles.eduDuration}>{edu.duration}</p>
                  </div>
                ))}
              </SpotlightCard>
            </Reveal>

            <Reveal delay={0.15}>
              <SpotlightCard className={styles.smallCard}>
                <div className={styles.cardHead}>
                  <FiBookOpen size={16} className={styles.icon} />
                  <p className={styles.cardTitle}>Currently learning</p>
                </div>
                <ul className={styles.learningList}>
                  {personal.currentlyLearning.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
