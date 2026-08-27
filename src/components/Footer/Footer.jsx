import "./Footer.css";

import logo from "../../assets/logo/cineverse-logo.png";

function Footer() {
  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="simple-footer">
      {/* Background Website Name */}
      <div className="footer-watermark">CINEVERSE</div>

      <div className="footer-content">
        {/* Top Section */}
        <div className="footer-top">
          {/* Logo & Description */}
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <img src={logo} alt="Cineverse" />
            </a>

            <p>
              Your gateway to unforgettable stories, iconic movies, and
              cinematic experiences.
            </p>
          </div>

          {/* Navigation */}
          <div className="footer-links">
            <h3>Explore</h3>

            <a href="#home">Home</a>
            <a href="#discover">Discover</a>
            <a href="#universe">Universe</a>
            <a href="#originals">Originals</a>
            <a href="#experience">Experience</a>
          </div>

          {/* More */}
          <div className="footer-links">
            <h3>Discover</h3>

            <a href="#about">About Us</a>
            <a href="#genres">Genres</a>
            <a href="#collections">Collections</a>
            <a href="#contact">Contact</a>
          </div>

          {/* Social */}
          <div className="footer-links">
            <h3>Follow</h3>

            <a href="#">Instagram</a>
            <a href="#">YouTube</a>
            <a href="#">Facebook</a>
            <a href="#">X / Twitter</a>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <p>© 2026 Cineverse. All rights reserved.</p>

          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
          </div>

          <button
            type="button"
            className="footer-top-button"
            onClick={handleBackToTop}
          >
            Back to top
            <span>↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
