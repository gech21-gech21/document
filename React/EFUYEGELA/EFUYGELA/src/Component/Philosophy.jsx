import React from "react";
import Footer from "./Footer.jsx";
import "../style/philosoph.css";
import philosoph from "../image/philosophyImage-BQk306lG (1).jpeg";
export default function Philosophy() {
  return (
    <div>
      <div className="philosophyimage">
        <img src={philosoph} alt="" />
      </div>      <h1>About Us </h1>
      <div className="abutus">
  
        <div>
          <div>
            <div>[5</div>{" "}
            <div>
              Years <br /> experience <br /> working ]
            </div>
          
          </div>
          <h1>
            [ 5 Years <br /> experience <br /> working <span>]</span>
          </h1>
        </div>
        <div>
          <p>
            About us Founded in 2016, Efuye Gela is a dynamic and innovative
            organisation dedicated to ecosystem building and management. Over
            the past several years, we have made significant strides in various
            industries, including agriculture, education, tourism,
            entertainment, and games. By creating a comprehensive network of
            interconnected sectors, we are driving change.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
