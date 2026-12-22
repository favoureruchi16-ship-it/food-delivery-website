
import { ArrowRight, Play, Clock3, Star } from "lucide-react";
import "./Hero.css";

import heroImage from "../assets/images/hero-food.jpg";
import orangeImage from "../assets/images/orange.jpg";
import burgerImage from "../assets/images/american-burger.jpg";
import strawberryImage from "../assets/images/strawberry.png";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-label">
          <img src={strawberryImage} alt="" />
          More than Faster
        </p>

        <h1>
          Be The Fastest In Delivering Your <span>Food</span>
        </h1>

        <p className="hero-description">
          Our job is to filling your tummy with delicious food
          and with fast and free delivery.
        </p>

        <div className="hero-buttons">
          <button className="order-button">
            Order Now <ArrowRight size={18} />
          </button>

          <button className="process-button">
            <span><Play size={15} fill="currentColor" /></span>
            Order Process
          </button>
        </div>
      </div>

      <div className="hero-image-area">
        <img
          src={heroImage}
          alt="Woman holding food"
          className="hero-main-image"
        />

        <div className="hero-orange-card">
          <img src={orangeImage} alt="Fresh orange" />
          <h4>Fresh Orange</h4>
          <p className="orange-price">₦1,500</p>
          <p className="orange-shipping">Free Shipping</p>
        </div>

        <div className="hero-delivery-card">
          <div className="delivery-icon">
            <Clock3 size={23} />
          </div>
          <div>
            <h4>Delivery</h4>
            <p>30 Minutes</p>
          </div>
        </div>

        <div className="hero-burger-card">
          <img src={burgerImage} alt="American burger" />

          <div className="burger-details">
            <h4>American Burger</h4>
            <div className="burger-rating">
              <Star size={14} fill="currentColor" />
              <span>4.5</span>
            </div>
            <p>₦4,500</p>
          </div>

          <div className="burger-small-images">
            <img src={burgerImage} alt="Burger" />
            <img src={burgerImage} alt="Burger" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
