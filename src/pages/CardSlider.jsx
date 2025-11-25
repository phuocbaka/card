import React, { useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import "./CardSlider.css";

const cards = [
  { id: 1, title: "3D printing", icon: "📦", color: "#FEE4CB" },
  { id: 2, title: "Robotic fish", icon: "🐟", color: "#FFD59E" },
  { id: 3, title: "Robot", icon: "🤖", color: "#C5F7E7" },
  { id: 4, title: "Translation", icon: "🈯", color: "#D6C7FE" },
  { id: 5, title: "Face recognition", icon: "😊", color: "#FFE49B" },
];

function Detail() {
  const { name } = useParams(); // Lấy tham số 'name' từ URL
  const { state } = useLocation();

  const [index, setIndex] = useState(0);
  const [clickStep, setClickStep] = useState(1); // 1 → flip, 2 → flip back + next
  const [isFlipped, setIsFlipped] = useState(false); // trạng thái flip card trung tâm

  const next = () => setIndex((prev) => (prev === cards.length - 1 ? 0 : prev + 1));

  const handleCenterClick = () => {
    if (clickStep === 1) {
      setIsFlipped(true); // Lần 1: lật card
      setClickStep(2);
    } else if (clickStep === 2) {
      setIsFlipped(false); // Lần 2: lật ngược
      next(); // đồng thời next card
      setClickStep(1); // reset bước
    }
  };

  return (
    <div className="detail-container CardSlider">
      <h1 className="detail-title-top">Detail of: {name}</h1> {/* Hiển thị name từ URL param */}

      <div className="coverflow-wrapper">
        {cards.map((card, i) => {
          const offset = i - index;

          return (
            <motion.div
              key={card.id}
              className="cover-card"
              onClick={() => {
                if (offset === 0) handleCenterClick(); // card trung tâm
                else next(); // card bên → next
              }}
              animate={{
                scale: offset === 0 ? 1.25 : 0.8,
                x: offset * 260,
                rotateY: offset === 0 ? (isFlipped ? 180 : 0) : offset * -35,
                opacity: Math.abs(offset) > 2 ? 0 : 1,
                filter: offset === 0 ? "brightness(1)" : "brightness(0.55)",
                zIndex: 20 - Math.abs(offset),
              }}
              transition={{ type: "spring", stiffness: 150, damping: 18 }}
              style={{ background: card.color }}
            >
              <div className="flip-inner">
                <div className="flip-front">
                  <div className="cover-icon">{card.icon}</div>
                  <h3>{card.title}</h3>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                </div>

                <div className="flip-back">
                  <h3>Back Side</h3>
                  <p>This is the back of the card.</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default Detail;