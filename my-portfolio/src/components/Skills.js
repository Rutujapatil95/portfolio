import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaBootstrap,
  FaReact,
  FaNodeJs,
  FaPython,
  FaMobileAlt,
} from "react-icons/fa";
import { SiMongodb, SiExpress, SiVite } from "react-icons/si";

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <h2 className="skills-title">
        My <span>Skills</span>
      </h2>

      <div className="skills-container">
        <div className="skill-card">
          <FaHtml5 className="skill-icon html" />
          <h3>HTML</h3>
          <p>Structure & Semantics</p>
        </div>

        <div className="skill-card">
          <FaCss3Alt className="skill-icon css" />
          <h3>CSS</h3>
          <p>Styling & Layouts</p>
        </div>

        <div className="skill-card">
          <FaJs className="skill-icon js" />
          <h3>JavaScript</h3>
          <p>Logic & Interactivity</p>
        </div>

        <div className="skill-card">
          <FaReact className="skill-icon react" />
          <h3>React</h3>
          <p>Frontend Development</p>
        </div>

        <div className="skill-card">
          <FaMobileAlt className="skill-icon react-native" />
          <h3>React Native</h3>
          <p>Mobile App Development</p>
        </div>

        <div className="skill-card">
          <FaNodeJs className="skill-icon node" />
          <h3>Node.js</h3>
          <p>Backend Runtime</p>
        </div>

        <div className="skill-card">
          <SiExpress className="skill-icon express" />
          <h3>Express.js</h3>
          <p>Backend Framework</p>
        </div>

        <div className="skill-card">
          <SiMongodb className="skill-icon mongo" />
          <h3>MongoDB</h3>
          <p>NoSQL Database</p>
        </div>

        <div className="skill-card">
          <FaPython className="skill-icon python" />
          <h3>Python</h3>
          <p>Automation & Backend</p>
        </div>

        <div className="skill-card">
          <SiVite className="skill-icon vite" />
          <h3>Vite</h3>
          <p>Fast Build Tool</p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
