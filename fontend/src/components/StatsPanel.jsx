// StatsPanel.jsx
import React from "react";

export default function StatsPanel({
  timeLeft,
  correctCount,
  wrongCount,
  isRunning,
  isFinished,
  onStart,
  onReset
}) {
  return (
    <div style={{ textAlign: "center" }}>
      {/* TIMER */}
      {!isFinished && (
        <h3>⏳ Thời gian còn: {timeLeft}s</h3>
      )}

      {/* START: chỉ hiện khi chưa chạy và chưa finished */}
      {!isRunning && !isFinished && (
        <button
          onClick={onStart}
          style={{
            padding: "10px 30px",
            marginTop: 10,
            borderRadius: 10,
            cursor: "pointer",
            background: "#27ae60",
            color: "white",
            fontWeight: "bold"
          }}
        >
          START
        </button>
      )}

      {/* Không hiện nút nào khi isRunning === true */}

      {/* RESET: chỉ hiện khi finished (hết giờ) */}
      {isFinished && (
        <button
          onClick={onReset}
          style={{
            padding: "10px 30px",
            marginTop: 10,
            borderRadius: 10,
            cursor: "pointer",
            background: "#e74c3c",
            color: "white",
            fontWeight: "bold"
          }}
        >
          RESET
        </button>
      )}
    </div>
  );
}
