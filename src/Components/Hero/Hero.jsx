import "./Hero.css";
import heroImage from "../../assets/images/hero-image.png";
import { FaArrowRight, FaPlayCircle } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="container hero-container">
        {/* Left Content */}

        <div className="hero-content">
          <span className="hero-badge">🚀 AI Powered Resume Platform</span>

          <h1>
            Build ATS-Friendly Resumes with AI &<span> Get Hired Faster</span>
          </h1>

          <p>
            Create professional resumes, optimize them for ATS, and screen
            candidates using Artificial Intelligence. Everything you need in one
            platform.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Get Started
              <FaArrowRight />
            </button>

            <button className="secondary-btn">
              <FaPlayCircle />
              Learn More
            </button>
          </div>

          {/* Stats */}

          <div className="hero-stats">
            <div className="stat-card">
              <h2>50K+</h2>
              <p>Resumes Built</p>
            </div>

            <div className="stat-card">
              <h2>95%</h2>
              <p>ATS Score</p>
            </div>

            <div className="stat-card">
              <h2>10K+</h2>
              <p>Happy Users</p>
            </div>
          </div>
        </div>

        {/* Right Image */}

        <div className="hero-image">
          <img src={heroImage} alt="AI Resume Builder" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
