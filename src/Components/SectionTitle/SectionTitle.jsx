import "./SectionTitle.css";

function SectionTitle({ title, subtitle }) {
  return (
    <div className="section-heading">
      <h2 className="section-title">{title}</h2>
      <p className="section-subtitle">{subtitle}</p>
    </div>
  );
}
export default SectionTitle;
