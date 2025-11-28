import "./Education.css";

const Education = () => {
  return (
    <section className="edu-section">
      <div className="container">
        <div className="row">
          <h1 className="edu-heading">Education</h1>
        </div>
        <div className="one-half column">
          <ul>
            <li class="edu-item">
              <strong>Baku State University</strong> <br />
              <em>
                Faculty of Applied Mathematics and Cybernetics — GPA: 80{" "}
              </em>{" "}
              <br />
              2020-2024
            </li>
            <li class="edu-item">
              <strong>Front-end Developer Instructor Reference </strong> <br />
              <em>Nuriyya Ruslanovna </em> <br /> 2024-2025
            </li>
            <li class="edu-item">
              <strong>English improvement</strong> <br />
              <em>Zerv Academy</em> <br /> 2023-2024
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Education;
