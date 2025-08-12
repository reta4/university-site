import React from "react";
import "./capus.css";
import { FaArrowLeft } from "react-icons/fa";
import { galleryImages } from "../../assets/images.js";
const Campus = () => {
  return (
    <div className="campus" id="campus">
      <div className="gallery">
        {galleryImages.map((img, index) => {
          if (index < 4) {
            return <img key={index} src={img} alt="gallery image" />;
          }
        })}
      </div>
      <button className="btn dark-btn">
        See more here
        <FaArrowLeft style={{ margin: "0 4px" }} />
      </button>
    </div>
  );
};

export default Campus;
