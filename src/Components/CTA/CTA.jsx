import "./CTA.css";
import { FaArrowRight } from "react-icons/fa";

function CTA() {
  return (
    <section className="cta">
      <div className="container">
        <div className="cta-box">
          <h2>Ready to Build Your Dream Resume?</h2>

          <p>
            Join thousands of job seekers using our AI-powered Resume Builder
            and Resume Screening platform to land their dream jobs.
          </p>

          <button className="cta-btn">
            Get Started Now
            <FaArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}

export default CTA;
