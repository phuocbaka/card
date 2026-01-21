import React, { useState, useEffect, useRef } from "react";
import "./JapaneseQuiz.css";
import Boom from "../components/Boom";
import GameOver from "../components/GameOver";
import Header from "../components/Header";
import Fireworks from "../components/Fireworks";
import CharacterEffect from "../components/CharacterEffect";
import Lottie from "lottie-react";
import explosionAnim from "../assets/explosion.json";
import tickSound from "../assets/tick.mp3";
import successSound from "../assets/success.mp3";

const TIME_LIMIT = 10;

export default function JapaneseQuiz() {
  const questions = [
    { japanese: "はじめまして。", options: ["Rất hân hạnh", "Xin lỗi", "Cảm ơn","Nhật Bản"], correct: 0 },
    { japanese: "おはようございます.", options: ["Chào buổi sáng", "Chào buổi tối", "Tạm biệt","Nhật Bản"], correct: 0 },
    { japanese: "ありがとう.", options: ["Cảm ơn", "Xin lỗi", "Vâng","Nhật Bản"], correct: 0 },
    { japanese: "日本", options: ["Nhật Bản","Cảm ơn", "Xin lỗi", "Vâng"], correct: 0 },
  ];

  const resultImages = { win: require("../assets/seiko.png") };

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);

  const [isRunning, setIsRunning] = useState(false);
  const [canReset, setCanReset] = useState(false);

  const [showBoom, setShowBoom] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [win, setWin] = useState(false);

  const [showResult, setShowResult] = useState(false);
  const [resultClosed, setResultClosed] = useState(false);

  const [fireTrigger, setFireTrigger] = useState(0);
  const [showFireworks, setShowFireworks] = useState(false);   // 🔥 bật/tắt pháo hoa

  const [open, setOpen] = useState(false);
  const [showFire, setShowFire] = useState(true);
  const [boomStarted, setBoomStarted] = useState(false);

  const boomRef = useRef(null);
  const question = questions[index];

  /* TIMER */
  useEffect(() => {
    if (!isRunning || gameOver || showBoom || win) return;

    if (timeLeft === 0) {
      const boomSound = new Audio(successSound);
      boomSound.volume = 0.6;
      boomSound.play().catch(() => {});
      setIsRunning(false);
      setCanReset(true);
      setShowBoom(true);
      return;
    }

    const t = setTimeout(() => setTimeLeft(t => t - 1), 1000);

    if (timeLeft <= 7 && !boomStarted) {
      boomRef.current?.play();
      setBoomStarted(true);
    }

    new Audio(tickSound).play().catch(() => {});
    return () => clearTimeout(t);
  }, [timeLeft, isRunning, gameOver, showBoom, win, boomStarted]);

  /* WRONG */
  const triggerBoom = () => {
    if (!isRunning) return;

    boomRef.current?.stop();
    boomRef.current?.goToAndStop(0, true);

    const a = new Audio(successSound);
    a.volume = 0.6;
    a.play().catch(() => {});

    setIsRunning(false);
    setCanReset(true);
    setShowBoom(true);
    setShowFire(false);
  };

  /* CORRECT */
  const handleCorrect = () => {
    if (!isRunning) return;

    const newScore = score + 1;
    setScore(newScore);
    setTimeLeft(TIME_LIMIT);
    setBoomStarted(false);
    boomRef.current?.stop();

    if (newScore === questions.length) setWin(true);
    else setIndex(i => i + 1);
  };

  /* WIN RESULT */
  useEffect(() => {
    if (!win) return;

    setFireTrigger(t => t + 1);
    setShowFireworks(true);     // 🔥 bật pháo hoa
    setShowResult(true);
    setResultClosed(false);
    setIsRunning(false);
    setCanReset(true);
  }, [win]);

  /* GAME CONTROL */
  const startGame = () => {
    setIsRunning(true);
    setCanReset(false);
    setShowBoom(false);
    setGameOver(false);
    setShowFire(true);
    setTimeLeft(TIME_LIMIT);
    setBoomStarted(false);
    boomRef.current?.stop();
  };

  const resetGame = () => {
    setIndex(0);
    setScore(0);
    setTimeLeft(TIME_LIMIT);
    setShowBoom(false);
    setGameOver(false);
    setWin(false);
    setShowResult(false);
    setResultClosed(false);
    setShowFireworks(false);   // 🔥 reset pháo hoa
    setIsRunning(false);
    setCanReset(false);
    setShowFire(true);
    setBoomStarted(false);

    boomRef.current?.stop();
  };

  /* AUTO HIDE FIRE */
  useEffect(() => {
    if (!boomRef.current?.animationItem) return;

    const anim = boomRef.current.animationItem;
    const handleDone = () => setShowFire(false);

    try {
      anim.addEventListener("complete", handleDone);
    } catch {
      anim.onComplete = handleDone;
    }

    return () => {
      try {
        anim.removeEventListener("complete", handleDone);
      } catch {}
    };
  }, []);

  return (
    <div className="Quiz-App">
      <Header open={open} setOpen={setOpen} />

      <div className="quiz-controls">
        <button className="quiz-start-btn" onClick={startGame} disabled={isRunning || canReset}>
          Start
        </button>

        <button className="quiz-reset-btn" onClick={resetGame} disabled={!canReset}>
          Reset
        </button>
      </div>

      {!gameOver && !showBoom && !win && (
        <div className="quiz-container">
          <div className="top-row">
            <p className="Quiz-timer">{timeLeft}s</p>
          </div>

          <div className="question">
            <p className="jp">{question.japanese}</p>
          </div>

          <div className="options">
            {question.options.map((opt, i) => (
              <button
                key={i}
                className="option-btn"
                disabled={!isRunning}
                onClick={() =>
                  i === question.correct ? handleCorrect() : triggerBoom()
                }
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {showFire && !showBoom && !gameOver && !win && (
        <div className="explosion-container">
          <Lottie
            lottieRef={boomRef}
            animationData={explosionAnim}
            loop={false}
            autoplay={false}
          />
        </div>
      )}

      {showBoom && (
        <Boom
          onFinish={() => {
            setShowBoom(false);
            setGameOver(true);
          }}
        />
      )}

      {gameOver && <GameOver score={score} onRestart={resetGame} />}

      {showResult && !resultClosed && (
        <>
          <button
            className="close-btn"
            onClick={() => {
              setResultClosed(true);
              setShowResult(false);
              setShowFireworks(false);   // 🔥 tắt pháo hoa khi bấm X
            }}
          >
            ✖
          </button>

          <div className="overlay">
            <div className="result-box">
              <CharacterEffect image={resultImages.win} />
            </div>
          </div>
        </>
      )}

      {showFireworks && <Fireworks trigger={fireTrigger} />}
    </div>
  );
}
