import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  useLayoutEffect,
} from "react";
import "./Spinner.css";

const Spinner = forwardRef(({ items = [], textField = "text" }, ref) => {
  const containerRef = useRef();
  const [drawItems, setDrawItems] = useState([]);

  const initDrawItems = () => {
    const repeated = [];
    for (let i = 0; i < 20; i++) repeated.push(...items);
    setDrawItems(repeated);
    if (containerRef.current) containerRef.current.scrollTop = 0;
  };

  useLayoutEffect(() => {
    initDrawItems();
  }, [items]);

  useImperativeHandle(ref, () => ({
    reset: initDrawItems,
    spinTo: (index) => {
      return new Promise((resolve) => {
        if (!containerRef.current || drawItems.length === 0) return resolve();

        const container = containerRef.current;
        const itemHeight = 60;
        const offset = (container.clientHeight - itemHeight) / 2;
        const totalLoops = 10;
        const target =
          totalLoops * items.length * itemHeight + index * itemHeight - offset;
        const start = container.scrollTop;
        const change = target - start;
        const duration = 800;
        const startTime = performance.now();

        const animate = (time) => {
          const elapsed = time - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const easeOutCubic = 1 - Math.pow(1 - progress, 3);
          container.scrollTop = start + change * easeOutCubic;

          if (progress < 1) requestAnimationFrame(animate);
          else resolve();
        };

        requestAnimationFrame(animate);
      });
    },
  }));

  return (
    <div className="spinner" ref={containerRef}>
      {drawItems.map((item, idx) => (
        <div
          key={idx}
          className={`spinner-item ${
            item[textField]?.length > 10 ? "small-text" : "normal-text"
          }`}
        >
          {item[textField]}
        </div>
      ))}
    </div>
  );
});

export default Spinner;
