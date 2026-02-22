import React from "react";
import { Link } from "react-router-dom";
import logo from "../image/logo-Ypb5xlzO.svg";
import "../style/header.css";

function Header() {
  return (
    <header className="header-container"> 
      <div className="nav-links">
        <img src={logo} alt="EFUYGELA Logo" className="logo" />
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/philosophy" className="nav-link">Philosophy</Link>
        <Link to="/project" className="nav-link">Project</Link>
        <Link to="/community" className="nav-link">Community</Link>
        <Link to="/aggregation" className="nav-link">Aggregation</Link>
      </div>
      <Link to="/contactus" className="contact-button">Contact Us</Link>
    </header>
  );
}

export default Header;