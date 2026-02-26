import React, { useState } from "react";
import { FaBars } from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">

        <div className="logo">
          Rutuja’s Portfolio
        </div>

        <div className={`nav-links ${open ? "active" : ""}`}>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <FaBars className="menu-icon" onClick={() => setOpen(!open)} />

      </div>
    </nav>
  );
};

export default Navbar;