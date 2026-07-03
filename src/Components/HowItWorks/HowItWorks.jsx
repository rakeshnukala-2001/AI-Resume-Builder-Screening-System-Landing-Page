import "./HowItWorks.css";

import { FaUpload, FaRobot, FaSearch, FaDownload } from "react-icons/fa";

import StepCard from "./StepCard";

function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: <FaUpload />,
      title: "Upload Details",
      description:
        "Enter your personal information, education, skills and experience.",
    },

    {
      number: "02",
      icon: <FaRobot />,
      title: "AI Resume Builder",
      description:
        "Our AI automatically generates a professional ATS-friendly resume.",
    },

    {
      number: "03",
      icon: <FaSearch />,
      title: "AI Screening",
      description:
        "The system analyzes your resume and provides optimization suggestions.",
    },

    {
      number: "04",
      icon: <FaDownload />,
      title: "Download Resume",
      description:
        "Export your polished resume as a high-quality PDF instantly.",
    },
  ];

  return (
    <section className="how-it-works" id="how-it-works">
      <div className="container">
        <h2 className="section-title">How It Works</h2>

        <p className="section-subtitle">
          Build your resume in four simple steps using our AI-powered platform.
        </p>

        <div className="steps-container">
          {steps.map((step) => (
            <StepCard
              key={step.number}
              number={step.number}
              icon={step.icon}
              title={step.title}
              description={step.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
