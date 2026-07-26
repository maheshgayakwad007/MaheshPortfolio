import "./CSS/Navbar.css";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">

        <div className="logo-box">
          MG
        </div>

        <div className="logo-text">
          <h2>Mahesh Gayakwad</h2>
          <p>MERN Stack Developer</p>
        </div>

      </div>

      {/* Navigation Menu */}

      <ul className={menuOpen ? "nav-links active" : "nav-links"}>

        <li>
          <a href="#">Home</a>
        </li>

        <li>
          <a href="#">About</a>
        </li>

        <li>
          <a href="#">Skills</a>
        </li>

        <li>
          <a href="#">Projects</a>
        </li>

        <li>
          <a href="#">Experience</a>
        </li>

        <li>
          <a href="#">Certificates</a>
        </li>

        <li>
          <a href="#">Resume</a>
        </li>

        <li>
          <a href="#">Contact</a>
        </li>

      </ul>

      {/* Right Side */}

      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

      <div className="right-section">

        <button className="theme-btn">
          🌙
        </button>

        <button className="resume-btn">
          Download Resume
        </button>

      </div>

    </nav>
  );
}

export default Navbar;