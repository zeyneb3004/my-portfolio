import "./Experience.css";

const Experience = () => {
  return (
    <section className="exe-section">
      <div className="container">
        <div className="row">
          <h1 className="exe-heading">Work Experience</h1>
        </div>
        <div className="one-half column ">
          <ul>
            <li class="exe-item">
              <strong>Front-end Developer intern</strong> <br />
              <em>NM Soft</em>
              <br />
            </li>
            <li class="exe-item">
              <strong>Front-end Developer </strong> <br />
              <em>Freelance </em> <br /> 2024-present
            </li>
            <li class="exe-item">
              <strong>Office Software Instructor</strong> <br />
              <em>
                AG Education Academy,Next Academy,Hilat Academy
              </em> <br /> 2021-2024
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Experience;
