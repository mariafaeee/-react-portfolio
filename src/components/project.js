import React from "react";

//MY PROJECTS
const projects = [
  {
    img: process.env.PUBLIC_URL + "/images/UX EGL.png",
    title: "Easy Go Local (UI/UX)",
    shortDesc: "Group project",             
    fullDesc: "Easy Go Local is a mobile app that helps local fruit sellers connect with nearby buyers...", // popup description
  },
  {
    img: process.env.PUBLIC_URL + "/images/UI LT.jpg",
    title: "LipaTrax (UI/UX)",
    shortDesc: "By-pair project",
    fullDesc: "LipaTrax is a traffic management app designed to help commuters track traffic in Lipa City...",
  },
  {
    img: process.env.PUBLIC_URL + "/images/BP.png",
    title: "Brochure (Women Harassment)",
    shortDesc: "Individual project",
    fullDesc: "This project involves creating a brochure to raise awareness about women harassment and safety measures...",
  },
];

const Projects = ({ showDetails }) => {
  return (
    <div className="projects-container">
      <h2>My Projects</h2>
      <div className="projects-grid">
        {projects.map((proj, index) => (
          <div key={index} className="project-card">
            <img src={proj.img} alt={proj.title} />
            <h3>{proj.title}</h3>
            <p>{proj.shortDesc}</p> {/* short description under title */}
            <button
              className="learn-more"
              onClick={() => showDetails(proj.title, proj.fullDesc)} 
            >
              Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
