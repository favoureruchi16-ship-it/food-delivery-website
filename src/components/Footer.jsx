
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-container">

        <div className="footer-about">
          <Link to="/" className="footer-logo">
            F<span>OO</span>D
          </Link>

          <p>
            Delivering delicious meals to your doorstep.
            Fresh food, fast delivery and great service.
          </p>

          <div className="footer-socials">
            <a href="#instagram">Instagram</a>
            <a href="#facebook">Facebook</a>
            <a href="#twitter">Twitter</a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <a href="#menu">Our Menu</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-links">
          <h3>Account</h3>
          <Link to="/login">Sign In</Link>
          <Link to="/signup">Create Account</Link>
          <a href="#terms">Terms & Conditions</a>
          <a href="#privacy">Privacy Policy</a>
        </div>

        <div className="footer-newsletter">
          <h3>Contact Us</h3>

          <p><Mail size={16} /> info@fooddelivery.com</p>
          <p><Phone size={16} /> +234 800 000 0000</p>
          <p><MapPin size={16} /> Port Harcourt, Nigeria</p>

          <h3 className="newsletter-title">Newsletter</h3>

          <p>Subscribe to receive updates and special offers.</p>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              alert("Thank you for subscribing!");
              event.target.reset();
            }}
          >
            <input
              type="email"
              placeholder="Enter your email"
              required
            />
            <button type="submit">Subscribe</button>
          </form>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 FOOD. All rights reserved.</p>
        <p>Made with care for food lovers.</p>
      </div>
    </footer>
  );
}

export default Footer;
