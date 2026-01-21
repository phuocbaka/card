import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CategorySection from "../components/CategorySection";
import Header from "../components/Header";
import Intro from "../components/Intro";
import "./Home.css";
import SnowFall from "../components/SnowFall";
import {categories, categories1,categories2,} from "../components/CategoryData";

const Home = () => {
  const [open, setOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(() => {
    return !localStorage.getItem("intro_seen");
});
const handleIntroFinish = () => {
  localStorage.setItem("intro_seen", "true");
  setShowIntro(false);
};
  return (
    <div style={{ position: "relative" }}>
      
      <SnowFall />
      {/* HOME - ẩn khi Intro đang chạy */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showIntro ? 0 : 1 }}
        transition={{ duration: 0.01 }}
        className={!showIntro ? "water-reveal" : ""}
        style={{ position: "relative", zIndex: 1 }}
      >
        <Header open={open} setOpen={setOpen} />

        <div className="home">
          <CategorySection title="Men's Fashion" categories={categories} />
          <CategorySection title="Women's Fashion" categories={categories1} />
          <CategorySection title="Babies & Toys" categories={categories2} />
        </div>
      </motion.div>

{/* Hiệu ứng nước nằm trên home, chạy sau intro */}
      {!showIntro && <div className="water-overlay water-active"></div>}

      {/* INTRO → fade out */}
        <AnimatePresence>
          {showIntro && (
            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              style={{
                position: "absolute",
                inset: 0,
                background: "transparent",
                zIndex: 10,
              }}
            >
              <Intro onFinish={handleIntroFinish} />
            </motion.div>
          )}
        </AnimatePresence>

    </div>
  );
};

export default Home;
