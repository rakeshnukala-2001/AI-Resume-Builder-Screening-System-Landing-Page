import "./Features.css";

import {
  FaRobot,
  FaFileAlt,
  FaSearch,
  FaDownload,
  FaChartLine,
  FaShieldAlt,
} from "react-icons/fa";

import FeatureCard from "./FeatureCard";

function Features() {
  const features = [
    {
      icon: <FaRobot />,
      title: "AI Resume Builder",
      description:
        "Generate professional resumes in minutes using Artificial Intelligence.",
    },

    {
      icon: <FaSearch />,
      title: "ATS Optimization",
      description: "Improve your resume score with ATS-friendly suggestions.",
    },

    {
      icon: <FaFileAlt />,
      title: "Multiple Templates",
      description:
        "Choose from modern, creative and professional resume templates.",
    },

    {
      icon: <FaDownload />,
      title: "PDF Download",
      description: "Download your resume instantly in high-quality PDF format.",
    },

    {
      icon: <FaChartLine />,
      title: "Resume Analytics",
      description: "Track resume performance and identify improvement areas.",
    },

    {
      icon: <FaShieldAlt />,
      title: "Secure Platform",
      description:
        "Your personal information is encrypted and completely secure.",
    },
  ];

  return (
    <section className="features" id="features">
      <div className="container">
        <h2 className="section-title">Powerful AI Features</h2>

        <p className="section-subtitle">
          Everything you need to build, optimize and manage professional resumes
          with Artificial Intelligence.
        </p>

        <div className="features-grid">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
