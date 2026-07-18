import { useState } from "react";
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiLoader, FiCheckCircle, FiXCircle } from "react-icons/fi";
import Reveal from "./Reveal.jsx";
import SpotlightCard from "./SpotlightCard.jsx";
import MagneticButton from "./MagneticButton.jsx";
import { personal } from "../data/content.js";
import { sendContactEmail } from "../lib/emailjs.js";
import styles from "./Contact.module.css";

const initialState = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setError(null);
    try {
      await sendContactEmail(form);
      setStatus("success");
      setForm(initialState);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Try again.");
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal className={styles.heading}>
          <p className="eyebrow">let's talk</p>
          <h2 className={styles.title}>
            Let's build something <span className="gradient-text">that lasts.</span>
          </h2>
          <p className={styles.subtitle}>
            Open to full-time Full Stack / Backend roles and remote opportunities. I usually reply within a day.
          </p>
        </Reveal>

        <div className={styles.grid}>
          <Reveal delay={0.05}>
            <SpotlightCard className={styles.infoCard}>
              <a href={`mailto:${personal.email}`} className={styles.infoRow}>
                <span className={styles.iconWrap}>
                  <FiMail size={17} />
                </span>
                <div>
                  <p className={styles.infoLabel}>Email</p>
                  <p className={styles.infoValue}>{personal.email}</p>
                </div>
              </a>

              <a href={`tel:${personal.phone.replace(/\s/g, "")}`} className={styles.infoRow}>
                <span className={styles.iconWrap}>
                  <FiPhone size={17} />
                </span>
                <div>
                  <p className={styles.infoLabel}>Phone</p>
                  <p className={styles.infoValue}>{personal.phone}</p>
                </div>
              </a>

              <div className={styles.infoRow}>
                <span className={styles.iconWrap}>
                  <FiMapPin size={17} />
                </span>
                <div>
                  <p className={styles.infoLabel}>Location</p>
                  <p className={styles.infoValue}>{personal.location}</p>
                </div>
              </div>

              <a href={personal.linkedin} target="_blank" rel="noreferrer" className={styles.infoRow}>
                <span className={styles.iconWrap}>
                  <FiLinkedin size={17} />
                </span>
                <div>
                  <p className={styles.infoLabel}>LinkedIn</p>
                  <p className={styles.infoValue}>harihar-nayak</p>
                </div>
              </a>

              <a href={personal.github} target="_blank" rel="noreferrer" className={styles.infoRow}>
                <span className={styles.iconWrap}>
                  <FiGithub size={17} />
                </span>
                <div>
                  <p className={styles.infoLabel}>GitHub</p>
                  <p className={styles.infoValue}>1HariharNayak</p>
                </div>
              </a>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.1}>
            <SpotlightCard className={styles.formCard}>
              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.field}>
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about the role or project…"
                  />
                </div>

                <MagneticButton as="button" type="submit" variant="primary" className={styles.submit}>
                  {status === "sending" ? (
                    <>
                      <FiLoader className={styles.spin} /> Sending…
                    </>
                  ) : (
                    "Send Message"
                  )}
                </MagneticButton>

                {status === "success" && (
                  <p className={styles.success}>
                    <FiCheckCircle /> Message sent — I'll get back to you soon.
                  </p>
                )}
                {status === "error" && (
                  <p className={styles.errorMsg}>
                    <FiXCircle /> {error}
                  </p>
                )}
              </form>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
