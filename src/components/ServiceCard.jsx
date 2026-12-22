
import "./ServiceCard.css";

function ServiceCard({ image, title, description }) {
  return (
    <div className="service-card">
      <div className="service-image">
        <img src={image} alt={title} />
      </div>

      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default ServiceCard;
