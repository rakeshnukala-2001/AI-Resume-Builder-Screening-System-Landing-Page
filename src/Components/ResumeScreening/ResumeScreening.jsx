import "./ResumeScreening.css";
import { FaCheckCircle, FaArrowRight } from "react-icons/fa";

function ResumeScreening() {
  const highlights = [
    "AI Resume Score Analysis",
    "Keyword Matching",
    "ATS Compatibility Check",
    "Skills Gap Identification",
    "Recruiter Friendly Suggestions",
    "Instant Screening Report",
  ];

  return (
    <section className="resume-screening" id="resume-screening">
      <div className="container resume-screening-container">
        {/* Left Content */}

        <div className="resume-screening-content">
          <span className="screening-tag">AI Resume Screening</span>

          <h2>Analyze Your Resume Before Applying for Jobs</h2>

          <p>
            Our AI-powered Resume Screening system evaluates your resume against
            ATS standards and recruiter expectations. Receive instant feedback
            and improve your chances of getting shortlisted.
          </p>

          <div className="screening-list">
            {highlights.map((item, index) => (
              <div className="screening-item" key={index}>
                <FaCheckCircle />

                <span>{item}</span>
              </div>
            ))}
          </div>

          <button className="screening-btn">
            Start Resume Screening
            <FaArrowRight />
          </button>
        </div>

        {/* Right Dashboard */}

        <div className="screening-dashboard">
          <div className="dashboard-header">
            <h3>AI Screening Report</h3>

            <span className="status-badge">Passed ✓</span>
          </div>

          <div className="dashboard-item">
            <span>ATS Score</span>
            <strong>92%</strong>
          </div>

          <div className="dashboard-item">
            <span>Keyword Match</span>
            <strong>18 / 20</strong>
          </div>

          <div className="dashboard-item">
            <span>Skills Match</span>
            <strong>89%</strong>
          </div>

          <div className="dashboard-item">
            <span>Grammar</span>
            <strong>Excellent</strong>
          </div>

          <div className="dashboard-item">
            <span>Readability</span>
            <strong>High</strong>
          </div>

          <div className="dashboard-item">
            <span>Overall Rating</span>
            <strong>⭐⭐⭐⭐⭐</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ResumeScreening;
