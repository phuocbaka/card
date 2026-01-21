import React from "react";
import { Fireworks } from "@fireworks-js/react";

class FireworksDisplay extends React.Component {
  state = {
    shouldShow: false
  };

  componentDidMount() {
    this.fireworksOnTimer = setTimeout(() => {
      this.setState({ shouldShow: true });
    }, 2500);

    this.fireworksOffTimer = setTimeout(() => {
      this.setState({ shouldShow: false });
    }, 2500 + 1500 + 4000);
  }

  componentWillUnmount() {
    clearTimeout(this.fireworksOnTimer);
    clearTimeout(this.fireworksOffTimer);
  }

  render() {
    return this.state.shouldShow ? (
      <Fireworks
        options={{
          rocketsPoint: { min: 0, max: 100 },

          // 🌟 Thêm hiệu ứng rơi xuống
          gravity: 1.0,          // lực hút xuống
          friction: 0.95,        // giảm tốc khi rơi
          acceleration: 1.5,     // đẩy hạt xuống
          decay: { min: 0.01, max: 0.015 }, // tàn dần
          opacity: 0.5,          // trong suốt dần khi rơi

          // ánh sáng đẹp hơn
          traceSpeed: 2,
          explosion: 5,
          intensity: 20,
          trace: 3,

          colors: ["#FFD700", "#FF4500", "#FFFFFF"]
        }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 9999
        }}
      />
    ) : null;
  }
}

export default FireworksDisplay;
