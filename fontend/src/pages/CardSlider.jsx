import React, { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import "./CardSlider.css";
import Header from "../components/Header";
import ProcessBar from "../components/ProcessBar";
import rainSound from "../assets/rain.mp3";

/* ================= COMPOUND WORD ================= */
const compounds = [
  { id: 1, jp: "3D技術", vi: "Công nghệ 3D" },
  { id: 2, jp: "ロボット研究", vi: "Nghiên cứu robot" },
  { id: 3, jp: "介護ロボット", vi: "Robot hỗ trợ" },
  { id: 4, jp: "自動翻訳機", vi: "Máy dịch tự động" },
  { id: 5, jp: "顔認識システム", vi: "Hệ thống nhận diện mặt" },
  { id: 6, jp: "軍事ドローン", vi: "Drone quân sự" },
];

/* ================= RELATED WORD ================= */
const related = [
  { id: 1, jp: "モデル / デザイン / 設計 / コンセプト / 企画 / 構造 / コンセプト / 企画 / 構造", vi: "Mô hình / thiết kế / bản thiết kế / ý tưởng / kế hoạch / cấu trúc" },
  { id: 2, jp: "水中 / 実験 / 研究 / テスト / 計測 / 探索", vi: "Dưới nước / thí nghiệm / nghiên cứu / kiểm thử / đo lường / khám phá" },
  { id: 3, jp: "AI / 自動化 / 学習 / 認識 / 予測 / 分析", vi: "AI / tự động hóa / học máy / nhận diện / dự đoán / phân tích" },
  { id: 4, jp: "言語 / 通訳 / 翻訳 / 音声認識 / 対話 / 理解", vi: "Ngôn ngữ / phiên dịch / dịch thuật / nhận diện giọng nói / hội thoại / hiểu ngôn ngữ" },
  { id: 5, jp: "目 / カメラ / 視覚 / 解析 / 追跡 / 認知", vi: "Mắt / camera / thị giác / phân tích / theo dõi / nhận thức hình ảnh" },
  { id: 6, jp: "空中 / 撮影 / 監視 / 飛行 / 探査 / 観測", vi: "Trên không / quay phim / giám sát / bay / thăm dò / quan sát" },
];

/* ================= SAMPLE ================= */
const samples = [
  { id: 1, jp: "3Dプリンターで物体を作ります", vi: "In 3D giúp tạo vật thể thật" },
  { id: 2, jp: "魚のように泳ぐロボット", vi: "Cá robot bơi như thật" },
  { id: 3, jp: "人間を助けるロボット", vi: "Robot hỗ trợ con người" },
  { id: 4, jp: "自動で翻訳します", vi: "Tự động dịch ngôn ngữ" },
  { id: 5, jp: "顔を認識できます", vi: "Nhận diện khuôn mặt" },
  { id: 6, jp: "遠隔操作ドローン", vi: "Drone điều khiển từ xa" },
];

/* ================= DATA ================= */

const cardsJp = [
  { id: 1, titleJp: "3Dプリンティング", icon: "📦", color: "#FEE4CB" },
  { id: 2, titleJp: "ロボット魚", icon: "🐟", color: "#FFD59E" },
  { id: 3, titleJp: "ロボット", icon: "🤖", color: "#C5F7E7" },
  { id: 4, titleJp: "翻訳", icon: "🈯", color: "#D6C7FE" },
  { id: 5, titleJp: "顔認識", icon: "😊", color: "#FFE49B" },
  { id: 6, titleJp: "ドローン技術", icon: "🛸", color: "#B3E5FC" },
];

const cardsVi = [
  { id: 1, titleVi: "Công nghệ in 3D", icon: "📦", color: "#FEE4CB" },
  { id: 2, titleVi: "Cá robot", icon: "🐟", color: "#FFD59E" },
  { id: 3, titleVi: "Robot hỗ trợ", icon: "🤖", color: "#C5F7E7" },
  { id: 4, titleVi: "Dịch ngôn ngữ", icon: "🈯", color: "#D6C7FE" },
  { id: 5, titleVi: "Nhận diện khuôn mặt", icon: "😊", color: "#FFE49B" },
  { id: 6, titleVi: "Drone công nghệ cao", icon: "🛸", color: "#B3E5FC" },
];

/* ================= COMPONENT ================= */

export default function Detail() {
  const { name } = useParams();

  const [indexJp, setIndexJp] = useState(0);
  const [indexVi, setIndexVi] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [open, setOpen] = useState(false);

  const totalPairs = cardsJp.length;
  const [progress, setProgress] = useState(0);
  const [resetting, setResetting] = useState(false);

  const [currentSample, setCurrentSample] = useState(samples[0]);
  const [currentCompound, setCurrentCompound] = useState(compounds[0]);
  const [currentRelated, setCurrentRelated] = useState(related[0]);
  const [activeBox, setActiveBox] = useState("sample"); 


  const audioRef = useRef(null);
  const audioPlayedRef = useRef(false);

  /* ================= LIGHTNING EFFECT ================= */
  useEffect(() => {
    const bolts = document.querySelectorAll(".game-lightning");

    const strike = () => {
      const bolt = bolts[Math.floor(Math.random() * bolts.length)];
      if (!bolt) return;

      bolt.classList.add("active");
      setTimeout(() => bolt.classList.remove("active"), 180);
    };

    const loop = () => {
      const hits = Math.random() > 0.7 ? 2 : 1;
      for (let i = 0; i < hits; i++) {
        setTimeout(strike, i * 90);
      }
      const next = 800 + Math.random() * 2200;
      setTimeout(loop, next);
    };

    loop();
  }, []);

  /* ================= RAIN CANVAS ================= */
  useEffect(() => {
    const canvas = document.getElementById("rain-canvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let w, h;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const GRAVITY = 0.15;
    let wind = -0.5;

    const drops = Array.from({ length: 260 }, () => createDrop());
    const splashes = [];

    function createDrop() {
      const depth = Math.random();
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        vy: 4 + depth * 8,
        vx: wind * depth,
        len: 10 + depth * 25,
        alpha: 0.15 + depth * 0.4,
        depth,
      };
    }

    function addSplash(x, y) {
      for (let i = 0; i < 4; i++) {
        splashes.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 2,
          vy: -Math.random() * 2,
          life: 20,
        });
      }
    }

    let animationId;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      wind += (Math.random() - 0.5) * 0.02;

      drops.forEach(d => {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(200,220,255,${d.alpha})`;
        ctx.lineWidth = d.depth * 1.2;
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x + d.vx, d.y + d.len);
        ctx.stroke();

        d.vy += GRAVITY;
        d.y += d.vy;
        d.x += d.vx;

        if (d.y > h) {
          addSplash(d.x, h);
          Object.assign(d, createDrop(), { y: -20 });
        }
      });

      splashes.forEach((s, i) => {
        ctx.fillStyle = "rgba(200,220,255,0.4)";
        ctx.fillRect(s.x, s.y, 1, 1);
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.1;
        s.life--;
        if (s.life <= 0) splashes.splice(i, 1);
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  /* ================= AUDIO ================= */
  useEffect(() => {
    if (audioPlayedRef.current) return;

    const audio = new Audio(rainSound);
    audio.loop = true;
    audio.volume = 0.4;
    audioRef.current = audio;

    const startAudio = () => {
      audio.play().then(() => {
        audioPlayedRef.current = true;
      }).catch(() => {});

      window.removeEventListener("click", startAudio);
      window.removeEventListener("touchstart", startAudio);
    };

    window.addEventListener("click", startAudio);
    window.addEventListener("touchstart", startAudio);

    return () => {
      window.removeEventListener("click", startAudio);
      window.removeEventListener("touchstart", startAudio);
      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

  /* ================= LOGIC ================= */

  const nextCard = () => {
    setIndexJp(p => (p + 1) % cardsJp.length);
    setIndexVi(p => (p + 1) % cardsVi.length);
    const newId = cardsJp[(indexJp + 1) % cardsJp.length].id;
    setCurrentSample(samples.find(s => s.id === newId));
    setCurrentCompound(compounds.find(c => c.id === newId));
    setCurrentRelated(related.find(r => r.id === newId));
    setIsFlipped(false);
  };

  const handleCenterClick = () => {
    if (resetting) return;
    if (!isFlipped) {
      setIsFlipped(true);
    } else {
      setProgress(p => {
        const next = p + 1;

        if (next >= totalPairs) {
          setResetting(true);

          setTimeout(() => {
            setProgress(0);
            setResetting(false);
          }, 1200);
        }

        return Math.min(next, totalPairs);
      });

      nextCard();
    }
  };

  /* ================= RENDER ================= */

  return (
    <div className="detail-container-card CardSlider">
      <canvas id="rain-canvas" />
      <Header open={open} setOpen={setOpen} />
      <div className="sample-wrapper">
      <div className="sample-group">
        <button 
          className={activeBox === "sample" ? "active" : ""} 
          onClick={() => setActiveBox("sample")}
        >
          Sample
        </button>

        <button 
          className={activeBox === "compound" ? "active" : ""} 
          onClick={() => setActiveBox("compound")}
        >
          Từ ghép
        </button>

        <button 
          className={activeBox === "related" ? "active" : ""} 
          onClick={() => setActiveBox("related")}
        >
          Từ liên quan
        </button>
      </div>

      {/* ===== SAMPLE GROUP ===== */}
      {activeBox === "compound" && (
        <div className="sample-box purple">
          <h4>{currentCompound?.jp}</h4>
          <p>{currentCompound?.vi}</p>
        </div>
      )}

      {activeBox === "related" && (
        <div className="sample-box green">
          <h4>{currentRelated?.jp}</h4>
          <p>{currentRelated?.vi}</p>
        </div>
      )}

      {activeBox === "sample" && (
        <div className="sample-box">
          <h4>{currentSample?.jp}</h4>
          <p>{currentSample?.vi}</p>
        </div>
      )}
      </div>

      {/* ===== PROCESS TEXT ===== */}
      <div className="process-text-top">
        <span className="game-lightning left"></span>
        <span className="game-lightning right"></span>
        {progress} / {totalPairs}
      </div>

      <div className="coverflow-wrapper">
        {cardsJp.map((cardJp, i) => {
          const offset = i - indexJp;
          const isCenter = offset === 0;
          const cardVi = cardsVi[indexVi];

          return (
            <motion.div
              key={cardJp.id}
              className="cover-card"
              onClick={() => isCenter && handleCenterClick()}
              drag={isCenter ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              animate={{
                scale: isCenter ? 1.25 : 0.8,
                x: offset * 260,
                y: 80,
                rotateY: isCenter ? (isFlipped ? 180 : 0) : offset * -35,
                opacity: Math.abs(offset) > 2 ? 0 : 1,
                filter: `brightness(${isCenter ? 1 : 0.1}) blur(${Math.abs(offset) * 2}px)`,
                zIndex: 20 - Math.abs(offset),
              }}
              transition={{ type: "spring", stiffness: 150, damping: 18 }}
              style={{
                background: isFlipped && isCenter ? cardVi.color : cardJp.color,
              }}
            >
              {!isFlipped || !isCenter ? (
                <div className="cover-content font">
                  <div className="cover-icon">{cardJp.icon}</div>
                  <h3>{cardJp.titleJp}</h3>
                </div>
              ) : (
                <div className="cover-content back">
                  <div className="cover-icon">{cardVi.icon}</div>
                  <h3>{cardVi.titleVi}</h3>
                </div>
              )}
            </motion.div>
          );
        })}
              {/* ===== PROGRESS BAR ===== */}

      </div>
      <ProcessBar
        current={progress}
        total={totalPairs}
        resetting={resetting}
      />
    </div>
  );
}
