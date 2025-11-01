// Projects Component 
import React from "react";

function Projects() {
  const projectList = [
    { name: "Portfolio App", desc: "My personal portfolio using React." },
    { name: "MongoDB Insert", desc: "Node.js + MongoDB connection demo." },
    { name: "Weather App", desc: "Weather forecast using API." },
    { name: "Chatbot", desc: "Simple chatbot made with JS." },
  ];

  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="project-grid">
        {projectList.map((p, i) => (
          <div className="card" key={i}>
            <h3>{p.name}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
