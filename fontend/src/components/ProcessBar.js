import "./ProcessBar.css";
import { useEffect, useState } from "react";
import Particles from "./Particles"; 

export default function ProcessBar({ current = 0, total = 1 }) {
  const percent = Math.min(100, (current / total) * 100);

  const [hideAll, setHideAll] = useState(false);
  const [fillWidth, setFillWidth] = useState(0);
  const [iconLeft, setIconLeft] = useState(0);
  const [disableTransition, setDisableTransition] = useState(false);

  useEffect(() => {
    if (percent >= 100) {
      // 1️⃣ Chạy tới cuối
      setFillWidth(100);
      setIconLeft(100);

      // 2️⃣ Giữ xe ở cuối 0.6s trước khi ẩn
      const hideTimer = setTimeout(() => setHideAll(true), 200);

      // 3️⃣ Sau đó reset về đầu (0) mà không animation
      const resetTimer = setTimeout(() => {
        setDisableTransition(true); // tắt transition để không giật
        setFillWidth(0);
        setIconLeft(0);
        setHideAll(false);

        // 4️⃣ Bật lại transition cho lần fill tiếp theo
        setTimeout(() => setDisableTransition(false), 20);
      }, 1050);

      return () => {
        clearTimeout(hideTimer);
        clearTimeout(resetTimer);
      };
    } else {
      // bình thường, chỉ update khi chưa tới 100%
      setFillWidth(percent);
      setIconLeft(percent);
    }
  }, [percent]);

  return (
    <div className="processbar-wrapper bottom">
      <div className="processbar-track-wrapper">
        <div className="processbar-track">
          {!hideAll && (
            <div
              className="processbar-fill"
              style={{
                width: `${fillWidth}%`,
                transition: disableTransition ? "none" : "width 0.3s ease",
              }}
            />
          )}
        </div>

        {!hideAll && (
          <div
            className="processbar-snail"
            style={{
              left: `calc(${iconLeft}% - 12px)`,
              transition: disableTransition ? "none" : "left 0.3s ease",
            }}
          >
            🚕<Particles />
          </div>
        )}
      </div>
    </div>
  );
}
