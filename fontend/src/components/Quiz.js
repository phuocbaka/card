import React, { useEffect, useState } from "react";
import Lottie from "lottie-react";
import explosionAnim from "../assets/explosion.json";
import tickSound from "../assets/tick.mp3";
import successSound from "../assets/success.mp3";

export default function Quiz({ question, onCorrect, onWrong }) {
  const START_TIME = 20;

  const [timeLeft, setTimeLeft] = useState(START_TIME);
  const [score, setScore] = useState(0);

  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  // ---------------- TIMER ----------------
  useEffect(() => {
    if (!isRunning) return;
    if (timeLeft <= 0) {
      setIsRunning(false);
      setIsFinished(true);
      return;
    }

    const t = setTimeout(() => setTimeLeft((t) => t - 1), 1000);

    const audio = new Audio(tickSound);
    audio.volume = 0.5;
    audio.play().catch(() => {});

    return () => clearTimeout(t);
  }, [timeLeft, isRunning]);

  // ---------------- BUTTON ACTION ----------------
  const handleStart = () => {
    setIsRunning(true);
    setIsFinished(false);
    setTimeLeft(START_TIME);
  };

  const handleReset = () => {
    setIsFinished(false);
    setScore(0);
    setTimeLeft(START_TIME);
  };

  const triggerBoom = () => {
    const audio = new Audio(successSound);
    audio.volume = 0.6;
    audio.play().catch(() => {});
    onWrong();
  };

  const handleAnswer = (i) => {
    if (!isRunning || isFinished) return;

    if (i === question.correct) {
      setScore((s) => s + 1);
      onCorrect();
    } else {
      triggerBoom();
    }
  };

  return (
    <div className="quiz-container">
      <h2>Quiz tiếng Nhật</h2>

      {/* ------ CONTROL PANEL ------ */}
      <div className="quiz-controls">
        <button
          className="quiz-start-btn"
          onClick={handleStart}
          disabled={isRunning || isFinished}
        >
          Start
        </button>

        <button
          className="quiz-reset-btn"
          onClick={handleReset}
          disabled={!isFinished}
        >
          Reset
        </button>
      </div>

      <div className="quiz-score">Điểm: {score}</div>

      <div className="question">
        <p className="jp">{question.japanese}</p>
        <p className="timer">⏰ {timeLeft}s</p>
      </div>

      <div className="options">
        {question.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleAnswer(i)}
            className="option-btn"
            disabled={!isRunning || isFinished}
          >
            {opt}
          </button>
        ))}
      </div>

      {/* 💥 Explosion */}
      <div className="explosion-container">
        <Lottie
          key={question.japanese}
          animationData={explosionAnim}
          loop
          style={{ width: 100, height: 100, margin: "20px auto" }}
        />
      </div>
    </div>
  );
}
