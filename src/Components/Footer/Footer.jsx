import "./Footer.css";

import { FaFacebook, FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container footer-container">
        <div className="footer-about">
          <h2>AI Resume Builder</h2>

          <p>
            Build professional ATS-friendly resumes and improve your chances of
            getting hired with Artificial Intelligence.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="#hero">Home</a>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>

          <p>Email: support@airesume.com</p>

          <p>Phone: +91 9876543210</p>

          <div className="social-icons">
            <a href="#">
              <FaFacebook />
            </a>

            <a href="#">
              <FaTwitter />
            </a>

            <a href="#">
              <FaLinkedin />
            </a>

            <a href="#">
              <FaGithub />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 AI Resume Builder & Screening System. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
