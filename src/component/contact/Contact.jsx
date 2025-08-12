import "./contact.css";
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneFlip } from "react-icons/fa6";
import { MdOutlineAlternateEmail } from "react-icons/md";
import { FaMailBulk } from "react-icons/fa";
const Contact = () => {
  return (
    <div className="contact" id="contact">
      <div className="contact-col">
        <h3>
          Send us a message <FaMailBulk className="mail" />
        </h3>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eligendi
          ipsum autem cumque asperiores deleniti consectetur incidunt nisi!
          Facilis, deserunt itaque. Lorem ipsum dolor sit amet consectetur
          adipisicing elit. Nulla, labore?
        </p>
        <ul>
          <li>
            <MdOutlineAlternateEmail className="icons" />
            contact@reatastack.dev
          </li>
          <li>
            <FaPhoneFlip className="icons" />
            +972 524 7777
          </li>
          <li>
            <FaLocationDot className="icons" /> 77 sheet nafta, Ramle
            <br />
            76868 IL
          </li>
        </ul>
      </div>
      <div className="contact-col">
        <form action="post">
          <label>Your Name</label>
          <input
            type="text"
            name="name"
            placeholder="enter you name"
            required
          />
          <label>Email address</label>
          <input
            type="email"
            name="email"
            placeholder="enter you email "
            required
          />
          <label>Write your message here</label>
          <textarea
            name="message"
            id=""
            cols="30"
            rows="6"
            placeholder="enter here your message"
            required
          ></textarea>
          <button type="submit" className="btn dark-btn">
            submit now
          </button>
        </form>
        <span>{}</span>
      </div>
    </div>
  );
};

export default Contact;
