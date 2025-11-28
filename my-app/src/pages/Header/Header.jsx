import "./Header.css";
import Navbar from "../Navbar/Navbar";
import cvimage2 from "../../assets/image/cvimage2.jpeg";
import About from "../About/About"

const Header = () => {
  return (
    <header>
      <Navbar />
      <div className="container">
        <div className="row">
          <div className="one-half column both">
            <img src={cvimage2} alt="Zeynab" className="picture" />
          </div>
          <div className="one-half column">
            <h1 className="box-heading">Zeynab Fatullayeva</h1>
            <p className="box-paragraph">
              It was a pleasure having you visit my portfolio.
              <br />
              I’m Zeynab Fatullayeva, a passionate frontend developer with
              skills in React, CSS, and JavaScript.
              <br />
              Feel free to explore my projects and get in touch!
            </p>
            <a href="/contact" className="box-anchor">
              Contact
            </a>
          </div>
        </div>
      </div>
      <About/>
    </header>
  );
};

export default Header;
