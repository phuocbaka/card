import React, { useState, useEffect, useRef } from "react";
import { quizBoard as originalBoard, bgQuestion } from "./QuizBoardValue";
import "./QuizBoard.css";
import Explosion from "./Explosion";
import Fireworks from "./Fireworks";
import Header from "../components/Header";


export default function QuizBoard() {
  /* ================= STATE ================= */
  const [board, setBoard] = useState([]);
  const [selectedCell, setSelectedCell] = useState(null);
  const [answeredCells, setAnsweredCells] = useState({});
  const [activeType, setActiveType] = useState(null);

  const [feedback, setFeedback] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const [bgUserAnswer, setBgUserAnswer] = useState("");
  const [bgAnswered, setBgAnswered] = useState(false);
  const [bgCorrectPopup, setBgCorrectPopup] = useState(false);
  const [bgAttempted, setBgAttempted] = useState(false);

  const [timeLeft, setTimeLeft] = useState(10);
  const [score, setScore] = useState(0);
  const [finalScore, setFinalScore] = useState(0);

  const [bgTimerStopped, setBgTimerStopped] = useState(false);
  const [cellTimerStopped, setCellTimerStopped] = useState(false);

  const [chargingCell, setChargingCell] = useState(null);
  const [crackCell, setCrackCell] = useState(null);
  const [destroyingCell, setDestroyingCell] = useState(null);

  const [explodingCells, setExplodingCells] = useState([]);
  const [explosionOrigins, setExplosionOrigins] = useState({});
  const [triggerBgExplosion, setTriggerBgExplosion] = useState(false);

  const [gameOver, setGameOver] = useState(false);
  const [canReset, setCanReset] = useState(false);
  const [showBackground, setShowBackground] = useState(false);

  const explosionColor = "#5c5c5cff";
  const [fireworkTrigger, setFireworkTrigger] = useState(0);

  const [open, setOpen] = useState(false);
  const [bgIndex, setBgIndex] = useState(0);
  

  /* ================= REF ================= */
  const timerRef = useRef(null);
  const cellRefs = useRef({});
  const explosionLocked = useRef(false);

  /* ================= REF ================= */
  const backgrounds = [
  "bg1", "bg2", "bg3"
  ];

  /* ================= UTILS ================= */
  const shuffleArray = (arr) => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const generateBoard = () => {
    const flat = shuffleArray(originalBoard.flat());
    const size = originalBoard[0].length;
    const newBoard = [];
    for (let i = 0; i < flat.length; i += size) {
      newBoard.push(flat.slice(i, i + size));
    }
    return newBoard;
  };

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const cleanup = () => {
    setSelectedCell(null);
    setActiveType(null);
    setFeedback(null);
    setSelectedAnswer(null);
    setBgUserAnswer("");
    setChargingCell(null);
    setCrackCell(null);
    setDestroyingCell(null);
    setExplodingCells([]);
    setExplosionOrigins({});
  };

  /* ================= GAME LOGIC ================= */
  const handleCellWrong = () => {
    setSelectedAnswer(null);
    setFeedback(false);
    setScore((s) => {
      const newScore = s - 1;
      if (newScore <= -1) {
        setFinalScore(newScore);
        setGameOver(true);
        cleanup();
      }
      return newScore;
    });
    clearTimer();
    setCellTimerStopped(true);
    setTimeout(cleanup, 1500);
  };

  const handleCellClick = (r, c) => {
    if (gameOver) return;
    const key = `${r}-${c}`;
    if (answeredCells[key] || activeType) return;

    setSelectedCell({ row: r, col: c });
    setActiveType("cell");
    setFeedback(null);
    setTimeLeft(10);
    setCellTimerStopped(false);
  };

  const handleCellAnswer = (index) => {
    const { row, col } = selectedCell;
    const cell = board[row][col];
    const key = `${row}-${col}`;

    setSelectedAnswer(index);
    const isCorrect = index === cell.answer;
    setFeedback(isCorrect);

    if (!isCorrect) {
      handleCellWrong();
      return;
    }

    if (explosionLocked.current) return;
    explosionLocked.current = true;

    setScore((s) => s + 1);
    const rect = cellRefs.current[key].getBoundingClientRect();

    setChargingCell(key);
    setTimeout(() => setCrackCell(key), 200);

    setTimeout(() => {
      setDestroyingCell(key);
      setAnsweredCells((p) => ({ ...p, [key]: true }));
      setExplodingCells([key]);
      setExplosionOrigins({
        [key]: { x: rect.left + rect.width / 2 - 45, y: rect.top + rect.height / 2 - 45 },
      });
    }, 350);

    setTimeout(() => {
      cleanup();
      explosionLocked.current = false;
    }, 1800);
  };

  const handleBgSubmit = () => {
    const answer = bgUserAnswer.trim().toLowerCase();
    clearTimer();
    setBgTimerStopped(true);
    setBgAttempted(true);

    const isCorrect = bgQuestion.answer.some((ans) => ans.toLowerCase() === answer);

    if (!isCorrect) {
      setFinalScore(score);
      setGameOver(true);
      cleanup();
      return;
    }

    setBgUserAnswer(bgQuestion.answer[0]);
    setBgAnswered(true);
    setBgCorrectPopup(true);
    setActiveType(null);
  };

  /* ================= BG EXPLOSION ================= */
  useEffect(() => {
    if (!triggerBgExplosion) return;

    const keys = Object.keys(cellRefs.current).filter((k) => !answeredCells[k]);
    keys.forEach((key, index) => {
      setTimeout(() => {
        const rect = cellRefs.current[key].getBoundingClientRect();
        setAnsweredCells((p) => ({ ...p, [key]: true }));
        setExplodingCells((p) => [...p, key]);
        setExplosionOrigins((p) => ({
          ...p,
          [key]: { x: rect.left + rect.width / 2 - 45, y: rect.top + rect.height / 2 - 45 },
        }));
      }, index * 300);
    });

    setTriggerBgExplosion(false);
  }, [triggerBgExplosion, answeredCells]);

  /* ================= TIMER ================= */
  useEffect(() => {
    if (!activeType) return;
    if ((activeType === "bg" && bgTimerStopped) || (activeType === "cell" && cellTimerStopped))
      return;

    if (timeLeft <= 0) {
      if (activeType === "bg") {
        setFinalScore(score);
        setGameOver(true);
        cleanup();
      } else if (activeType === "cell") {
        handleCellWrong();
      }
      return;
    }

    clearTimer();
    timerRef.current = setTimeout(() => setTimeLeft((t) => t - 1), 1000);

    return clearTimer;
  }, [timeLeft, activeType, bgTimerStopped, cellTimerStopped]);

  /* ================= INIT ================= */
  useEffect(() => {
    setBoard(generateBoard());
    requestAnimationFrame(() => requestAnimationFrame(() => setShowBackground(true)));
  }, []);

const resetGame = () => {
  clearTimer();
  setBoard(generateBoard());
  setScore(0);
  setFinalScore(0);
  setAnsweredCells({});
  setGameOver(false);
  setBgAttempted(false);
  setCanReset(false);
  setBgAnswered(false);
  setBgCorrectPopup(false);
  setBgTimerStopped(false);
  setCellTimerStopped(false);
  setTimeLeft(10);
  cleanup();

  // ⭐⭐ đổi background khi bấm chơi lại
  setBgIndex(prev => (prev + 1) % backgrounds.length);

  // ⭐⭐ nếu bạn đang dùng hiệu ứng nền thì bật lại
  setShowBackground(false);
  requestAnimationFrame(() =>
    requestAnimationFrame(() => setShowBackground(true))
  );
};


  const data = activeType === "cell" ? board[selectedCell.row][selectedCell.col] : bgQuestion;

  /* ================= RENDER ================= */
  return (
    
    <div className={`container ${backgrounds[bgIndex]}`}>
      <Header open={open} setOpen={setOpen} />
      <h2>Score: {score}</h2>

      <button
        className="bg-question-btn"
        disabled={gameOver || bgAttempted || activeType !== null}
        onClick={() => {
          if (activeType !== null) return;
          clearTimer();
          setActiveType("bg");
          setBgUserAnswer("");
          setTimeLeft(10);
          setBgTimerStopped(false);
          setBgAnswered(false);
          setBgAttempted(true);
          setCanReset(true);
        }}
      >
        Trả lời câu hỏi hình ảnh
      </button>

      <button
        className="reset-btn"
        disabled={!canReset || bgCorrectPopup || activeType !== null}
        onClick={resetGame}
      >
        Chơi lại
      </button>

      {bgCorrectPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h2>Chính xác!</h2>
            <p>Xin chúc mừng bạn</p>
            <p>Tổng điểm đạt được</p>
            <h1>{score}</h1>
            <button
              onClick={() => {
                setBgCorrectPopup(false);

                const keys = Object.keys(cellRefs.current).filter((k) => !answeredCells[k]);
                const totalExplosionTime = keys.length * 300 + 350; 
                // 300ms là delay giữa các ô, 350ms là thời gian crack → destroying

                setTriggerBgExplosion(true);

                setTimeout(() => {
                  setFireworkTrigger(f => f + 1);
                }, totalExplosionTime);

                cleanup();
              }}
            >
              Đóng
            </button>

            
          </div>
        </div>
      )}
      <Fireworks trigger={fireworkTrigger} />
      {activeType && (
        <div className="modal">
          <h3>{data.question}</h3>
          <div className="timer">⏰ {timeLeft}s</div>

          {activeType === "cell" && (
            <>
              <div className="answer-status">
                <div className={`status-box ${feedback === true ? "correct" : ""}`}>Đúng</div>
                <div className={`status-box ${feedback === false ? "wrong" : ""}`}>Sai</div>
              </div>

              <div className="options">
                {data.options.map((opt, i) => (
                  <button
                    key={i}
                    className={`option-btn
                      ${feedback === true && i === data.answer ? "correct" : ""}
                      ${feedback === false && i === selectedAnswer ? "wrong" : ""}
                    `}
                    onClick={() => handleCellAnswer(i)}
                    disabled={feedback !== null || timeLeft <= 0}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </>
          )}

          {activeType === "bg" && !bgAnswered && (
            <div className="bg-input">
              <input
                value={bgUserAnswer}
                onChange={(e) => setBgUserAnswer(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleBgSubmit()}
                placeholder="Nhập đáp án..."
              />
              <button onClick={handleBgSubmit}>Xác nhận</button>
            </div>
          )}
        </div>
      )}

      <div className="board">
        <div className={`board-bg ${showBackground ? "show" : ""}`} />

        {board.map((row, r) =>
          row.map((cell, c) => {
            const key = `${r}-${c}`;
            return (
              <div
                key={key}
                ref={(el) => (cellRefs.current[key] = el)}
                className={`board-cell
                  ${selectedCell?.row === r && selectedCell?.col === c ? "flipped" : ""}
                  ${answeredCells[key] ? "hidden" : ""}
                  ${chargingCell === key ? "charging" : ""}
                  ${crackCell === key ? "crack" : ""}
                  ${destroyingCell === key ? "destroyed" : ""}
                `}
                onClick={() => handleCellClick(r, c)}
              >
                <div className="cell-front">?</div>
                <div className="cell-back">{cell.question}</div>
              </div>
            );
          })
        )}
      </div>

      {explodingCells.map((key) => (
        <Explosion key={key} origin={explosionOrigins[key]} color={explosionColor} />
      ))}

      {gameOver && (
        <div className="gameover-overlay">
          <div className="gameover-popup">
            <h2>Game Over</h2>
            <p>Tổng điểm đạt được</p>
            <h1>{finalScore}</h1>
            <button className="reset-btn" onClick={resetGame}>
              Chơi lại
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
