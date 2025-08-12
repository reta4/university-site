import React from "react";
import "./videoplayer.css";
import video from "../../../public/student.mp4";
import { RiCloseLargeFill } from "react-icons/ri";
const Videoplayer = ({ playVideo, setPlayVideo }) => {
  console.log(playVideo);

  return (
    <div className={`video-player ${playVideo ? "" : "hide"}`}>
      {playVideo && (
        <RiCloseLargeFill
          onClick={() => setPlayVideo(false)}
          className="icon"
        />
      )}
      <video src={video} autoPlay muted controls></video>
    </div>
  );
};

export default Videoplayer;
