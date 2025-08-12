import React from "react";
import { images } from "../../../assets/images";
import { FaBookReader } from "react-icons/fa";
import { FaUserGraduate } from "react-icons/fa";
import { LiaSchoolSolid } from "react-icons/lia";
import "./program.css";
const Program = () => {
  return (
    <div className="programs" id="program">
      <div className="program">
        <img src={images[3]} alt="program" />
        <div className="caption">
          <FaBookReader className="icon" />
          <p>read More</p>
        </div>
      </div>
      <div className="program">
        <img src={images[7]} alt="program" />
        <div className="caption">
          <FaUserGraduate className="icon" />
          <p>read More</p>
        </div>
      </div>
      <div className="program">
        <img src={images[4]} alt="program" />
        <div className="caption">
          <LiaSchoolSolid className="icon" />
          <p>read More</p>
        </div>
      </div>
    </div>
  );
};

export default Program;
