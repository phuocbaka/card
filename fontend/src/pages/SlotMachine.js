// src/components/SlotMachine.js
import React, { useRef, useState, useMemo, useEffect } from "react";
import "./SlotMachine.css";
import Spinner from "../components/Spinner";
import Fireworks from "../components/Fireworks";
import CharacterEffect from "../components/CharacterEffect";
import Header from "../components/Header";
import { motion, AnimatePresence } from "framer-motion";
import Explosion from "../components/Explosion";

const resultImages = {
  a: require("../assets/sitbai.png"),
  b: require("../assets/ikagen.png"),
  c: require("../assets/ganbari.png"),
  d: require("../assets/sukosi.png"),
  e: require("../assets/sugoi.png"),
  v: require("../assets/seiko.png"),
};

const beepSound = require("../assets/tick.mp3");
const pointSound = require("../assets/ding.mp3");

const allEN = [
  { key: "3D printing", text: "3D printing" },
  { key: "Robotic fish", text: "Robotic fish" },
  { key: "Cactus", text: "Cactus" },
  { key: "Translation", text: "Translation" },
  { key: "Laptop", text: "Laptop" },
  { key: "Camera", text: "Camera" },
  { key: "Phone", text: "Phone" },
  { key: "TV", text: "TV" },
  { key: "Headphones", text: "Headphones" },
  { key: "Watch", text: "Watch" },
  { key: "Air conditioner", text: "Air conditioner" },
  { key: "Refrigerator", text: "Refrigerator" },
  { key: "Microwave", text: "Microwave" },
  { key: "Electric fan", text: "Electric fan" },
  { key: "Motorbike", text: "Motorbike" },
  { key: "Car", text: "Car" },
  { key: "Bicycle", text: "Bicycle" },
  { key: "Desk", text: "Desk" },
  { key: "Chair", text: "Chair" },
  { key: "Backpack", text: "Backpack" },
];

const allVI = [
  { key: "3D printing", text: "In 3D" },
  { key: "Robotic fish", text: "Cá robot" },
  { key: "Cactus", text: "Xương rồng" },
  { key: "Translation", text: "Dịch thuật" },
  { key: "Laptop", text: "Máy tính xách tay" },
  { key: "Camera", text: "Máy ảnh" },
  { key: "Phone", text: "Điện thoại" },
  { key: "TV", text: "Tivi" },
  { key: "Headphones", text: "Tai nghe" },
  { key: "Watch", text: "Đồng hồ" },
  { key: "Air conditioner", text: "Máy lạnh" },
  { key: "Refrigerator", text: "Tủ lạnh" },
  { key: "Microwave", text: "Lò vi sóng" },
  { key: "Electric fan", text: "Quạt điện" },
  { key: "Motorbike", text: "Xe máy" },
  { key: "Car", text: "Xe hơi" },
  { key: "Bicycle", text: "Xe đạp" },
  { key: "Desk", text: "Cái bàn" },
  { key: "Chair", text: "Cái ghế" },
  { key: "Backpack", text: "Ba lô" },
];

function generateReels() {
  const result = [];
  for (let i = 0; i < allEN.length; i++) {
    result.push({ lang: "en", key: allEN[i].key });
    result.push({ lang: "vi", key: allEN[i].key });
  }
  return result.sort(() => Math.random() - 0.5);
}

export default function SlotMachine() {
  const totalPairs = allEN.length;

  const [reels, setReels] = useState(generateReels());
  const [hidden, setHidden] = useState([]);
  const [selected, setSelected] = useState(null);
  const [finalItems, setFinalItems] = useState(Array(20).fill({}));

  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [invalidKeys, setInvalidKeys] = useState(new Set());
  const [explosions, setExplosions] = useState([]);

  // Spinner refs
  const reelRefs = useRef([]);
  if (reelRefs.current.length !== reels.length) {
    reelRefs.current = reels.map(() => React.createRef());
  }

  // DOM refs for explosion ⭐ IMPORTANT
  const reelDomRefs = useRef([]);
  if (reelDomRefs.current.length !== reels.length) {
    reelDomRefs.current = reels.map(() => React.createRef());
  }

  const animationItemsEN = useMemo(() => allEN.map(x => ({ text: x.text })), []);
  const animationItemsVI = useMemo(() => allVI.map(x => ({ text: x.text })), []);

  const [fireworkTrigger, setFireworkTrigger] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [resultImage, setResultImage] = useState(null);
  const [floatPoints, setFloatPoints] = useState([]);

  const START_SECONDS = 60;
  const [timeLeft, setTimeLeft] = useState(START_SECONDS);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    if (timeLeft <= 0) {
      setIsRunning(false);
      setIsFinished(true);
      onTimeFinish();
      return;
    }

    const t = setTimeout(() => setTimeLeft(t => t - 1), 1000);
    const audio = new Audio(beepSound);
    audio.volume = timeLeft <= 3 ? 1 : 0.6;
    audio.play().catch(() => {});
    return () => clearTimeout(t);
  }, [timeLeft, isRunning]);

  const onTimeFinish = () => {
    const percent = Math.floor((correctCount / totalPairs) * 100);
    if (percent <= 10) setResultImage("a");
    else if (percent <= 20) setResultImage("b");
    else if (percent <= 30) setResultImage("c");
    else if (percent <= 50) setResultImage("d");
    else if (percent <= 80) setResultImage("e");
    else setResultImage("v");
    setShowResult(true);
  };

  const handleStart = () => {
    setIsFinished(false);
    startSpin();
  };

  const startSpin = () => {
    setShowResult(false);
    setResultImage(null);
    setInvalidKeys(new Set());
    setCorrectCount(0);
    setWrongCount(0);
    setHidden([]);
    setSelected(null);

    const newReels = generateReels();
    setReels(newReels);

    let poolEN = [...allEN];
    let poolVI = [...allVI];
    const items = [];

    newReels.forEach((r, idx) => {
      const ref = reelRefs.current[idx];
      const animationList = r.lang === "en" ? animationItemsEN : animationItemsVI;
      const pool = r.lang === "en" ? poolEN : poolVI;
      const finalItem = pool[Math.floor(Math.random() * pool.length)];

      if (r.lang === "en") poolEN = poolEN.filter(x => x.text !== finalItem.text);
      else poolVI = poolVI.filter(x => x.text !== finalItem.text);

      items.push({ key: finalItem.key, lang: r.lang, text: finalItem.text });

      if (ref.current?.reset && ref.current?.spinTo) {
        ref.current.reset();
        setTimeout(() => {
          ref.current.spinTo(
            animationList.findIndex(x => x.text === finalItem.text),
            animationList.length
          );
        }, idx * 80);
      }
    });

    setFinalItems(items);
    setTimeLeft(START_SECONDS);
    setIsRunning(true);
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsFinished(false);
    setShowResult(false);
    setResultImage(null);
    setTimeLeft(START_SECONDS);
    setCorrectCount(0);
    setWrongCount(0);
    setHidden([]);
    setSelected(null);
    setInvalidKeys(new Set());
    setFinalItems(Array(20).fill({}));
    setFloatPoints([]);
  };

  // ⭐ FIXED explosion here
  const triggerExplosionAt = (index) => {
    const el = reelDomRefs.current[index]?.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    setExplosions(prev => [
      ...prev,
      {
        id: Date.now(),
        color: "green",
        origin: { x: centerX, y: centerY }
      }
    ]);

    setTimeout(() => {
      setExplosions(prev => prev.slice(1));
    }, 3000);
  };

  const handleClick = (i) => {
    if (!isRunning || isFinished) return;
    if (hidden.includes(i)) return;

    if (selected === null) {
      setSelected(i);
      return;
    }

    const first = finalItems[selected];
    const second = finalItems[i];
    if (!first || !second) {
      setSelected(null);
      return;
    }

    if (first.key === second.key && first.lang !== second.lang) {
      triggerExplosionAt(selected);
      triggerExplosionAt(i);

      setCorrectCount(prev => {
        const next = prev + 1;

        if (next === totalPairs) {
          setFireworkTrigger(p => p + 1);
          setIsRunning(false);
          setIsFinished(true);
          onTimeFinish();
        }

        return next;
      });

      setHidden(prev => [...prev, selected, i]);

      const id = Date.now();
      setFloatPoints(prev => [...prev, { id }]);
      setTimeout(() => setFloatPoints(prev => prev.filter(p => p.id !== id)), 900);

      const audio = new Audio(pointSound);
      audio.volume = 1;
      audio.play().catch(() => {});
    } else {
      setWrongCount(prev => prev + 1);
      setInvalidKeys(prev => new Set(prev).add(first.key).add(second.key));
    }

    setSelected(null);
  };

  const chunkReels = (arr, size) => {
    const res = [];
    for (let i = 0; i < arr.length; i += size) res.push(arr.slice(i, i + size));
    return res;
  };

  const perRow = 5;
  const rows = chunkReels(reels, perRow);

  return (
    <div className="slot-app">
      <Header open={open} setOpen={setOpen} />

      <div className="control-panel">
        <div className="time-display">Thời gian: {timeLeft}s</div>

        <div className="btn-group">
          <button className="start" onClick={handleStart} disabled={isRunning || isFinished}>Bắt đầu</button>
          <button className="reset" onClick={handleReset} disabled={!isFinished}>Chơi lại</button>
        </div>
      </div>

      {showResult && resultImage && (
        <div className="result-overlay">
          <button className="result-close" onClick={() => setShowResult(false)}>✖</button>

          <div className="result-score-center">
            <p className="result-title">Tổng Điểm</p>
            <p className="result-value">{correctCount}</p>
          </div>

          <div className="result-character">
            <CharacterEffect image={resultImages[resultImage]} />
          </div>
        </div>
      )}

      {explosions.map(ex => (
        <Explosion key={ex.id} color={ex.color} origin={ex.origin} />
      ))}

      {!isFinished && (
        <>
          {rows.map((row, rowIndex) => (
            <div key={rowIndex} className="reel-row">
              {row.map((r, i) => {
                const idx = rowIndex * perRow + i;
                const isHidden = hidden.includes(idx);
                const animationItems = r.lang === "en" ? animationItemsEN : animationItemsVI;

                return (
                  <div
                    key={idx}
                    className="reel-container"
                    ref={reelDomRefs.current[idx]}
                    onClick={() => handleClick(idx)}
                    style={{
                      opacity: isHidden ? 0 : 1,
                      cursor: (!isRunning || isFinished) ? "not-allowed" : "pointer",
                      pointerEvents: isHidden ? "none" : "auto",
                    }}
                  >
                    <div className={`reel-inner ${selected === idx ? "selected" : ""}`}>
                      <Spinner ref={reelRefs.current[idx]} items={animationItems} />
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </>
      )}

      <AnimatePresence>
        {floatPoints.map(p => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 20, scale: 0.6 }}
            animate={{ opacity: 1, y: -70, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="float-plus"
          >
            +1
          </motion.div>
        ))}
      </AnimatePresence>

      <Fireworks trigger={fireworkTrigger} />
    </div>
  );
}
