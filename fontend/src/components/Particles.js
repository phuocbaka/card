// Particles.js
import { motion } from "framer-motion";
import React from "react";

export default function Particles() {
  const particles = Array.from({ length: 25 }); // số hạt

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      {particles.map((_, i) => (
        <motion.div
          key={i}
          initial={{
            x: Math.random() * 300 - 150,
            y: Math.random() * 200 - 100,
            opacity: 0,
            scale: 0.2,
          }}
          animate={{
            y: "-200px",
            opacity: [0, 1, 0],
            scale: [0.2, 1, 0.2],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 1,
          }}
          style={{
            position: "absolute",
            left: "50%",
            bottom: 0,
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.9)",
            pointerEvents: "none",
            filter: "blur(2px)",
          }}
        />
      ))}
    </div>
  );
}
