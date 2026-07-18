import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from "react-icons/fi";
import { personal, stats } from "../data/content.js";
import { useTypingEffect } from "../hooks/useTypingEffect.js";
import { useCounter } from "../hooks/useCounter.js";
import MagneticButton from "./MagneticButton.jsx";
import SpotlightCard from "./SpotlightCard.jsx";
import Marquee from "./Marquee.jsx";
import { marqueeSkills } from "../data/content.js";
import styles from "./Hero.module.css";

function StatCard({ stat }) {
  const { ref, value } = useCounter(stat.value);
  return (
    <div ref={ref} className={styles.statCard}>
      <p className={styles.statValue}>
        {value}
        <span className={styles.statSuffix}>{stat.suffix}</span>
      </p>
      <p className={styles.statLabel}>{stat.label}</p>
    </div>
  );
}

export default function Hero() {
  const typed = useTypingEffect(personal.typingWords);

  return (
    <section id="hero" className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={styles.status}
          >
            <span className={styles.pulse} />
            Open to remote / hybrid roles
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className={styles.name}
          >
            Harihar Nayak
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className={`gradient-text ${styles.typed}`}
          >
            {typed}
            <span className={styles.cursor} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className={styles.tagline}
          >
            {personal.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            className={styles.ctas}
          >
            <MagneticButton href={personal.resumeUrl} download variant="primary">
              Download Resume
            </MagneticButton>
            <MagneticButton href="#contact" variant="outline">
              Contact Me
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className={styles.socials}
          >
            <a href={personal.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <FiGithub size={20} />
            </a>
            <a href={personal.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FiLinkedin size={20} />
            </a>
            <a href={`mailto:${personal.email}`} aria-label="Email">
              <FiMail size={20} />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className={styles.bento}
        >
          <SpotlightCard className={styles.bentoMain}>
            <p className="eyebrow">core stack</p>
            <div className={styles.stackTags}>
              {["Node.js", "React.js", "Express", "MongoDB", "PostgreSQL"].map((t) => (
                <span key={t} className={styles.tag}>
                  {t}
                </span>
              ))}
            </div>
            <div className={styles.statsRow}>
              {stats.map((s) => (
                <StatCard key={s.label} stat={s} />
              ))}
            </div>
          </SpotlightCard>

          <SpotlightCard className={styles.bentoSmall}>
            <p className={styles.smallLabel}>Location</p>
            <p className={styles.smallValue}>Bhubaneswar, India</p>
          </SpotlightCard>

          <SpotlightCard className={styles.bentoSmall}>
            <p className={styles.smallLabel}>Focus</p>
            <p className={styles.smallValue}>Full Stack · Node.js</p>
          </SpotlightCard>
        </motion.div>
      </div>

      <div className={styles.marqueeWrap}>
        <Marquee items={marqueeSkills} />
      </div>

      <div className={styles.scrollHint}>
        <a href="#about" aria-label="Scroll to About section">
          <FiArrowDown size={20} />
        </a>
      </div>
    </section>
  );
}
