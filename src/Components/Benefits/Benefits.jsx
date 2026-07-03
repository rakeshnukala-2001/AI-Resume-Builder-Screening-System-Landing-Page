import "./Benefits.css";

import {
  FaUserTie,
  FaClock,
  FaRocket,
  FaShieldAlt,
  FaChartLine,
  FaGlobe,
} from "react-icons/fa";

import BenefitCard from "./BenefitCard";

function Benefits() {
  const benefits = [
    {
      icon: <FaUserTie />,
      title: "Professional Resume",
      description:
        "Create recruiter-friendly resumes that leave a lasting impression.",
    },

    {
      icon: <FaClock />,
      title: "Save Time",
      description:
        "Generate a complete resume within minutes using AI automation.",
    },

    {
      icon: <FaRocket />,
      title: "Increase Hiring Chances",
      description: "Optimize your resume to improve interview opportunities.",
    },

    {
      icon: <FaShieldAlt />,
      title: "Secure Platform",
      description:
        "Your personal information is protected with secure encryption.",
    },

    {
      icon: <FaChartLine />,
      title: "ATS Optimization",
      description: "Improve ATS compatibility with AI-powered recommendations.",
    },

    {
      icon: <FaGlobe />,
      title: "Access Anywhere",
      description: "Create, edit and download resumes from any device anytime.",
    },
  ];

  return (
    <section className="benefits" id="benefits">
      <div className="container">
        <h2 className="section-title">Why Choose Our Platform?</h2>

        <p className="section-subtitle">
          Discover how our AI-powered platform helps job seekers build better
          resumes and improve their chances of getting hired.
        </p>

        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <BenefitCard
              key={index}
              icon={benefit.icon}
              title={benefit.title}
              description={benefit.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Benefits;
