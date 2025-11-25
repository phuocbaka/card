import React, { useRef, useState } from "react";
import "./SlotMachine.css";
import Spinner from "./Spinner";

const colorPairs = [
  { en: "Red", vi: "Màu đỏ" },
  { en: "Blue", vi: "Màu xanh dương" },
  { en: "Green", vi: "Màu xanh lá" },
  { en: "Yellow", vi: "Màu vàng" },
  { en: "Orange", vi: "Màu cam" },
  { en: "Purple", vi: "Màu tím" },
  { en: "Pink", vi: "Màu hồng" },
  { en: "Black", vi: "Màu đen" },
  { en: "White", vi: "Màu trắng" },
  { en: "Brown", vi: "Màu nâu" },
  { en: "Gray", vi: "Màu xám" },
  { en: "Cyan", vi: "Màu lục lam" },
  { en: "Magenta", vi: "Màu đỏ tím" },
  { en: "Beige", vi: "Màu be" },
  { en: "Khaki", vi: "Màu kaki" },
  { en: "Maroon", vi: "Màu nâu đỏ" },
  { en: "Navy", vi: "Màu xanh navy" },
  { en: "Olive", vi: "Màu ô-liu" },
  { en: "Teal", vi: "Màu xanh mòng két" },
  { en: "Ivory", vi: "Màu ngà" },
  { en: "Mint", vi: "Màu bạc hà" },
  { en: "Lavender", vi: "Màu oải hương" },
  { en: "Coral", vi: "Màu san hô" },
  { en: "Turquoise", vi: "Màu ngọc lam" },
  { en: "Silver", vi: "Màu bạc" },
  { en: "Gold", vi: "Màu vàng kim" },
  { en: "Bronze", vi: "Màu đồng" },
  { en: "Peach", vi: "Màu đào" },
  { en: "Pearl", vi: "Màu ngọc trai" },
  { en: "Charcoal", vi: "Màu than" },
  { en: "Crimson", vi: "Màu đỏ thắm" },
  { en: "Indigo", vi: "Màu chàm" },
  { en: "Azure", vi: "Màu xanh thiên thanh" },
  { en: "Lilac", vi: "Màu tử đinh hương" },
  { en: "Tan", vi: "Màu vàng nâu" },
  { en: "Ruby", vi: "Màu đỏ ruby" },
  { en: "Sapphire", vi: "Màu xanh sapphire" },
  { en: "Emerald", vi: "Màu xanh ngọc lục bảo" },
  { en: "Amethyst", vi: "Màu tím thạch anh" },
  { en: "Rose", vi: "Màu hoa hồng" },
  { en: "Burgundy", vi: "Màu rượu vang" },
  { en: "Sand", vi: "Màu cát" },
  { en: "Chocolate", vi: "Màu socola" },
  { en: "Lime", vi: "Màu xanh chanh" },
  { en: "Cream", vi: "Màu kem" },
  { en: "Plum", vi: "Màu mận" },
  { en: "Mustard", vi: "Màu vàng mù tạt" },
  { en: "Sky Blue", vi: "Màu xanh da trời" },
  { en: "Forest Green", vi: "Màu xanh rừng" },
];

// Spinner items gồm EN + VI để spin
const spinnerItems = colorPairs.flatMap(c => [
  { text: c.en },
  { text: c.vi }
]);

function generateReels() {
  // Tạo 50 EN và 50 VI
  const enReels = colorPairs.map(c => ({ id: c.en, text: c.en, lang: "EN" }));
  const viReels = colorPairs.map(c => ({ id: c.en, text: c.vi, lang: "VI" }));

  // Kết hợp 100 reels
  const reels = [...enReels, ...viReels];

  // Shuffle để EN/VI xáo trộn
  for (let i = reels.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [reels[i], reels[j]] = [reels[j], reels[i]];
  }

  return reels;
}

export default function SlotMachine() {
  const [reels, setReels] = useState(generateReels());
  const [selected, setSelected] = useState([]);
  const [hidden, setHidden] = useState([]);
  const reelRefs = useRef([]);

  if (reelRefs.current.length === 0) {
    reelRefs.current = Array.from({ length: 100 }, () => React.createRef());
  }

  const startSpin = () => {
    const newReels = generateReels();
    setReels(newReels);
    setHidden([]);
    setSelected([]);

    setTimeout(() => {
      newReels.forEach((item, i) => {
        const ref = reelRefs.current[i];
        if (!ref.current) return;
        ref.current.reset();
        const idx = spinnerItems.findIndex(x => x.text === item.text);
        ref.current.spinTo(idx);
      });
    }, 0);
  };

  const handleClick = (i) => {
    if (hidden.includes(i)) return;
    const sel = [...selected, { index: i, data: reels[i] }];
    setSelected(sel);

    if (sel.length === 2) {
      const [a, b] = sel;
      const idA = Math.floor(spinnerItems.findIndex(x => x.text === a.data.text) / 2);
      const idB = Math.floor(spinnerItems.findIndex(x => x.text === b.data.text) / 2);
      const langA = spinnerItems.findIndex(x => x.text === a.data.text) % 2 === 0 ? "EN" : "VI";
      const langB = spinnerItems.findIndex(x => x.text === b.data.text) % 2 === 0 ? "EN" : "VI";

      if (idA === idB && langA !== langB) {
        setHidden(prev => [...prev, a.index, b.index]);
      }
      setSelected([]);
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>🎰 Slot Machine — 100 Reel EN ↔ VI</h2>
      <button
        onClick={startSpin}
        style={{ padding: "10px 30px", fontSize: 18, marginBottom: 20 }}
      >
        START
      </button>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          width: 900,
          margin: "0 auto",
          gap: 10,
          justifyContent: "center",
        }}
      >
        {reels.map((item, i) => (
          <div
            key={`reel-${i}-${item.text}`}
            onClick={() => handleClick(i)}
            style={{ opacity: hidden.includes(i) ? 0.3 : 1, cursor: "pointer" }}
          >
            <Spinner ref={reelRefs.current[i]} items={spinnerItems} textField="text" />
          </div>
        ))}
      </div>
      <div style={{ marginTop: 20 }}>
        🔢 Còn lại: {100 - hidden.length} / 100
      </div>
    </div>
  );
}
