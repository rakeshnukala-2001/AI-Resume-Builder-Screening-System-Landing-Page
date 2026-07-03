import { FaPlus, FaMinus } from "react-icons/fa";

function FAQItem({ faq, activeIndex, index, toggleFAQ }) {
  return (
    <div className="faq-item">
      <div className="faq-question" onClick={() => toggleFAQ(index)}>
        <h3>{faq.question}</h3>

        <span>{activeIndex === index ? <FaMinus /> : <FaPlus />}</span>
      </div>

      {activeIndex === index && (
        <div className="faq-answer">
          <p>{faq.answer}</p>
        </div>
      )}
    </div>
  );
}

export default FAQItem;
