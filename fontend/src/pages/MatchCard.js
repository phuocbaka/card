import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./MatchCard.css";
import Fireworks from '../components/Fireworks';
import CharacterEffect from "../components/CharacterEffect";
import Header from "../components/Header";
import Explosion from "../components/Explosion";

const beepSound = require("../assets/tick.mp3");
const pointSound = require("../assets/ding.mp3");

const colors = [
  { jp: "赤", vi: "Đỏ" },          // Aka
  { jp: "緑", vi: "Xanh lá" },      // Midori
  { jp: "青", vi: "Xanh dương" },  // Ao
  { jp: "黄色", vi: "Vàng" },      // Kiiro
  { jp: "橙色", vi: "Cam" },       // Daidaiiro (Orange)
  { jp: "ピンク", vi: "Hồng" },     // Pinku
  { jp: "茶色", vi: "Nâu" },       // Chairo
  { jp: "黒", vi: "Đen" },         // Kuro
  { jp: "白", vi: "Trắng" },       // Shiro
  { jp: "灰色", vi: "Xám" }        // Haiiro
];
const resultImages = {
  a: require("../assets/sitbai.png"),
  b: require("../assets/ikagen.png"),
  c: require("../assets/ganbari.png"),
  d: require("../assets/sukosi.png"),
  e: require("../assets/sugoi.png"),
  v: require("../assets/seiko.png"),
};

function App() {
  const [grouped, setGrouped] = useState(true); // lúc đầu gom
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [fireTrigger, setFireTrigger] = useState(0);

  const [showResult, setShowResult] = useState(false);
  const [resultImage, setResultImage] = useState(null);
  const [resultClosed, setResultClosed] = useState(false);

  const START_SECONDS = 20;
  const totalPairs = colors.length;

  const [timeLeft, setTimeLeft] = useState(START_SECONDS);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);

  const [floatPoints, setFloatPoints] = useState([]);
  const [open, setOpen] = useState(false);

  const [explosions, setExplosions] = useState([]);
  const cardRefs = useRef({});

  // Phase: init | ready | running | finished
  const [phase, setPhase] = useState("init");

  // Reset button chỉ dùng 1 lần sau hết giờ
  const [resetUsed, setResetUsed] = useState(false);

  // ================= INIT =================
  useEffect(() => {
    shuffleCardsInit();
    setPhase("init");
  }, []);

  const shuffleCardsInit = () => {
    const newCards = [];
    colors.forEach((color, i) => {
      newCards.push({ id: i * 2, text: color.jp, pairId: i, lang: "jp" });
      newCards.push({ id: i * 2 + 1, text: color.vi, pairId: i, lang: "vi" });
    });
    setCards(newCards.sort(() => Math.random() - 0.5));
  };

  const shuffleCards = () => {
    const newCards = [];
    colors.forEach((color, i) => {
      newCards.push({ id: i * 2, text: color.jp, pairId: i, lang: "jp" });
      newCards.push({ id: i * 2 + 1, text: color.vi, pairId: i, lang: "vi" });
    });
    return newCards.sort(() => Math.random() - 0.5);
  };

  // ================= TIMER =================
  useEffect(() => {
    if (!isRunning || isFinished) return;

    if (timeLeft === 0) {
      setIsRunning(false);
      setIsFinished(true);
      setPhase("finished");
      setResetUsed(false); // Reset enable 1 lần
      onTimeFinish();
      return;
    }

    const timer = setTimeout(() => setTimeLeft(t => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [isRunning, timeLeft, isFinished]);

  // Beep
  useEffect(() => {
    if (!isRunning || isFinished) return;
    if (timeLeft <= 0) return;

    const audio = new Audio(beepSound);
    audio.volume = timeLeft <= 3 ? 1 : 0.6;
    audio.play().catch(() => {});
  }, [timeLeft, isRunning, isFinished]);

  // ================= RESULT =================
  const onTimeFinish = () => {
    if (resultClosed) return;
    const percent = Math.floor((correctCount / totalPairs) * 100);

    if (percent <= 10) setResultImage("a");
    else if (percent <= 20) setResultImage("b");
    else if (percent <= 30) setResultImage("c");
    else if (percent <= 50) setResultImage("d");
    else if (percent <= 80) setResultImage("e");
    else setResultImage("v");

    setShowResult(true);
  };

  const handleCloseResult = () => {
    setShowResult(false);
    setResultClosed(true);
  };

  // ================= START =================
  const handleStart = () => {
    if (phase !== "ready") return;

    setCorrectCount(0);
    setWrongCount(0);
    setShowResult(false);
    setResultImage(null);
    setResultClosed(false);

    setIsRunning(true);
    setIsFinished(false);
    setPhase("running");
    setTimeLeft(START_SECONDS);
  };

  // ================= RESET =================
  const handleReset = () => {
    if (resetUsed) return; // chỉ bấm 1 lần

    setResetUsed(true); // đã bấm reset
    setIsRunning(false);
    setIsFinished(false);
    setShowResult(false);
    setResultImage(null);
    setResultClosed(false);
    setTimeLeft(START_SECONDS);
    setCorrectCount(0);
    setWrongCount(0);
    setCards(shuffleCards());
    setFlipped([]);
    setMatched([]);
    setGrouped(true); // gom lại
    setPhase("init"); // về trạng thái ban đầu
  };

  // ================= CLICK CARD =================
    const handleClick = (card) => {
      if (!isRunning) return;
      if (flipped.includes(card.id) || matched.includes(card.id)) return;
      
      // ✅ Chỉ cho lật khi chưa lật 2 thẻ
      if (flipped.length >= 2) return;

      const newFlipped = [...flipped, card.id];
      setFlipped(newFlipped);

      if (newFlipped.length === 2) {
        const [fId, sId] = newFlipped;
        const first = cards.find(c => c.id === fId);
        const second = cards.find(c => c.id === sId);

        if (first.pairId === second.pairId && first.lang !== second.lang) {
          setTimeout(() => {
            setMatched(prev => [...prev, fId, sId]);
            setFlipped([]);

            const explode = (id) => {
              const rect = cardRefs.current[id].getBoundingClientRect();
              setExplosions(prev => [
                ...prev,
                {
                  id: Date.now() + Math.random(),
                  origin: { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 },
                  color: "#8a4300ff"
                }
              ]);
            };

            explode(fId);
            explode(sId);

            setTimeout(() => setExplosions(prev => prev.slice(2)), 2200);

            const id = Date.now();
            setFloatPoints(prev => [...prev, { id }]);
            setTimeout(() => setFloatPoints(prev => prev.filter(p => p.id !== id)), 900);
            // 🔊 Play point sound
            const audio = new Audio(pointSound);
            audio.volume = 1;
            audio.play().catch(() => {});
            setCorrectCount(c => c + 1);
          }, 450);
        } else {
          setTimeout(() => {
            setFlipped([]);
            setWrongCount(w => w + 1);
          }, 700);
        }
      }
    };


  // ================= TOGGLE GROUP =================
  const toggleGroup = () => {
    if (phase === "running" || phase === "finished") return;

    if (grouped) {
      setCards(shuffleCards());
      setPhase("ready"); // bật Start
    }

    setGrouped(g => !g);
  };

  useEffect(() => {
    if (matched.length === totalPairs * 2) setFireTrigger(t => t + 1);
  }, [matched]);

  // ================= RENDER =================
  return (
    <div className="Match-App">
      <Header open={open} setOpen={setOpen} />

      <h2>Game Memory: 25 Cặp Màu Sắc</h2>

      <div className="timer">Thời gian chơi: {timeLeft}s</div>

      <div className="button-row">
        <button
          onClick={toggleGroup}
          disabled={phase === "running" || phase === "finished"}
        >
          {grouped ? "Phân tán thẻ" : "Gom thẻ lại"}
        </button>

        <button
          onClick={handleStart}
          disabled={phase !== "ready"}
        >
          Start
        </button>

        <button
          onClick={handleReset}
          disabled={phase !== "finished" || resetUsed} // chỉ enable 1 lần sau hết giờ
        >
          Reset
        </button>
      </div>

      <div className={grouped ? "card-wrapper grouped" : "card-wrapper"}>
        <AnimatePresence>
          {cards.map((card, index) => {
            if (matched.includes(card.id)) return null;

            const isFlipped = flipped.includes(card.id) || grouped;

            return (
              <motion.div
                key={card.id}
                className="card"
                ref={el => cardRefs.current[card.id] = el}
                onClick={() => handleClick(card)}
                layout
                animate={
                  grouped
                    ? { rotate: index * 3, scale: 1.2 }
                    : { rotate: 0, scale: 1 }
                }
                transition={{ type: "spring", stiffness: 200, damping: 22 }}
              >
                {isFlipped ? card.text : "❓"}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {showResult && !resultClosed && (
        <>
          <button className="close-btn" onClick={handleCloseResult}>✖</button>
          <div className="overlay">
            <div className="score">
              <p>Tổng Điểm</p>
              <p>{correctCount}</p>
            </div>

            <div className="result-box">
              <CharacterEffect image={resultImages[resultImage]} />
            </div>
          </div>
        </>
      )}

      {explosions.map(ex => (
        <Explosion key={ex.id} color={ex.color} origin={ex.origin} />
      ))}

      <AnimatePresence>
        {floatPoints.map(p => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 20, scale: 0.6 }}
            animate={{ opacity: 1, y: -70, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            style={{
              position: "fixed",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              fontSize: "48px",
              fontWeight: "900",
              color: "yellow",
              textShadow: "0 0 12px red",
              pointerEvents: "none"
            }}
          >
            +1
          </motion.div>
        ))}
      </AnimatePresence>

      <Fireworks trigger={fireTrigger} />
    </div>
  );
}

export default App;
