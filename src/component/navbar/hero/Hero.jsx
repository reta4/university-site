import React from "react";
import "./hero.css";
import { FaLongArrowAltRight } from "react-icons/fa";

const Hero = () => {
  return (
    <div className="hero container" id="hero">
      <div className="hero-text">
        <h1>we ensure better education for a better world</h1>
        <p>
          our cutting-edge curriculum id designed to empower student with the
          knowledge, skills and experience needed to excel in the dynamic field
          of education
        </p>
        <button className="btn">
          Explore more
          <FaLongArrowAltRight className="arrow" />
        </button>
      </div>
    </div>
  );
};

export default Hero;
