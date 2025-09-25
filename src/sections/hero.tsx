import React from "react";
import Dither from "../Backgrounds/Dither/Dither";
import "../styles/hero.css";

const Hero: React.FC = () => {
  return (
    <section >
      <div className="hero-section">
        <Dither
          waveColor={[0.10, 0.5, 0.5]}
          disableAnimation={false}
          enableMouseInteraction={true}
          mouseRadius={0.3}
          colorNum={4}
          waveAmplitude={0.3}
          waveFrequency={3}
          waveSpeed={0.05}
        />
        <div className="typing-effect">
          <h1>Dylan Alzate Betancur</h1>
        </div>
        <p>Full Stack Developer</p>
      </div>
    </section>
  );
}

export default Hero;
