import React, { useState, useEffect, useRef } from "react";
import CategoryCard from "./CategoryCard";
import "./CategorySection.css";

const colorClasses = [
  "color1","color2","color3","color4","color5",
  "color6","color7","color8","color9","color10",
];

const getRandomColors = (count) => {
  const arr = [];
  for (let i = 0; i < count; i++) {
    const randIndex = Math.floor(Math.random() * colorClasses.length);
    arr.push(colorClasses[randIndex]);
  }
  return arr;
};

const CategorySection = ({ title, categories, label }) => {
  const [colors, setColors] = useState([]);
  const [visibleCount, setVisibleCount] = useState(5);
  const rowRef = useRef(null);

  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  useEffect(() => {
    const assignColors = () => setColors(getRandomColors(categories.length));
    assignColors();
    const interval = setInterval(assignColors, 300000);
    return () => clearInterval(interval);
  }, [categories.length]);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth >= 1200) setVisibleCount(5);
      else if (window.innerWidth >= 768) setVisibleCount(3);
      else setVisibleCount(2);
    };
    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const handleNavigate = (direction) => {
    const row = rowRef.current;
    if (!row) return;
    const cardWidth = row.firstChild?.offsetWidth || 200;
    const scrollAmount = cardWidth * visibleCount * 0.9;
    row.scrollTo({
      left:
        direction === "next"
          ? row.scrollLeft + scrollAmount
          : row.scrollLeft - scrollAmount,
      behavior: "smooth",
    });
  };

  // Đảm bảo thoát trạng thái kéo khi thả chuột bất kỳ chỗ nào
  useEffect(() => {
    const handleWindowMouseUp = () => setIsDragging(false);
    window.addEventListener("mouseup", handleWindowMouseUp);
    return () => {
      window.removeEventListener("mouseup", handleWindowMouseUp);
    };
  }, []);

  const handleMouseDown = (e) => {
    if (!rowRef.current) return;
    setIsDragging(true);
    const rect = rowRef.current.getBoundingClientRect();
    setStartX(e.clientX - rect.left);
    setScrollLeft(rowRef.current.scrollLeft);
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !rowRef.current) return;
    e.preventDefault();
    const rect = rowRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const walk = (x - startX) * 1.2; // tốc độ kéo
    rowRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section className="category-section">
      <div className="category-header">
        <h3 className="category-title">
          {title}{" "}
          {label && <span className={label.type}>{label.text}</span>}
        </h3>
        <div className="nav-controls">
          <button
            className="nav-btn prev"
            onClick={() => handleNavigate("prev")}
          >
            ‹
          </button>
          <button
            className="nav-btn next"
            onClick={() => handleNavigate("next")}
          >
            ›
          </button>
        </div>
      </div>
      <div className="category-scroll-container">
        <div
          className="category-row"
          ref={rowRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
        >
          {categories.map((cat, i) => (
            <CategoryCard
              key={`${title}-${i}`} // key duy nhất
              name={cat.name}
              icon={cat.icon}
              colorClass={colors[i]}
              layoutId={`card-${title}-${i}`} // layoutId duy nhất
              room={i + 1} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};


export default CategorySection;
