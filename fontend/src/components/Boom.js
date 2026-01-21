// Boom.js
import React, { useEffect } from "react";
import Lottie from "lottie-react";
import boomTrah from "../assets/boomTrah.json"; // animation nổ

export default function Boom({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onFinish) onFinish(); // thông báo App hiển thị GAME OVER
    }, 500); // thời gian animation 2s
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "rgba(0, 0, 0, 0.6)", // nền mờ
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999, // luôn trên cùng
      }}
    >
      <Lottie
        animationData={boomTrah}
        loop={false}
        style={{ width: 800, height: 800 }}
      />
    </div>
  );
}
