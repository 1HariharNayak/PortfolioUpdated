import Reveal from "./Reveal.jsx";
import SpotlightCard from "./SpotlightCard.jsx";
import { skillGroups } from "../data/content.js";
import styles from "./Skills.module.css";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal className={styles.heading}>
          <p className="eyebrow">skills &amp; tools</p>
          <h2 className={styles.title}>
            Grouped the way I <span className="gradient-text">actually reach for them.</span>
          </h2>
        </Reveal>

        <div className={styles.grid}>
          {skillGroups.map((group, i) => (
            <Reveal key={group.id} delay={i * 0.06}>
              <SpotlightCard className={styles.card}>
                <p className={styles.groupLabel}>{group.label}</p>
                <div className={styles.tags}>
                  {group.items.map((item) => (
                    <span key={item} className={styles.tag}>
                      {item}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
