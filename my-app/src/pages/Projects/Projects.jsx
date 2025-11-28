import "./Projects.css";

import projects from "../../assets/image/projects.jfif";
const Projects = () => {
  return (
    <section className="projects-section">
      <div className="container">
        <div className="row">
          <h1 className="projects-heading">Projects</h1>
        </div>
        <div className="one-half column projects-image-container">
          <img src={projects} alt="" className="projects-image" />
        </div>
        <div className="row both-box-projects">
          <div className="one-half column projects-list-container">
            <ul className="projects-list">
              <li className="projects-list-li">
                <a
                  href="https://github.com/zeyneb3004/todolist"
                  target="_blank"
                  className="list"
                >
                  {" "}
                  To-do App
                </a>
              </li>
                <li className="projects-list-li">
                <a
                  href="https://github.com/zeyneb3004/weather"
                  target="_blank"
                  className="list"
                >
                  {" "}
                  Weather App
                </a>
              </li>
              <li className="projects-list-li">
                <a
                  href="https://github.com/zeyneb3004/nmsoft"
                  target="_blank"
                  className="list"
                >
                  {" "}
                  NM Soft
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
