import React, { useEffect } from "react";
import { motion } from "framer-motion";
import failSound from "../assets/fail.mp3";

export default function GameOver({ score, onRestart }) {
  useEffect(() => {
    const audio = new Audio(failSound);
    audio.volume = 0.5;
    audio.play().catch(() => {});
  }, []);

  return (
    <div
      className="gameover-container"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "rgba(0, 0, 0, 0.6)", // nền mờ
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 10000,
      }}
    >
      <motion.h1
        style={{
          color: "#ffffffff",
          fontSize: "100px",
          fontWeight: "bold",
          textAlign: "center",
          margin:0
        }}
        transition={{
          duration: 1.5,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      >
        GAME OVER
      </motion.h1>

      <p style={{ color: "#fff", fontSize: "24px", margin: "20px 0" }}>
        Điểm của bạn: {score}
      </p>

      <button
        onClick={onRestart}
        style={{
          fontSize: "24px",
          padding: "12px 25px",
          cursor: "pointer",
          color: "#fff",
          borderRadius: "8px",
          background: "#fc6565ff"
        }}
      >
        Chơi lại
      </button>
    </div>
  );
}
