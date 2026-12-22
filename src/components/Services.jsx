
import ServiceCard from "./ServiceCard";
import "./Services.css";

import easyOrder from "../assets/images/easy-order.jpg";
import fastDelivery from "../assets/images/fast-delivery.jpg";
import bestQuality from "../assets/images/best-quality.jpg";

function Services() {
  const services = [
    {
      image: easyOrder,
      title: "Easy To Order",
      description: "You only need a few steps to order your favourite food.",
    },
    {
      image: fastDelivery,
      title: "Fastest Delivery",
      description: "Our delivery partners ensure your food arrives quickly.",
    },
    {
      image: bestQuality,
      title: "Best Quality",
      description: "We provide fresh, delicious and high-quality meals.",
    },
  ];

  return (
    <section className="services" id="services">
      <div className="services-heading">
        <p>WHAT WE SERVE</p>
        <h2>Your Favourite Food Delivery Partner</h2>
      </div>

      <div className="services-container">
        {services.map((service, index) => (
          <ServiceCard
            key={index}
            image={service.image}
            title={service.title}
            description={service.description}
          />
        ))}
      </div>
    </section>
  );
}

export default Services;
