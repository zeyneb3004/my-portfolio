
import "./Skills.css";
import programmer from "../../assets/image/programmer.jfif"
const Skills = () => {

  return (

 <section className="skills-section">
  <div className="container">
    <div className="row">
      <h1 className="skills-heading">Skills</h1>
    </div>

    <div className="row both-box-skills">
      <div className="one-half column skills-list-container">
        <ul className="skills-list">
          <li className="skills-list-li">JavaScript, TypeScript, React.js, Vite.js</li>
          <li className="skills-list-li">Antdesign, Flowbite, MUI, Bootstrap, React-Bootstrap</li>
          <li className="skills-list-li">TailwindCSS, SkeletonCSS, SCSS, CSS in JS (styled-components, emotion), CSS, HTML</li>
          <li className="skills-list-li">RESTful API, Responsive Design, Jquery, React-Query, Zustand</li>
          <li className="skills-list-li">Git & GitHub</li>
          <li className="skills-list-li">Figma UI/UX fundamentals</li>
          <li className="skills-list-li">Artificial Intelligence tools (ChatGPT, etc.)</li>
        </ul>
      </div>

    <div className="one-half column skills-image-container">
  <img src={programmer} alt="" className="skills-image"/>
</div>
    </div>
  </div>
</section>

  );
};

export default Skills;
