import React, { useEffect, useState } from "react";
import "./Sakura.css";

export default function SakuraFall() {
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    const total = 20; // ít lại, đẹp hơn
    let arr = [];

    for (let i = 0; i < total; i++) {
      const size = 6 + Math.random() * 16; // 6px → 22px

      arr.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 8,
        duration: 5 + Math.random() * 13,
        width: size,
        height: size * 1.45, // tỉ lệ chuẩn cánh sakura
        layer: Math.floor(Math.random() * 3) + 1,

        drift: Math.random() * 100 - 50, // trái hoặc phải
        swayDuration: 2 + Math.random() * 3,
        rotateDuration: 3 + Math.random() * 4,
      });
    }

    setPetals(arr);
  }, []);

  return (
    <div className="sakura-container">
      {petals.map((p) => (
        <div
          key={p.id}
          className={`petal-wrapper layer-${p.layer}`}
          style={{
            left: `${p.left}vw`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            "--drift": `${p.drift}px`,
          }}
        >
          <div
            className="petal"
            style={{
              width: `${p.width}px`,
              height: `${p.height}px`,
              animationDuration: `${p.swayDuration}s, ${p.rotateDuration}s`,
            }}
          />
        </div>
      ))}
    </div>
  );
}
