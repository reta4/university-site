import Navbar from "./component/navbar/Navbar";
import Hero from "./component/navbar/hero/Hero";
import Program from "./component/navbar/program/Program";
import Title from "./component/title/Title";
import About from "./component/about/About";
import Campus from "./component/campus/Campus";
import Testimonials from "./component/testimonials/Testimonials";
import Contact from "./component/contact/contact";
import Footer from "./component/footer/Footer";
import Videoplayer from "./component/videoplayer/Videoplayer";
import { useState } from "react";

const App = () => {
  const [playVideo, setPlayVideo] = useState(false);

  return (
    <div>
      <Navbar />
      <Hero />
      <div className="container">
        <Title subtitle={"our program"} title={"what we offer"} />
        <Program />
        <About setPlayVideo={setPlayVideo} />
        <Title subtitle={"Gallery"} title={"Campus Photos"} />
        <Campus />
        <Title subtitle={"testimonials"} title={" what students says"} />
        <Testimonials />
        <Title subtitle={"Contact us"} title={"Get in Touch"} />
        <Contact />
        <Footer />
      </div>
      <Videoplayer setPlayVideo={setPlayVideo} playVideo={playVideo} />
    </div>
  );
};

export default App;
