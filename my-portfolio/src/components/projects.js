import React from "react";

import yalgud from "../assets/logoto.png";
import tracking from "../assets/trackingapp.jpg";
import snake from "../assets/snack.jpg";
import cake from "../assets/cake.jpg";
import printer from "../assets/printerapp.jpg";
import face from "../assets/facescanner.jpg";
import barcode from "../assets/barcodescanner.jpg";
import imageProcessing from "../assets/imageprocessing.jpg";
import deeplink from "../assets/deeplink.jpg";
import auth from "../assets/authentication.jpg";
import recording from "../assets/recording.jpg";
import gps from "../assets/gps.jpg";
import chatApp from "../assets/chatapplication.jpg";
import chatWeb from "../assets/chatweb.jpg";

const Projects = () => {

  const projects = [

    {
      title: "1. Yalgud Dairy Project",
      description: "Complete dairy management system with milk collection, customer records and reporting.",
      image: yalgud,
    },

    {
      title: "2. Yalgud Tracking App",
      description: "Real-time milk tracking application with data monitoring and management features.",
      image: tracking,
    },

    {
      title: "3. Snake Game App",
      description: "Interactive mobile snake game application with modern UI design.",
      image: snake,
    },

    {
      title: "4. Touchless Cake Shop Website",
      description: "Voice and gesture-controlled online cake ordering system.",
      image: cake,
    },

    {
      title: "5. Printer Application",
      description: "Custom printer management application for document printing and tracking.",
      image: printer,
    },

    {
      title: "6. Face Scanner (Python)",
      description: "Face recognition and authentication system using Python and image processing.",
      image: face,
    },

    {
      title: "7. Barcode Scanner",
      description: "QR and barcode scanning application with real-time data extraction.",
      image: barcode,
    },

    {
      title: "8. Image Processing System",
      description: "Image processing application with detection, enhancement and analysis features.",
      image: imageProcessing,
    },

    {
      title: "9. DeepLink Integration",
      description: "Deep linking system for secure navigation and authentication flows.",
      image: deeplink,
    },

    {
      title: "10. Authentication System",
      description: "Secure user authentication and authorization system implementation.",
      image: auth,
    },

    {
      title: "11. Recording App",
      description: "Audio and video recording application with storage and playback features.",
      image: recording,
    },

    {
      title: "12. Live Location GPS App",
      description: "Real-time GPS tracking and live location sharing application.",
      image: gps,
    },

    {
      title: "13. Real-Time Chat Application",
      description: "Real-time messaging app with instant communication features.",
      image: chatApp,
    },

    {
      title: "14. WhatsApp-like Chat Website",
      description: "Advanced real-time chat website with video call, image, and voice message support.",
      image: chatWeb,
    }

  ];

  return (
    <section id="projects" className="projects-section">

      <h2 className="projects-title">
        My <span>Projects</span>
      </h2>

      <div className="projects-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>

            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Projects;