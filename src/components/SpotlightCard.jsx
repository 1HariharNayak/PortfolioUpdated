import { useRef } from "react";
import styles from "./SpotlightCard.module.css";

export default function SpotlightCard({ children, className = "", as: Tag = "div", ...rest }) {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <Tag
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`${styles.card} glass ${className}`}
      {...rest}
    >
      <div className={styles.spotlight} />
      <div className={styles.content}>{children}</div>
    </Tag>
  );
}
