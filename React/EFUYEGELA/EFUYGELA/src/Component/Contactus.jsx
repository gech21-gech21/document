import React from "react";
import location from "../image/locationicon.png";
import call from "../image/callicon.png";
import message from "../image/message.png";
import "../style/contact.css";
import coffee from "../image/Ethiopian Coffee_ Ethiopian coffee.png";
import Footer from "./Footer.jsx";
export default function Contactus() {
  return (
    <div>
      <div className="container">
        <div className="address">
          <img src={location} alt="Location" className="contact-icon" />
          <div className="address-text">
            <span>Infront of Wabe Shebelle, Addis</span>
            <span>Ababa, Ethiopia</span>
          </div>
        </div>

        <div className="contact-info">
          <img src={call} alt="Phone" className="contact-icon" />
          <span>+251912345678</span>
        </div>

        <div className="email-info">
          <img src={message} alt="Email" className="contact-icon" />
          <span>efuyegela.com</span>
        </div>
      </div>
      <form action="" className="formcontaner">
        <div>
          <h3>Let's Have a Buna</h3> <br />
          <p>We'll get back to you as soon as possible.</p> <br />
          <br />
          <br />
        </div>
        <span>Name</span>
        <br /> <br />
        <input type="text" placeholder="Your name" />
        <br /> <br />
        <span>Email</span>
        <br /> <br />
        <input type="Email" placeholder="Your Email" />
        <br /> <br />
        <span>Message</span>
        <br /> <br />
        <textarea rows="4" placeholder="Your Message"></textarea>
        <br /> <br />
        <button type="submit" className="button">
          Send message
        </button>
      </form>

      <div className="cupofcoffee">
        <img src={coffee} alt=" cup of coffee image" />
      </div>
      <Footer />
    </div>
  );
}
