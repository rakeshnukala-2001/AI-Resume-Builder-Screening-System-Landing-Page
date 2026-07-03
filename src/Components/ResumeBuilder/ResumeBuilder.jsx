import "./ResumeBuilder.css";
import resumeBuilderImage from "../../assets/images/resume-builder.png";

import { FaCheckCircle, FaArrowRight } from "react-icons/fa";

function ResumeBuilder() {
  const highlights = [
    "AI-powered Resume Generation",

    "ATS-Friendly Resume Format",

    "Professional Resume Templates",

    "One Click PDF Download",

    "Real-Time Resume Suggestions",

    "Easy Editing & Customization",
  ];

  return (
    <section className="resume-builder" id="resume-builder">
      <div className="container resume-builder-container">
        {/* Left Image */}

        <div className="resume-builder-image">
          <img src={resumeBuilderImage} alt="AI Resume Builder" />
        </div>

        {/* Right Content */}

        <div className="resume-builder-content">
          <span className="builder-tag">AI Resume Builder</span>

          <h2>Build Professional ATS-Friendly Resumes in Minutes</h2>

          <p>
            Our AI-powered Resume Builder helps you create professional resumes
            that increase your chances of getting shortlisted by recruiters and
            ATS systems.
          </p>

          <div className="builder-list">
            {highlights.map((item, index) => (
              <div className="builder-item" key={index}>
                <FaCheckCircle />

                <span>{item}</span>
              </div>
            ))}
          </div>

          <button className="builder-btn">
            Try AI Resume Builder
            <FaArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}

export default ResumeBuilder;
