import React from "react";
import "./App.css";

export default function App() {
  return (
    <div className="container">

      <header>
        <h1>Dabbeta Thirupathi</h1>
        <p>IT Student | Developer | ML Enthusiast</p>

        <div className="links">
          <a href="https://github.com/DabbetaThirupathi" target="_blank">GitHub</a>
          <a href="https://www.linkedin.com/in/dabbeta-thirupathi-7049362b4/" target="_blank">LinkedIn</a>
        </div>
      </header>

      <section>
        <h2>About Me</h2>
        <p>
          3rd-year IT student passionate about software development,
          cybersecurity, and machine learning.
        </p>
      </section>

      <section>
        <h2>Projects</h2>

        <div className="card">
          <h3>Secure Download Link Verifier</h3>
          <p>Detects malicious links using SSL and domain checks.</p>
          <a href="https://github.com/DabbetaThirupathi/Cyber-sec-pro" target="_blank">View Project</a>
        </div>

        <div className="card">
          <h3>Bank Customer Churn Prediction</h3>
          <p>Machine learning model with 86.2% accuracy.</p>
          <a href="https://github.com/DabbetaThirupathi/FUTURE_ML_02" target="_blank">View Project</a>
        </div>

      </section>

      <section>
        <h2>Skills</h2>
        <p>Python, React, SQL, Power BI, Java, MongoDB</p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>Email: dabbetathirupathi012@gmail.com</p>
      </section>

    </div>
  );
}