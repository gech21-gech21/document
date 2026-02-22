import React from "react";
import { Link } from "react-router-dom";
import style from "../style/header.module.css";
function Header() {
  return (
    <div className={style.contaner}>
      
      <ul>
      <li><Link to="/">About</Link></li>
      <li><Link to="service">Service</Link></li>
     <li> <Link to="contact">contactus</Link></li>
      </ul>
    </div>
  );
}

export default Header;
