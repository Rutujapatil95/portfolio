import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import profile from "../assets/pexels-tara-winstead-8386434.jpg";

const Hero = () => {
  return (
    <section className="hero">

      {/* LEFT SIDE */}
      <div className="hero-content">
        <h1>
          Hi, I'm <span>Rutuja Rajaram Patil</span>
        </h1>

        <h2>
          <span className="highlight">Full Stack</span> Developer
        </h2>

        <button className="glow-btn">
          Download Resume
        </button>

        <div className="social-icons">
          <a
            href="https://github.com/yourgithub"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/yourlinkedin"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <div className="hero-image">
        <div className="glow-ring">
          <img src={profile} alt="profile" />
        </div>
      </div>

    </section>
  );
};

export default Hero;