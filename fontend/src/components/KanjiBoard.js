import { useEffect, useState, useMemo, useRef } from "react";
import "./KanjiBoard.css";
import Fireworks from "./Fireworks";
import CharacterEffect from "./CharacterEffect";
import Header from "../components/Header";
import Explosion from "../components/Explosion";
import { motion, AnimatePresence } from "framer-motion";
const pointSound = require("../assets/ding.mp3");

/* ===== DATA ===== */
const questions = [
  { question: "日本人", answer: "にほんじん" },
  { question: "日", answer: "ひ" },
  { question: "月", answer: "つき" },
  { question: "水", answer: "みず" },
  { question: "山", answer: "やま" }
];

/* ===== RESULT IMAGE ===== */
const resultImages = {
  win: require("../assets/seiko.png")
};

/* ===== OPTIONS ===== */
const TIME_OPTIONS = [10, 20, 30, 60];
const DROP_OPTIONS = [1, 2, 3, 4];

/* ===== CONFIG ===== */
const CARD_WIDTH = 80;
const CARD_HEIGHT = 40;

export default function KanjiGame() {
  const [started, setStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [open, setOpen] = useState(false);

  const [index, setIndex] = useState(0);
  const [fallingChars, setFallingChars] = useState([]);

  const [input, setInput] = useState("");
  const [score, setScore] = useState(0);

  const [totalTime, setTotalTime] = useState(20);
  const [timeLeft, setTimeLeft] = useState(20);
  const [dropCount, setDropCount] = useState(1);

  const [fireworkTrigger, setFireworkTrigger] = useState(0);

  const inputRef = useRef(null);
  const spawningRef = useRef(false);

  const [explosions, setExplosions] = useState([]);
  const [floatPoints, setFloatPoints] = useState([]);

  const cardRefs = useRef({});

  /* ===== PLAY AREA SIZE ===== */
  const playAreaRef = useRef(null);
  const playWidthRef = useRef(0);
  const playHeightRef = useRef(0);

  /* ===== FALL SPEED (DYNAMIC HEIGHT) ===== */
  const FALL_SPEED = useMemo(() => {
    if (!playHeightRef.current) return 2;
    const timePerKanji = totalTime / questions.length;
    return playHeightRef.current / (timePerKanji * 60);
  }, [totalTime]);

  /* ===== RANDOM LEFT ===== */
  const generateLeft = (used = []) => {
    let left;
    let safe = false;
    const maxWidth = playWidthRef.current - CARD_WIDTH;

    while (!safe) {
      left = Math.random() * maxWidth;
      safe = used.every(l => Math.abs(l - left) > CARD_WIDTH + 20);
    }
    return left;
  };

  /* ===== SPAWN ROUND ===== */
  const spawnRound = () => {
    const usedLefts = [];

    const chars = Array.from({ length: dropCount }).map((_, i) => {
      const left = generateLeft(usedLefts);
      usedLefts.push(left);

      return {
        id: `${Date.now()}-${i}`,
        questionIndex: (index + i) % questions.length,
        top: 0,
        left,
        speed: FALL_SPEED + Math.random() * 1.5,
        delay: Math.random() * 800
      };
    });

    chars.forEach(c => {
      setTimeout(() => {
        setFallingChars(prev => [...prev, c]);
        spawningRef.current = false;
      }, c.delay);
    });
  };

  /* ===== START GAME ===== */
  const startGame = () => {
    if (started) return;

    playWidthRef.current =
      playAreaRef.current?.clientWidth || window.innerWidth;

    playHeightRef.current =
      playAreaRef.current?.clientHeight || window.innerHeight;

    setStarted(true);
    setGameOver(false);
    setShowResult(false);
    setIndex(0);
    setScore(0);
    setInput("");
    setFallingChars([]);
    setTimeLeft(totalTime);

    setTimeout(() => inputRef.current?.focus(), 300);
  };

  /* ===== RESET ===== */
  const resetGame = () => {
    setStarted(false);
    setGameOver(false);
    setShowResult(false);
    setIndex(0);
    setScore(0);
    setInput("");
    setFallingChars([]);
    setTimeLeft(totalTime);
  };

  /* ===== FALLING ===== */
  useEffect(() => {
    if (!started || gameOver || showResult) return;

    const fall = setInterval(() => {
      setFallingChars(prev =>
        prev.map(c => ({ ...c, top: c.top + c.speed }))
      );
    }, 16);

    return () => clearInterval(fall);
  }, [started, gameOver, showResult]);

  /* ===== AUTO SPAWN ===== */
  useEffect(() => {
    if (!started || gameOver || showResult) return;
    if (spawningRef.current) return;

    if (fallingChars.length === 0 && timeLeft > 0) {
      spawningRef.current = true;
      spawnRound();
    }
  }, [fallingChars, timeLeft, started, gameOver, showResult]);

  /* ===== GAME OVER WHEN TOUCH BOTTOM ===== */
  useEffect(() => {
    if (!playHeightRef.current) return;

    if (
      fallingChars.some(
        c => c.top >= playHeightRef.current - CARD_HEIGHT
      )
    ) {
      setGameOver(true);
    }
  }, [fallingChars]);

  /* ===== TIMER ===== */
  useEffect(() => {
    if (!started || gameOver || showResult) return;
    if (timeLeft <= 0) return setGameOver(true);

    const t = setTimeout(() => setTimeLeft(v => v - 1), 1000);
    return () => clearTimeout(t);
  }, [started, timeLeft, gameOver, showResult]);

  /* ===== CHECK ANSWER ===== */
  const checkAnswer = () => {
    if (!fallingChars.length) return;
    const value = input.trim();
    if (!value) return;

    const matchedChar = fallingChars.find(
      c => questions[c.questionIndex]?.answer === value
    );

    if (!matchedChar) {
      setScore(s => s - 5);
      return;
    }

    setScore(s => s + 10);
    setInput("");

    new Audio(pointSound).play().catch(() => {});

    const el = cardRefs.current[matchedChar.id];
    if (el) {
      const rect = el.getBoundingClientRect();
      setExplosions(prev => [
        ...prev,
        {
          id: Date.now(),
          origin: {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2
          },
          color: "#a8a8a8"
        }
      ]);
      setTimeout(() => setExplosions(prev => prev.slice(1)), 2000);
    }

    setFallingChars(prev =>
      prev.filter(c => c.id !== matchedChar.id)
    );

    setIndex(i => {
      const next = i + 1;
      if (next >= questions.length) {
        setFireworkTrigger(t => t + 1);
        setShowResult(true);
      }
      return next;
    });
  };

  /* ===== RENDER ===== */
  return (
    <div className="container-kanji">
      <Header open={open} setOpen={setOpen} />

      <div className="play-content">
        <div className="play-area" ref={playAreaRef}>
          {started && (
            <div className="score-box">
              ⏱ {timeLeft}s | ⭐ {score}
            </div>
          )}

          {!started && !gameOver && !showResult && (
            <div className="play-controls">
              <div className="top-buttons">
                <button onClick={startGame}>Start</button>
                {false && <button onClick={resetGame}>Reset</button>}
              </div>

              <div className="time-select">
                <label>Time</label>
                <select
                  value={totalTime}
                  onChange={e => {
                    const v = Number(e.target.value);
                    setTotalTime(v);
                    setTimeLeft(v);
                  }}
                >
                  {TIME_OPTIONS.map(t => (
                    <option key={t} value={t}>{t}s</option>
                  ))}
                </select>
              </div>

              <div className="time-select">
                <label>Drop</label>
                <select
                  value={dropCount}
                  onChange={e => setDropCount(Number(e.target.value))}
                >
                  {DROP_OPTIONS.map(n => (
                    <option key={n} value={n}>{n} chữ</option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {fallingChars.map(c => (
            <div
              key={c.id}
              ref={el => (cardRefs.current[c.id] = el)}
              className="card-kanji"
              style={{ top: c.top, left: c.left }}
            >
              {questions[c.questionIndex]?.question}
            </div>
          ))}

          <div className="input-area">
            <input
              ref={inputRef}
              value={input}
              disabled={!started || gameOver || showResult}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && checkAnswer()}
            />
          </div>

          {gameOver && (
            <div className="gameover">
              <h2>GAME OVER</h2>
              <p>Điểm: {score}</p>
              <button onClick={resetGame}>Reset</button>
            </div>
          )}
        </div>
      </div>

      {explosions.map(ex => (
        <Explosion key={ex.id} origin={ex.origin} color={ex.color} />
      ))}

      <AnimatePresence>
        {floatPoints.map(p => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 20, scale: 0.6 }}
            animate={{ opacity: 1, y: -70, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
            style={{
              position: "fixed",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              fontSize: "42px",
              fontWeight: "900",
              color: "yellow",
              textShadow: "0 0 12px red",
              pointerEvents: "none",
              zIndex: 9999
            }}
          >
            +10
          </motion.div>
        ))}
      </AnimatePresence>

      {showResult && (
        <CharacterEffect image={resultImages.win} onClose={resetGame} />
      )}

      <Fireworks trigger={fireworkTrigger} />
    </div>
  );
}
