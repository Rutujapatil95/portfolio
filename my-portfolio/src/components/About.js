import React from "react";
import profile from "../assets/photo.png";

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">

        {/* LEFT IMAGE */}
        <div className="about-image">
          <div className="about-glow">
            <img src={profile} alt="profile" />
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="about-content">
          <h2>
            About <span>Me</span>
          </h2>

          <h4>Full Stack Developer</h4>

          <p>
            I am a passionate full stack developer with hands-on experience in 
            React, Node.js, Express, MongoDB, and React Native. I enjoy building 
            responsive, user-friendly web and mobile applications while working 
            across both frontend and backend technologies.
          </p>

          <p>
            I also have experience working with Python for backend logic, 
            automation, and problem-solving tasks. My focus is on writing 
            clean, maintainable, and scalable code that delivers efficient 
            solutions.
          </p>

          <p>
            As a fresher, I am eager to learn, adapt to new technologies, 
            and continuously improve my development skills. I look forward 
            to contributing to a collaborative and innovative development team.
          </p>

        </div>
      </div>
    </section>
  );
};

export default About;