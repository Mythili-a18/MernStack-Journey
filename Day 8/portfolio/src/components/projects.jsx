import { useState } from "react";
import "../styles/Projects.css";

function Projects() {
  const [show, setShow] = useState(false);

  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>

      <div className="card">
        <h3>Fake WiFi Detection</h3>

        {show && (
          <p>
            Detects fake networks and alerts users using machine learning.
          </p>
        )}

        <button onClick={() => setShow(!show)}>
          {show ? "Show Less" : "Show More"}
        </button>
      </div>

      <div className="card">
        <h3>Face Recognition Attendance</h3>
        <p>AI-based attendance tracking system.</p>
      </div>

      <div className="card">
        <h3>Fire Protection System</h3>
        <p>IoT system that detects fire and sends alerts.</p>
      </div>
    </section>
  );
}

export default Projects;