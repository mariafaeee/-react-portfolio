import React from "react";
import "./Navbar.css"; // matches the CSS file exactly

const NavBar = () => {
  return (
    <nav className="navbar">
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </nav>
  );
};

export default NavBar;
