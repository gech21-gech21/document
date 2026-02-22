import React from "react";
import tikursewu from "../image/tikursewu.png";
import { Link } from "react-router-dom";
import style from "../style/cominity.module.css";
import coming from "../image/comingsoon.png";
import pubg from "../image/pubgT-DsfyYouP.png";
import qulification from "../image/qulification.png";
import africa from "../image/africanleague.png";
import axr from "../image/xrhauking.png";
import Footer from "./Footer.jsx";

export default function Comminity() {
  return (
    <div>
      <div className={style.comminitycontainer}>
        <div className={style.containersub}>
          <div className={style.discover}>
            <br />
            <br />
            <h1>Discover Our Community</h1>
            <br />

            <p>
              Efuyegela is a solutions company that employs a variety of
              resources, tools, and frameworks to design and deliver dynamic
              high-impact solutions that cater to specific ecosystems and
              audiences.
            </p>
          </div>
          <div className={style.imagecontainer}>
            <div className={style.largimage}>
              <img src={tikursewu} alt="" className={style.imaghaigher} />
            </div>
            <div className={style.smallimagecontainer}>
              <div className={style.smallimage}>
                <img className={style.imagsmall} src={tikursewu} alt="" />
              </div>
              <div className={`${style.smallimage} ${style.last}`}>
                <img className={style.imagsmall} src={tikursewu} alt="" />
              </div>
            </div>
          </div>
        </div>
        <div>
          <br />
          <br />
          <Link to="/" className={style.links}>
            Read More
          </Link>
          <h1 className={style.supper}>
            900 <sup>+</sup>{" "}
          </h1>
          <p>Successful projects</p>
        </div>
        <div className={style.comingcontainer}>
          <div>
            <div>
              <img className={style.comingimage} src={coming} alt="" />
            </div>
          </div>
          <div>
            <div className={style.event}>
              <div className={style.line}></div> <br />
              <div>
                {" "}
                <h1>
                  {" "}
                  Events & <br />
                  Opportunities
                </h1>
              </div>
            </div>
            <div className={style.join}>
              <br />
              <p>
                Join us for the 2024 XR Joy Hackathon, an exciting three-day
                event focused on developing innovative XR solutions that promote
                cultural integration and ethnic harmony.
              </p>
            </div>
          </div>
          <br />
          <br /> <br />
        </div>
        <div className={style.comingcontainer}>
          <div>
            <div>
              <img className={style.comingimage} src={pubg} alt="" />
            </div>
          </div>
          <div>
            <div className={style.event}>
              <br />
              <div>
                {" "}
                <h1>
                  {" "}
                  Events & <br /> Opportunities
                </h1>
              </div>
              <div className={style.line}></div>
            </div>
            <div className={style.join}>
              <br />
              <p>
                Join us for the 2024 XR Joy Hackathon, an exciting three-day
                event focused on developing innovative XR solutions that promote
                cultural integration and ethnic harmony.
              </p>
            </div>
          </div>
        </div>

        <div className={style.fricanimage}>
          <img src={qulification} alt="" />
          <img src={axr} alt="" />
          <img src={africa} alt="" />
        </div>
        <h1 className={style.happining}>Happening Right now</h1>
        <div className={style.comingcontainer}>
          <div>
            <div>
              <img className={style.comingimage} src={pubg} alt="" />
            </div>
          </div>
          <div>
            <div className={style.event}>
              <br />
              <div>
                {" "}
                <h1>
                  {" "}
                  Events & <br /> Opportunities
                </h1>
              </div>
              <div className={style.line}></div>
            </div>
            <div className={style.join}>
              <br />
              <p>
                Join us for the 2024 XR Joy Hackathon, an exciting three-day
                event focused on developing innovative XR solutions that promote
                cultural integration and ethnic harmony.
              </p>
            </div>
          </div>
        </div>
        <div className={style.comingcontainer}>
          <div>
            <div>
              <img className={style.comingimage} src={pubg} alt="" />
            </div>
          </div>
          <div>
            <div className={style.event}>
              <br />
              <div>
                {" "}
                <h1>
                  {" "}
                  Events & <br /> Opportunities
                </h1>
              </div>
              <div className={style.line}></div>
            </div>
            <div className={style.join}>
              <br />
              <p>
                Join us for the 2024 XR Joy Hackathon, an exciting three-day
                event focused on developing innovative XR solutions that promote
                cultural integration and ethnic harmony.
              </p>
            </div>
          </div>
        </div>
        <div className={style.comingcontainer}>
          <div>
            <div>
              <img className={style.comingimage} src={pubg} alt="" />
            </div>
          </div>
          <div>
            <div className={style.event}>
              <br />
              <div>
                {" "}
                <h1>
                  {" "}
                  Events & <br /> Opportunities
                </h1>
              </div>
              <div className={style.line}></div>
            </div>
            <div className={style.join}>
              <br />
              <p>
                Join us for the 2024 XR Joy Hackathon, an exciting three-day
                event focused on developing innovative XR solutions that promote
                cultural integration and ethnic harmony.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
