import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import styles from "./MagneticButton.module.css";

export default function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  as = "a",
  download,
  className = "",
  type,
}) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15 });
  const springY = useSpring(y, { stiffness: 200, damping: 15 });

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    x.set(relX * 0.25);
    y.set(relY * 0.25);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Tag = motion[as];
  const variantClass = variant === "primary" ? styles.primary : styles.outline;

  return (
    <Tag
      ref={ref}
      href={as === "a" ? href : undefined}
      type={as === "button" ? type : undefined}
      download={download}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={`${styles.btn} ${variantClass} ${className}`}
    >
      {children}
    </Tag>
  );
}
