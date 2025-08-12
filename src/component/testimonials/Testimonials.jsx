import React, { useEffect, useRef, useState } from "react";
import { FaArrowAltCircleRight } from "react-icons/fa";
import { FaArrowCircleLeft } from "react-icons/fa";
import "./testimonials.css";
import { galleryImages } from "../../assets/images";
const Testimonials = () => {
  const slider = useRef();
  let tx = 0;

  const SlideForward = () => {
    console.log("next");
    if (tx > -50) {
      tx -= 25;
    }
    slider.current.style.transform = `translateX(${tx}%)`;
  };
  const SlideBackwards = () => {
    console.log("prev");
    if (tx < 0) {
      tx += 25;
    }
    slider.current.style.transform = `translateX(${tx}%)`;
  };
  useEffect(() => {
    console.log("...................................");
  }, []);
  return (
    <div className="testimonials" id="testimonials">
      <FaArrowAltCircleRight
        className="next-btn"
        onClick={() => SlideForward()}
      />

      <FaArrowCircleLeft
        className="back-btn"
        onClick={() => SlideBackwards()}
      />

      <div className="slider">
        <ul ref={slider}>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={galleryImages[1]} alt="user-info-image" />
                <div>
                  <h3>Willson jackson 1</h3>
                  <span>fensity ,IL</span>
                </div>
              </div>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto
                neque adipisci soluta, qui voluptate esse accusantium.
                Laudantium, soluta voluptates, magnam obcaecati debitis ratione
              </p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src={galleryImages[2]} alt="user-info-image" />
                <div>
                  <h3>Willson jackson 2</h3>
                  <span>fensity ,IL</span>
                </div>
              </div>
              <p>
                {" "}
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto
                neque adipisci soluta, qui voluptate esse accusantium.
                Laudantium, soluta voluptates, magnam obcaecati debitis ratione
              </p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src={galleryImages[3]} alt="user-info-image" />
                <div>
                  <h3>Willson jackson 3</h3>
                  <span>fensity ,IL</span>
                </div>
              </div>
              <p>
                {" "}
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto
                neque adipisci soluta, qui voluptate esse accusantium.
                Laudantium, soluta voluptates, magnam obcaecati debitis ratione
              </p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src={galleryImages[4]} alt="user-info-image" />
                <div>
                  <h3>Willson jackson 4</h3>
                  <span>fensity ,IL</span>
                </div>
              </div>
              <p>
                {" "}
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto
                neque adipisci soluta, qui voluptate esse accusantium.
                Laudantium, soluta voluptates, magnam obcaecati debitis ratione
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Testimonials;
