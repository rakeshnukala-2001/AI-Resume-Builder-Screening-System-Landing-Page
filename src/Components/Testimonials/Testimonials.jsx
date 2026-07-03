import "./Testimonials.css";

import TestimonialCard from "./TestimonialCard";

import user1 from "../../assets/images/testimonial1.jpg";
import user2 from "../../assets/images/testimonial2.jpg";
import user3 from "../../assets/images/testimonial3.jpg";

function Testimonials() {
  const testimonials = [
    {
      image: user1,
      name: "Rahul Sharma",
      role: "Software Engineer",
      review:
        "This AI Resume Builder helped me create a professional resume within minutes. My ATS score improved significantly and I received multiple interview calls.",
    },

    {
      image: user2,
      name: "Priya Reddy",
      role: "UI/UX Designer",
      review:
        "The AI Screening feature gave valuable suggestions to optimize my resume. The platform is easy to use and highly recommended.",
    },

    {
      image: user3,
      name: "Arjun Kumar",
      role: "Data Analyst",
      review:
        "Excellent platform with modern templates and instant resume analysis. I landed my dream job using this resume.",
    },
  ];

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <h2 className="section-title">What Our Users Say</h2>

        <p className="section-subtitle">
          Thousands of professionals trust our AI-powered platform to build
          better resumes and get hired faster.
        </p>

        <div className="testimonials-grid">
          {testimonials.map((user, index) => (
            <TestimonialCard
              key={index}
              image={user.image}
              name={user.name}
              role={user.role}
              review={user.review}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
