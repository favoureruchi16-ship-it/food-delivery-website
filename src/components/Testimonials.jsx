
import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import "./Testimonials.css";

import customer1 from "../assets/images/Customer 1.webp";
import customer2 from "../assets/images/Customer 2.jpg";
import customer3 from "../assets/images/Customer 3.jpg";

function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      location: "Port Harcourt",
      review:
        "The food was delicious and delivery was incredibly fast. I will definitely order again!",
      rating: 5,
      image: customer1,
    },
    {
      name: "David Williams",
      location: "Lagos",
      review:
        "Amazing service! The ordering process was simple and my food arrived fresh.",
      rating: 5,
      image: customer2,
    },
    {
      name: "Grace Okafor",
      location: "Abuja",
      review:
        "I love the variety of meals available. Everything was tasty and well packaged.",
      rating: 4,
      image: customer3,
    },
  ];

  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((previous) => (previous + 1) % testimonials.length);
  };

  const previous = () => {
    setCurrent(
      (previous) =>
        (previous - 1 + testimonials.length) % testimonials.length
    );
  };

  const customer = testimonials[current];

  return (
    <section className="testimonials">
      <div className="testimonial-heading">
        <p>TESTIMONIALS</p>
        <h2>What Our Customers Say</h2>
        <span>
          Don't just take our word for it. Hear from our customers.
        </span>
      </div>

      <div className="testimonial-card">
        <div className="customer-avatar">
          <img src={customer.image} alt={customer.name} />
        </div>

        <div className="customer-rating">
          {Array.from({ length: customer.rating }).map((_, index) => (
            <Star
              key={index}
              size={18}
              fill="#ffb800"
              color="#ffb800"
            />
          ))}
        </div>

        <p className="customer-review">
          "{customer.review}"
        </p>

        <h3>{customer.name}</h3>
        <span>{customer.location}</span>

        <div className="testimonial-buttons">
          <button onClick={previous} aria-label="Previous review">
            <ChevronLeft />
          </button>

          <button onClick={next} aria-label="Next review">
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
