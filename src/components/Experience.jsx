import { FiBriefcase, FiMapPin } from "react-icons/fi";
import Reveal from "./Reveal.jsx";
import SpotlightCard from "./SpotlightCard.jsx";
import { experience } from "../data/content.js";
import styles from "./Experience.module.css";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal className={styles.heading}>
          <p className="eyebrow">experience</p>
          <h2 className={styles.title}>
            Two roles, one throughline: <span className="gradient-text">ownership.</span>
          </h2>
        </Reveal>

        <div className={styles.timeline}>
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.1} className={styles.item}>
              <span className={styles.dot} />
              <SpotlightCard className={styles.card}>
                <div className={styles.head}>
                  <div className={styles.headLeft}>
                    <FiBriefcase size={18} className={styles.icon} />
                    <div>
                      <h3 className={styles.role}>{job.role}</h3>
                      <p className={styles.company}>{job.company}</p>
                    </div>
                  </div>
                  <div className={styles.headRight}>
                    <p className={styles.duration}>{job.duration}</p>
                    <p className={styles.location}>
                      <FiMapPin size={12} /> {job.location}
                    </p>
                  </div>
                </div>

                <ul className={styles.points}>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
