import { useEffect, useState } from "react";
import "./navbar.css";
import { images } from "../../assets/images";
import { Link } from "react-scroll";
import { ImMenu } from "react-icons/im";

const Navbar = () => {
  const [sticky, setSticky] = useState(false);
  useEffect(() => {
    window.addEventListener("scroll", () => {
      window.scrollY > 50 ? setSticky(true) : setSticky(false);
    });
  }, []);
  const [mobileMenu, setMobileMenu] = useState("false");
  const HideMenu = () => {
    setMobileMenu(!mobileMenu);
  };

  return (
    <nav className={`container ${sticky && "dark-nav"} `}>
      <img className="logo" src={images[0]}></img>
      <ul className={`${mobileMenu && "hide-mobile-menu"}`}>
        <li>
          <Link to="hero" smooth={true} offset={0} duration={500}>
            Home
          </Link>
        </li>
        <li>
          <Link to="program" smooth={true} offset={-260} duration={500}>
            Program
          </Link>
        </li>
        <li>
          {" "}
          <Link to="about" smooth={true} offset={-150} duration={500}>
            About us
          </Link>
        </li>
        <li>
          <Link to="campus" smooth={true} offset={-260} duration={500}>
            Campus
          </Link>
        </li>
        <li>
          <Link to="testimonials" smooth={true} offset={-260} duration={500}>
            Testimonials
          </Link>
        </li>
        <li>
          <Link to="contact" className="btn">
            Contact us
          </Link>
        </li>
      </ul>
      <ImMenu className="menu-icon" onClick={() => HideMenu()} />
    </nav>
  );
};

export default Navbar;
