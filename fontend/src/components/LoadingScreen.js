import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Sakura from "./Sakura"; // <-- Thêm SakuraFall vào đây
import "./LoadingScreen.css";
import ChristmasFrame from "./ChristmasFrame";
import SnowFall from "./SnowFall"; 


export default function LoadingScreen({ onFinish }) {
  const [step, setStep] = useState(1);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(2), 1700);
    const t2 = setTimeout(() => onFinish(), 3600);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onFinish]);

  return (
    <div className="japan-loading-container">
      
      {/* Sakura rơi từng cánh (anime 3-layer) */}
      <Sakura />
            <ChristmasFrame>
        <h1>Merry Christmas 🎄</h1>
        <p>Chúc bạn một mùa lễ hội an lành!</p>
      </ChristmasFrame>
      <SnowFall />
      {/* Dust nền */}
      <div className="japan-dust-layer" />



      {/* TEXT Scene */}
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="scene1"
            className="japan-text"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
          >
            ようこそ！
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="scene2"
            className="japan-text"
            initial={{ opacity: 0, y: 38 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -38 }}
            transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
          >
            自由に使う！
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
