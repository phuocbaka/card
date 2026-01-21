import { motion } from "framer-motion";
import { useMemo, useEffect, useRef } from "react";

const ROWS = 5;
const COLS = 3;
const SIZE = 20;

export default function Explosion({ color, origin }) {
  const FALL_DISTANCE = window.innerHeight + 500;

  // 🔊 chỉ tạo âm thanh 1 lần, không lặp
  const audioRef = useRef(null);

  useEffect(() => {
    // load sẵn âm thanh
    audioRef.current = new Audio(require("../assets/hit-rock.mp3"));
    audioRef.current.volume = 0.9;

    // play khi component mount
    audioRef.current.currentTime = 0;
    audioRef.current.play().catch(() => {});

    // cleanup
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const bricks = useMemo(() => {
    const arr = [];

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {

        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);

        const power = 240 + Math.random() * 300;

        const dirX = Math.sin(phi) * Math.cos(theta);
        const dirY = Math.cos(phi);
        const dirZ = Math.sin(phi) * Math.sin(theta);

        arr.push({
          id: `${r}-${c}`,
          r,
          c,
          x: dirX * power,
          y: dirY * power - 200,
          z: dirZ * power,
          rotateX: 720 + Math.random() * 1080,
          rotateY: 720 + Math.random() * 1080,
          rotateZ: Math.random() * 1440,
          delay: Math.random() * 0.06,
        });
      }
    }
    return arr;
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        left: origin.x,
        top: origin.y,
        pointerEvents: "none",
        zIndex: 9999,
        perspective: 1800,
      }}
    >
      {bricks.map(b => (
        <motion.div
          key={b.id}
          style={{
            backgroundColor: color,
            width: SIZE,
            height: SIZE,
            position: "absolute",
            left: b.c * SIZE,
            top: b.r * SIZE,
            borderRadius: 2,
            transformStyle: "preserve-3d",
            boxShadow: `
              inset 0 0 6px rgba(255,255,255,0.35),
              inset 0 -4px 6px rgba(0,0,0,0.35),
              0 18px 30px rgba(0,0,0,0.45)
            `,
          }}
          initial={{ x: 0, y: 0, z: 0, opacity: 1 }}
          animate={{
            x: b.x,
            y: [0, b.y, FALL_DISTANCE],
            z: [0, b.z, b.z * 0.2],
            rotateX: b.rotateX,
            rotateY: b.rotateY,
            rotateZ: b.rotateZ,
            scale: [1, 1.15, 1],
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: 2.2,
            delay: b.delay,
            ease: "easeOut",
            times: [0, 0.35, 1],
          }}
        />
      ))}
    </div>
  );
}
