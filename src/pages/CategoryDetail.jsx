import React from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import "./CategoryDetail.css";
import bg from '../assets/background.jpg';
import characterImg from '../assets/anime.webp';

const categories5 = [
  { id: 1, name: "Play", direction: "left" },
  { id: 2, name: "Explore", direction: "right" },
  { id: 3, name: "Community", direction: "left" },
  { id: 4, name: "Learn More", direction: "right" },
];

// Animation cho nút
const buttonAnimation = {
  hidden: (direction) => ({
    opacity: 0, 
    x: direction === "left" ? -80 : 80,
    y: 20,
    scale: 0.9,
  }),
  show: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

// Animation nhân vật
const characterAnimation = {
  hidden: { opacity: 0, y: 100, scale: 0.9 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: "easeOut" } },
};

const CategoryDetail = () => {
  const { id } = useParams();
  const decodedId = decodeURIComponent(id);
  const navigate = useNavigate();
  const location = useLocation();
  const colorClass = location.state?.colorClass || "default-bg";

  const handleButton = (btn) => {
    if (btn === "Play") {
      navigate("/cardslider"); // ✅ chuyển sang MyPage
    }
  };

  return (
    <motion.div
      className={`detail-container ${colorClass}`}
      layoutId={`card-${decodedId}`}
      initial={{ borderRadius: 20 }}
      animate={{ borderRadius: 0 }}
      exit={{ borderRadius: 20 }}
      transition={{ type: "spring", stiffness: 120, damping: 15 }}
    >
      {/* Background */}
      <div
        className="anime-bg-layer"
        style={{
          backgroundImage: `url(${bg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.35,
          filter: "blur(4px)",
        }}
      ></div>

      {/* Content + stagger */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.25 } } }}
        className="content-wrapper"
      >
        {/* Nhân vật trái */}
        <motion.img src={characterImg} alt="Character" className="character-left" variants={characterAnimation} />

        {/* Nội dung chính */}
        <div className="content-area">
          <motion.h1 className="detail-title" layoutId={`title-${decodedId}`}>
            {decodedId}
          </motion.h1>

          {/* Buttons */}
          <motion.div className="buttons-container">
            {categories5.map((category) => (
              <motion.button
                key={category.id}
                className="category-button"
                variants={buttonAnimation}
                custom={category.direction}
                onClick={() => handleButton(category.name)}
                whileHover={{ scale: 1.1 }}
              >
                {category.name}
              </motion.button>
            ))}
          </motion.div>

          <button className="back-btn" onClick={() => navigate("/")}>⟵ Back</button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CategoryDetail;
