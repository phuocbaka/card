import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function RevealOnScroll({ children, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.98 }}
      animate={
        inView
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 40, scale: 0.98 }
      }
      transition={{ duration: 0.6, ease: "easeOut", delay }}
      className="reveal-scroll"
    >
      {children}
    </motion.div>
  );
}
