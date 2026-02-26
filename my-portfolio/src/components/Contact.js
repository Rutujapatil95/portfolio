import React from "react";
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

const Contact = () => {
  return (
    <>
      {/* CONTACT SECTION */}
      <section id="contact" className="contact-section">
        <div className="contact-container">
          <h2>
            Contact <span>Us</span>
          </h2>

          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required />
            <button type="submit">Submit</button>
          </form>
        </div>
      </section>

      {/* FOOTER SECTION */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-box">
            <h3>Get In Touch</h3>
            <p>
              <FaMapMarkerAlt /> Kolhapur
            </p>
            <p>
              <FaPhone /> 9579362501
            </p>
            <p>
              <FaEnvelope /> ruturpatil952002@gmail.com
            </p>
          </div>

          <div className="footer-box">
            <h3>Quick Links</h3>
            <a href="#about">About Us</a>
            <a href="#contact">Contact Us</a>
            <a href="#projects">Projects</a>
          </div>

          <div className="footer-box">
            <h3>Popular Links</h3>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
          </div>

          <div className="footer-box">
            <h3>Follow Links</h3>
            <div className="social-links">
              <FaGithub />
              <FaLinkedin />
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          © 2026 Rutuja Patil. All Rights Reserved.
        </div>
      </footer>
    </>
  );
};

export default Contact;
