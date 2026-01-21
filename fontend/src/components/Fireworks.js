import React, { useEffect, useState } from "react";
import { Fireworks } from "@fireworks-js/react";
import Explosion from "./ConfettiExplosion";
import "./Fireworks.css";

export default function FireworksDisplay({ trigger }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (trigger > 0) {
      setShow(true);

      // tắt sau 3 giây (có thể chỉnh)
      const timer = setTimeout(() => setShow(false), 12000);
      return () => clearTimeout(timer);
    }
  }, [trigger]);

  // Chưa trigger → không hiển thị gì cả
  if (!show) return null;

  return (
    <>
      {/* Fireworks animation */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
          zIndex: 9999,
        }}
      >
        <Fireworks
          options={{
            rocketsPoint: { min: 0, max: 100 },
          }}
          style={{
            width: "100%",
            height: "100%",
          }}
        />
      </div>

      {/* Confetti explosion */}
      <Explosion />
    </>
  );
}
