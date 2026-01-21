import React, { useEffect, useState } from "react";
import "./Snow.css";

export default function SnowFall() {
  const [flakes, setFlakes] = useState([]);

  useEffect(() => {
    let total = 60; // số lượng bông tuyết
    let arr = [];

    for (let i = 0; i < total; i++) {
      arr.push({
        id: i,
        left: Math.random() * 100,      // vị trí ngang
        delay: Math.random() * 8,       // random delay
        duration: 4 + Math.random() * 10, // thời gian rơi
        size: 4 + Math.random() * 8,    // size bông
        layer: Math.floor(Math.random() * 3) + 1, // 3 lớp
        sway: 10 + Math.random() * 40,  // độ lắc trái-phải
      });
    }

    setFlakes(arr);
  }, []);

  return (
    <div className="snow-container">
      {flakes.map((f) => (
        <div
          key={f.id}
          className={`snowflake layer-${f.layer}`}
          style={{
            left: `${f.left}vw`,
            width: `${f.size}px`,
            height: `${f.size}px`,
            animationDelay: `${f.delay}s`,
            animationDuration: `${f.duration}s`,
            "--sway": `${f.sway}px`,
          }}
        ></div>
      ))}
    </div>
  );
}
