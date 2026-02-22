import React from "react";
import Footer from "./Footer.jsx";
import logo from "../image/logo-Ypb5xlzO.svg";
import "../style/home.css";
import birtsh from "../image/britsh-BbvlbVCB.png";
import goth from "../image/go-DTjnU7af.png";
import un from "../image/undb-CQp6B8xk.jpeg";

import ic from "../image/iceaddis-Cp6NKiKu.png";
import germn from "../image/german-CYUeL3bN.png";

import giz from "../image/giz-BnrkRM0q.png";

export default function Home() {
  return (
    <div>
      <div className="homecontainer">
        <div className="homesub">
          <div className="efuyeglatext">
            <div className="efuygelahome">
              <h1>
                EFUYEGELA
                <img src={logo} alt="" />{" "}
              </h1>
              <p>SOME SEE A WEED, SOME SEE A SEED</p>{" "}
            </div>

            <div>
              <p className="gela">
                Efuye Gela is a solutions company that employs a variety of
                resources, tools, and frameworks to design and deliver dynamic
                high-impact solutions that cater to specific ecosystems and
                audiences.
              </p>
              <button className="meeting">book a meeting</button>
            </div>
          </div>

          <div className="imagesection">
            <img src={logo} alt="" />
          </div>
        </div>
      </div>
      <div className="ourcliant">
        <h1>Our Clients</h1>
        <p>We have had the pleasure of working with....</p>
        <div className="cliantimg">
          <img src={birtsh} alt="" />
          <img src={goth} alt="" />
          <img src={un} alt="" />
          <img className="icc" src={ic} alt="" /> <br />
        </div>
        <div className="germm">
          <img src={germn} alt="" />
          <img src={giz} alt="" />
        </div>
      </div>
      <div className="offer">
        <div className="whatoffer">
          <h1>What we Offer</h1>
          <p>
            Explore our range of services designed to meet your needs and drive
            success. Our team is dedicated to providing innovative solutions
            that empower your business.
          </p>
        </div>
        <div className="outsource">
          <div className="ecosystem">
            <h2>Ecosystem Management</h2>
            <p>Manage resources efficiently for sustainable growth.</p>
          </div>
          <div className="ecosystem">
            <h2>TurnKey Solution</h2>
            <p>Comprehensive solutions tailored to your requirements.</p>
          </div>
          <div className="ecosystem">
            <h2>Outsourcing</h2>
            <p>Flexible staffing solutions to meet project demands.</p>
          </div>
          <div className="ecosystem">
            <h2>Aggregation</h2>
            <p>Bringing together services for enhanced efficiency.</p>
          </div>
        </div>
      </div>

      <div className="ecosystemmanagment">
        <h1>
          Ecosystem <br /> Management
        </h1>
        <br />
        <p>
          " We don't just make SOLUTIONS, We build <br />
          SYSTEMS… We build ECOSYSTEMS."
        </p>
      </div>
      <Footer />
    </div>
  );
}
