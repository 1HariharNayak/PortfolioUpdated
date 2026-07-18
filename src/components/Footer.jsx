import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { personal } from "../data/content.js";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.copy}>
          © {new Date().getFullYear()} {personal.name}. Built with React &amp; Vite.
        </p>
        <div className={styles.socials}>
          <a href={personal.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <FiGithub size={17} />
          </a>
          <a href={personal.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FiLinkedin size={17} />
          </a>
          <a href={`mailto:${personal.email}`} aria-label="Email">
            <FiMail size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
