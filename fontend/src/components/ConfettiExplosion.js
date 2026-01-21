import * as React from "react";
import ConfettiExplosion from "react-confetti-explosion";
import FireworksDisplay from "./FireworksDisplay.js";

const explodeProps = {
  force: 7,
  duration: 3000,
  particleCount: 500,
  floorHeight: window.innerHeight,
  floorWidth: window.innerWidth
};

class SingleConfettiComponent extends React.Component {
  state = {
    show: false
  };

  componentDidMount() {
    this.timerId = setTimeout(() => {
      this.setState({ show: true });
    }, this.props.delay);

    this.timerOffId = setTimeout(() => {
      this.setState({ show: false });
    }, this.props.delay + explodeProps.duration);
  }

  componentWillUnmount() {
    clearTimeout(this.timerId);
    clearTimeout(this.timerOffId);
  }

  render() {
    return this.state.show ? (
      <div className={`source${this.props.position}`}>
        <ConfettiExplosion {...explodeProps} />
      </div>
    ) : null;
  }
}

class Explosion extends React.Component {
  renderFireworks = () => {
    const fireworksCount = 15;
    return Array(fireworksCount)
      .fill()
      .map((_, i) => <FireworksDisplay key={i} />);
  };

  render() {
    const positions = ["Left", "Center", "Right"];
    const delays = [0, 1500, 3000];

    return (
      <div className="container">
        {positions.map((position, i) => (
          <SingleConfettiComponent
            key={position} // The key here is set to a constant unique value for each confetti
            position={position}
            delay={delays[i]}
          />
        ))}
        {this.renderFireworks()}
      </div>
    );
  }
}

export default Explosion;
