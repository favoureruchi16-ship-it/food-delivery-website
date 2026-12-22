
import { ArrowRight, Mail, Lock } from "lucide-react";
import "./AppPromotion.css";

import googlePlay from "../assets/images/google-play.webp";
import appStore from "../assets/images/app-store.webp";

function AppPromotion() {
  return (
    <section className="app-promotion">
      <div className="app-promotion-content">
        <p className="app-label">DOWNLOAD OUR APP</p>

        <h2>
          Get The Best Experience With Our
          <span> Mobile App</span>
        </h2>

        <p className="app-description">
          Order your favourite meals easily, track your orders
          and enjoy fast food delivery wherever you are.
        </p>

        <div className="app-download-buttons">
          <a href="#google-play" className="store-button">
            <img src={googlePlay} alt="Get it on Google Play" />
          </a>

          <a href="#app-store" className="store-button">
            <img src={appStore} alt="Download on the App Store" />
          </a>
        </div>
      </div>

      <div className="app-promotion-image">
        <div className="phone-placeholder">
          <div className="phone-notch"></div>

          <div className="phone-signup">
            <h3>F<span>OO</span>D</h3>
            <h4>Create Account</h4>
            <p>Sign up to get started</p>

            <div className="phone-social-buttons">
              <button>Google</button>
              <button>Facebook</button>
            </div>

            <div className="phone-divider">OR</div>

            <label>Email Address</label>
            <div className="phone-input">
              <Mail size={14} />
              <span>Enter your email</span>
            </div>

            <label>Password</label>
            <div className="phone-input">
              <Lock size={14} />
              <span>Enter your password</span>
            </div>

            <div className="phone-terms">
              <span className="phone-checkbox"></span>
              <span>I agree to the Terms and Conditions</span>
            </div>

            <button className="phone-signup-button">
              SIGN UP
            </button>

            <p className="phone-login-text">
              Already have an account? <strong>Login</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AppPromotion;
