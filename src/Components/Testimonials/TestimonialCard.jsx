import "./Testimonials.css";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

function TestimonialCard({ image, name, role, review }) {
  return (
    <div className="testimonial-card">
      <FaQuoteLeft className="quote-icon" />

      <p className="review">{review}</p>

      <div className="rating">
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </div>

      <div className="user-info">
        <img src={image} alt={name} />

        <div>
          <h4>{name}</h4>

          <span>{role}</span>
        </div>
      </div>
    </div>
  );
}

export default TestimonialCard;
