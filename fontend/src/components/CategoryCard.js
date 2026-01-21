import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import HoverPortal from "./HoverPortal";
import "./CategoryCard.css";

const CategoryCard = ({ name, icon, colorClass, layoutId,room }) => {
  const navigate = useNavigate();
  const [hovering, setHovering] = useState(false);
  const [rect, setRect] = useState(null);
  const rafRef = useRef(null);
  const targetRef = useRef(null);
 


  const updateRect = () => {
    if (!targetRef.current) return;
    const r = targetRef.current.getBoundingClientRect();
    // use viewport coords => can place portal element as position: fixed
    setRect({
      top: r.top,
      left: r.left,
      width: r.width,
      height: r.height,
    });
  };

  // smooth update while hovering (handles scroll / resize)
  useEffect(() => {
    const onScrollOrResize = () => {
      if (!hovering) return;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(updateRect);
    };
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [hovering]);

  const handleEnter = (e) => {
    targetRef.current = e.currentTarget;
    updateRect();            // ngay lập tức tính vị trí ban đầu
    setHovering(true);
  };

  const handleLeave = () => {
    setHovering(false);
    setRect(null);
  };

  const openDetail = () => {
    navigate(`/detail/${encodeURIComponent(name)}`, { state: { colorClass, icon, layoutId } });
  };

  return (
    <>
      {/* Thẻ gốc (giữ nguyên) */}
      <motion.div
        ref={targetRef}
        className={`category-card ${colorClass}`}
        layoutId={`card-${name}`}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        whileHover={{ scale: 1.03 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        onClick={openDetail}
      >
        <div className="room-badge"><span className="lock">🔒</span></div>

        <div className="icon">{icon}</div>

        <div className="name">{name}</div>

        <div className="room-footer">
          Room {room}
        </div>
      </motion.div>


      {/* Bản hiển thị phóng to trong portal */}
      {hovering && rect && (
        <HoverPortal>
          <motion.div
            className={`category-card ${colorClass} popup-card`}
            initial={{ scale: 1, opacity: 0 }}
            animate={{ scale: 1.5, opacity: 1 }}
            exit={{ scale: 5, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            style={{
              position: "fixed",           // IMPORTANT: fixed + rect from getBoundingClientRect()
              top: rect.top,
              left: rect.left,
              width: rect.width,
              height: rect.height,
              zIndex: 999999,
              pointerEvents: "none",      // không cướp hover / click, giữ hover trên thẻ gốc
              transformOrigin: "center center",
            }}
          >
            <div className="icon">{icon}</div>
            <div className="name">{name}</div>
          </motion.div>
        </HoverPortal>
      )}
    </>
  );
};

export default CategoryCard;
