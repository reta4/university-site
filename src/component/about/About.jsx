import React from "react";
import "./about.css";
import { images } from "../../assets/images";
import { BsFillPlayCircleFill } from "react-icons/bs";
// eslint-disable-next-line react/prop-types
const About = ({ setPlayVideo }) => {
  return (
    <div className="about" id="about">
      <div className="about-left">
        <img className="about-img" src={images[7]}></img>
        <BsFillPlayCircleFill
          onClick={() => setPlayVideo(true)}
          className="play-icon"
        />
      </div>

      <div className="about-right">
        <h3>ABOUT UNIVERSITY</h3>
        <h2>Nurturing Tomorrow's Leaders Today </h2>

        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod fugit
          porro voluptate exercitationem velit autem fugiat dolorem corporis
          maiores unde dolores laborum, expedita sapiente soluta atque neque.
          Asperiores, et, molestiae accusantium velit, a ullam corrupti debitis
          itaque dolore consequuntur hic!
        </p>

        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus
          assumenda distinctio quos dicta harum tempora praesentium rem ad
          recusandae! Aliquam!
        </p>

        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod fugit
          porro voluptate exercitationem velit autem fugiat dolorem corporis
          maiores unde dolores laborum, expedita sapiente soluta atque neque.
          Asperiores, et, molestiae accusantium velit, a ullam corrupti debitis
          itaque dolore consequuntur hic!
        </p>
      </div>
    </div>
  );
};

export default About;
