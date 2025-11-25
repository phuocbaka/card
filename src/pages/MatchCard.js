import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./MatchCard.css";

// 25 cặp từ về màu sắc (tiếng Anh và tiếng Việt)
const colors = [
  { en: "Red", vi: "Đỏ" },
  { en: "Green", vi: "Xanh lá" },
  { en: "Blue", vi: "Xanh dương" },
  { en: "Yellow", vi: "Vàng" },
  { en: "Orange", vi: "Cam" },
  { en: "Pink", vi: "Hồng" },
  { en: "Purple", vi: "Tím" },
  { en: "White", vi: "Trắng" },
  { en: "Black", vi: "Đen" },
  { en: "Gray", vi: "Xám" },
  { en: "Brown", vi: "Nâu" },
  { en: "Cyan", vi: "Lục lam" },
  { en: "Magenta", vi: "Hồng đậm" },
  { en: "Violet", vi: "Tím nhạt" },
  { en: "Indigo", vi: "Chàm" },
  { en: "Gold", vi: "Vàng kim" },
  { en: "Silver", vi: "Bạc" },
  { en: "Turquoise", vi: "Ngọc lam" },
  { en: "Teal", vi: "Lục biển" },
  { en: "Beige", vi: "Be" },
  { en: "Peach", vi: "Đào" },
  { en: "Mint", vi: "Bạc hà" },
  { en: "Lavender", vi: "Hoa oải hương" },
  { en: "Maroon", vi: "Đỏ gạch" },
  { en: "Olive", vi: "Ô liu" },
  { en: "Aquamarine", vi: "Lục bảo" },
  { en: "Chartreuse", vi: "Xanh lá vàng" },
  { en: "Crimson", vi: "Đỏ thẫm" },
  { en: "Coral", vi: "San hô" },
  { en: "Emerald", vi: "Ngọc lục bảo" },
  { en: "Ivory", vi: "Ngà voi" },
  { en: "LavenderBlush", vi: "Hồng oải hương nhạt" },
  { en: "Peacock", vi: "Phượng hoàng" },
  { en: "Plum", vi: "Mận" },
  { en: "SlateBlue", vi: "Xanh dương đá phiến" }
];

function App() {
  const [grouped, setGrouped] = useState(false);
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]); // lưu id thẻ đang lật
  const [matched, setMatched] = useState([]); // lưu id thẻ đã ghép trúng

  // Khởi tạo mảng thẻ và xáo trộn
  useEffect(() => {
    const newCards = [];
    colors.forEach((color, i) => {
      newCards.push({ id: i * 2, text: color.en, pairId: i, lang: "en" });
      newCards.push({ id: i * 2 + 1, text: color.vi, pairId: i, lang: "vi" });
    });
    setCards(newCards.sort(() => Math.random() - 0.5)); // Xáo trộn các thẻ
  }, []);

  // Xử lý click thẻ
  const handleClick = (card, e) => {
    e.preventDefault(); // Ngừng hành động mặc định của trình duyệt (chặn scroll)
    const scrollPos = window.scrollY; // Lưu lại vị trí scroll hiện tại

    if (flipped.includes(card.id) || matched.includes(card.id)) return;

    const newFlipped = [...flipped, card.id];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      const [firstId, secondId] = newFlipped;
      const firstCard = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);

      if (firstCard.pairId === secondCard.pairId && firstCard.lang !== secondCard.lang) {
        setTimeout(() => {
          setMatched(prev => [...prev, firstId, secondId]);
          setFlipped([]);
          // Trả lại vị trí cũ của scroll sau khi ghép thẻ thành công
          window.scrollTo(0, scrollPos); 
        }, 500); // delay để animation dễ nhìn
      } else {
        setTimeout(() => setFlipped([]), 800);
        // Trả lại vị trí cũ của scroll sau khi lật lại thẻ
        window.scrollTo(0, scrollPos);
      }
    }
  };

  const stopScroll = () => {
    // Ngừng ảnh hưởng scroll đến phần tử đang tương tác
    const scrollPos = window.scrollY; // Lưu vị trí scroll trước khi thao tác
    setTimeout(() => window.scrollTo(0, scrollPos), 10); // Trả lại vị trí scroll sau khi thao tác hoàn tất
  };

  const handleToggle = () => setGrouped(!grouped);

  return (
    <div className="App">
      <h2>Game Memory: 25 Cặp Màu Sắc</h2>
      <button onClick={handleToggle}>
        {grouped ? "Phân tán thẻ" : "Gom thẻ lại"}
      </button>

      <AnimatePresence>
        {cards.map((card, index) => {
          if (matched.includes(card.id)) return null; // Thẻ đã ghép mất đi

          const isFlipped = flipped.includes(card.id) || grouped;

          // Khi gom lại (grouped = true), thẻ sẽ xếp chồng và lệch một chút
          const stackX = (index % 2) * 10;  // Lệch theo X (so le)
          const stackY = Math.floor(index / 2) * 1;  // Lệch theo Y
          const stackRotate = index * 2;  // Xoay nhẹ các thẻ

          // Khi phân tán (grouped = false), thẻ trở lại grid layout
          const gridX = (index % 10) * 120 - 540; // Grid layout (X)
          const gridY = Math.floor(index / 10) * 140 - 280; // Grid layout (Y)

          return (
            <motion.div
              key={card.id}
              className="card"
              onClick={(e) => {
                stopScroll(); // Ngừng ảnh hưởng scroll khi bấm vào thẻ
                handleClick(card, e); // Xử lý click thẻ
              }}
              layout
              animate={{
                x: grouped ? stackX : gridX,
                y: grouped ? stackY : gridY,
                rotate: grouped ? stackRotate : 0,
                scale: grouped ? 1.5 : 1,
              }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              {isFlipped ? card.text : "❓"}
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

export default App;
