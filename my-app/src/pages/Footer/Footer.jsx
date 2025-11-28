import "./Footer.css";

const Footer = () => {
  return (
    <section className="about-section">
      <div className="container">
        <div className="row">
          <h1 className="about-heading">Contact</h1>
          <ul>
            <li className="footer-list">
              <a
                href="mailto:zfetullayeva90@gmail.com"
                className="footer-anchor"
              >
                <i className="fa-solid fa-user footer-icon"></i>
                zfetullayeva90@gmail.com
              </a>
            </li>
            <li className="footer-list">
              <a href="tel:+994501234567" className="footer-anchor">
                <i class="fa-solid fa-phone footer-icon"></i>+994 50 802 38 01
              </a>
            </li>
            <li className="footer-list">
              <a
                href="https://www.linkedin.com/in/zeynab-fatullayeva"
                target="_blank"
                className="footer-anchor"
              >
                <i class="fa-brands fa-linkedin footer-icon"></i>
                linkedin.com/in/linkedin.com/zeynab-fatullayeva
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Footer;
