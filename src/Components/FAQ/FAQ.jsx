import { useState } from "react";
import "./FAQ.css";
import FAQItem from "./FAQItem";

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "What is an AI Resume Builder?",
      answer:
        "It is an AI-powered platform that helps you create professional ATS-friendly resumes within minutes.",
    },

    {
      question: "What is ATS?",
      answer:
        "ATS (Applicant Tracking System) is software used by recruiters to filter resumes before reviewing them.",
    },

    {
      question: "Can I download my resume as a PDF?",
      answer:
        "Yes. You can download your resume in high-quality PDF format with a single click.",
    },

    {
      question: "Is my personal information secure?",
      answer:
        "Yes. We use secure encryption to protect your personal information and uploaded data.",
    },

    {
      question: "Can I edit my resume later?",
      answer: "Absolutely. You can update and download your resume anytime.",
    },
  ];

  const toggleFAQ = (index) => {
    if (activeIndex === index) {
      setActiveIndex(null);
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <section className="faq" id="faq">
      <div className="container">
        <h2 className="section-title">Frequently Asked Questions</h2>

        <p className="section-subtitle">
          Find answers to the most commonly asked questions about our AI Resume
          Builder platform.
        </p>

        <div className="faq-container">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              faq={faq}
              index={index}
              activeIndex={activeIndex}
              toggleFAQ={toggleFAQ}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
