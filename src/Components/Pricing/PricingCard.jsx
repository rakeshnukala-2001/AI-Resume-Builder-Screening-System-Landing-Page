import { FaCheckCircle } from "react-icons/fa";

function PricingCard({ plan }) {
  return (
    <div className={`pricing-card ${plan.featured ? "active" : ""}`}>
      {plan.featured && <div className="popular-badge">Most Popular</div>}

      <h3>{plan.title}</h3>

      <h2>{plan.price}</h2>

      <div className="pricing-features">
        {plan.features.map((feature, index) => (
          <div className="pricing-feature" key={index}>
            <FaCheckCircle />
            <span>{feature}</span>
          </div>
        ))}
      </div>

      <button className="pricing-btn">{plan.button}</button>
    </div>
  );
}

export default PricingCard;
