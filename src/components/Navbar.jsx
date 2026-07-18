import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiDownload } from "react-icons/fi";
import { navLinks, personal } from "../data/content.js";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#hero");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["hero", ...navLinks.map((l) => l.href.replace("#", ""))];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.inner}`}>
        <div className={`${styles.bar} ${scrolled ? "glass" : ""}`}>
          <a href="#hero" className={styles.logo}>
            <span className={styles.logoMark}>HN</span>
            <span>harihar<span className={styles.dot}>.</span>dev</span>
          </a>

          <nav className={styles.nav}>
            {navLinks.map((link) => {
              const isActive = active === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}
                >
                  {isActive && (
                    <motion.span layoutId="nav-pill" className={styles.pill} transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                  <span className={styles.navLinkText}>{link.label}</span>
                </a>
              );
            })}
          </nav>

          <a href={personal.resumeUrl} download className={`${styles.resumeBtn} ${styles.desktopOnly}`}>
            <FiDownload size={14} /> Resume
          </a>

          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className={styles.menuBtn}
          >
            {open ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`container ${styles.mobileWrap}`}
          >
            <div className={`glass ${styles.mobileMenu}`}>
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className={`${styles.mobileLink} ${active === link.href ? styles.mobileLinkActive : ""}`}
                >
                  {link.label}
                </motion.a>
              ))}
              <a href={personal.resumeUrl} download className={styles.mobileResume}>
                <FiDownload size={16} /> Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
