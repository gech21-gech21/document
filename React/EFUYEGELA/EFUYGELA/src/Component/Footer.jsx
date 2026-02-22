import React from "react";
import instagram from "../image/instagram.png";
import tiwtter from "../image/tiwtter.png";

import style from "../style/footter.module.css";
function Footer() {
  return (
    <div className={style.footercontainar}>
      <div className={style.nextcontainer}>
        <div>
          <br />
          <br />
          <h1>EFUYEGELA</h1> <br />
          <br />
          <p>Copyright @ 2024 EFUYEGELA Inc.</p>
          <p>All rights reserved</p>
          <br />
          <br />
          <img
            className={style.imageicon}
            src={instagram}
            alt=" instagram icon"
          />
          <img className={style.imageicon} src={tiwtter} alt=" tiwtter icon" />
        </div>
        <br />
        <div className={style.support}>
          <h2>Support</h2>
          <br />
          <br />
          <ul>
            <li>Help center</li>
            <li>Terms of services</li>
            <li>Legal</li>
            <li>Privacy policy</li>
            <br />
          </ul>
        </div>
      </div>
      <div className={style.leftside}>
        <br />
        <br />
        <div>
          <h1>Company</h1>
          <br />
          <br />
          <ul>
            <li>About us</li>
            <li>Blog</li>
            <li>Contact us </li>
            <li>Tistimonias</li>
          </ul>
          <br />
          <br />
        </div>
        <br />
        <div>
          <h1>Stay up to date</h1>
          <br />
          <input
            type="Email"
            className={style.emailinput}
            placeholder="Your email account"
          />
        </div>
      </div>
    </div>
  );
}

export default Footer;
