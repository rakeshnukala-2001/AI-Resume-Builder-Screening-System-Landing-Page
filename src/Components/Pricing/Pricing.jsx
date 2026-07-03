import "./Pricing.css";
import { FaCheckCircle } from "react-icons/fa";

function Pricing() {
  const plans = [
    {
      title: "Basic",
      price: "Free",
      features: [
        "1 Resume Template",
        "Basic AI Suggestions",
        "PDF Download",
        "Community Support",
      ],
      button: "Get Started",
      featured: false,
    },

    {
      title: "Professional",
      price: "₹499 / Month",
      features: [
        "Unlimited Resume Templates",
        "Advanced AI Resume Builder",
        "ATS Resume Analysis",
        "Resume Screening",
        "Priority Support",
      ],
      button: "Choose Plan",
      featured: true,
    },

    {
      title: "Enterprise",
      price: "Contact Us",
      features: [
        "Everything in Professional",
        "Team Management",
        "Recruiter Dashboard",
        "Bulk Resume Screening",
        "24/7 Dedicated Support",
      ],
      button: "Contact Sales",
      featured: false,
    },
  ];

  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <h2 className="section-title">Pricing Plans</h2>

        <p className="section-subtitle">
          Choose the perfect plan for your career growth.
        </p>

        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={plan.featured ? "pricing-card active" : "pricing-card"}
            >
              {plan.featured && (
                <span className="popular-badge">Most Popular</span>
              )}

              <h3>{plan.title}</h3>

              <h2>{plan.price}</h2>

              <div className="pricing-features">
                {plan.features.map((feature, i) => (
                  <div className="pricing-feature" key={i}>
                    <FaCheckCircle />

                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <button className="pricing-btn">{plan.button}</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;
