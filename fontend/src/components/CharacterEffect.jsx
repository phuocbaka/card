import React from "react";
import { motion } from "framer-motion";
import Particles from "./Particles"; // bạn đã có file này

export default function CharacterEffect({ image, onClose }) {
  if (!image) return null;

  return (
    <>
      {/* Background đen */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "black",
          zIndex: 999,
        }}
      />

      {/* Khối nhân vật + particles */}
      <motion.div
        initial={{ opacity: 0,  }}
        animate={{ opacity: 1,  }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        onClick={onClose}
        style={{
          position: "fixed",
          left: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 1000,
          textAlign: "center",
          pointerEvents: "none",
        }}
      >
        {/* Particles */}
        <Particles />

        {/* IMAGE nhân vật bay lên */}
        <motion.img
          src={image}
          alt="result"
          initial={{
            y: 300,
            opacity: 0,
            scale: 0.6,
          }}
          animate={{
            y: 0,
            opacity: 1,
            scale: 1,
          }}
          transition={{
            type: "spring",
            stiffness: 120,
            damping: 12,
            duration: 0.6,
          }}
          style={{
            width: 300,
            position: "relative",
            zIndex: 10,
          }}
        />
      </motion.div>
    </>
  );
}
