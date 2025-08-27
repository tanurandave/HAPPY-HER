import React from "react";
import Lottie from "react-lottie";
import animationData from "../assets/bag-animation.json";

const HeroAnimation = () => {
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: animationData,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <Lottie options={defaultOptions} height={300} width={300} />
    </div>
  );
};

export default HeroAnimation;
