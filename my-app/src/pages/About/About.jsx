import "./About.css";
import Skills from "../Skills/Skills";
import Projects from "../Projects/Projects";
import Education from "../Education/Education";
import Experience from "../Experience/Experience";
import Footer from "../Footer/Footer"
const About = () => {
  return (
    <section className="about-section">
      <div className="container">
        <div className="row">
          <h1 className="about-heading">About</h1>
          <p className="about-paragraph">
            My name is Zeynab, and I am a Frontend Developer. I graduated from
            Baku State University with a degree in Informatics Teaching from
            2020 to 2024. I am continuously improving my skills in frontend
            development. My goal is to become a knowledgeable and professional
            frontend developer and create high-quality, user-focused digital
            experiences. I create modern, fast, and responsive websites.
          </p>
        </div>
      </div>

      <Education />
      <Skills />
      <Experience />
      <Projects />
      <Footer/>
    </section>
  );
};

export default About;
