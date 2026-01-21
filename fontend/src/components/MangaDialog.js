import { useEffect, useState } from "react";
import "./MangaDialog.css";

const dialogData = {
  start: {
    speaker: "店主",
    text: "今日は寒いね。何にする？",
    choices: [
      { label: "ラーメンをください", next: "ramen" },
      { label: "おすすめは？", next: "osusume" },
    ],
  },

  ramen: {
    speaker: "店主",
    text: "いい選択だね。うちのラーメンは自慢なんだ。",
    choices: [],
  },

  osusume: {
    speaker: "店主",
    text: "おすすめ？じゃあ、特製味噌ラーメンはどう？",
    choices: [
      { label: "それにします！", next: "accept" },
      { label: "他にもある？", next: "more" },
    ],
  },

  accept: {
    speaker: "店主",
    text: "ありがとう。すぐ作るよ。",
    choices: [],
  },

  more: {
    speaker: "店主",
    text: "さっぱり系なら塩ラーメンもあるよ。",
    choices: [],
  },
};

export default function OtomeDialog() {
  const [currentKey, setCurrentKey] = useState("start");
  const [displayed, setDisplayed] = useState("");
  const [index, setIndex] = useState(0);

  const { speaker, text, choices } = dialogData[currentKey];
  const speed = 45;

  useEffect(() => {
    if (index < text.length) {
      const timer = setTimeout(() => {
        setDisplayed((prev) => prev + text[index]);
        setIndex(index + 1);
      }, speed);
      return () => clearTimeout(timer);
    }
  }, [index, text]);

  const skipText = () => {
    setDisplayed(text);
    setIndex(text.length);
  };

  const selectChoice = (next) => {
    setCurrentKey(next);
    setDisplayed("");
    setIndex(0);
  };

  return (
    <div className="scene">
      <div className="dialog" onClick={skipText}>
        <div className="speaker">{speaker}</div>
        <div className="text">{displayed}</div>
      </div>

      {/* Choices */}
      {index >= text.length && choices.length > 0 && (
        <div className="choices">
          {choices.map((c, i) => (
            <button key={i} onClick={() => selectChoice(c.next)}>
              {c.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
