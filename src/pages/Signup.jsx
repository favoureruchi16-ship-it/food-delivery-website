
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Signup.css";
import foodImage from "../assets/images/signup-food.png";

import googleIcon from "../assets/images/google.webp";
import facebookIcon from "../assets/images/facebook.webp";


function Signup() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");

  const handleSignup = (event) => {
    event.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (!agreed) {
      setError("Please agree to the Terms of Service.");
      return;
    }

    alert("Signup successful! Welcome to FOOD.");
    navigate("/");
  };

  return (
    <div className="signup-page">
      <div className="signup-image">
        <img src={foodImage} alt="Delicious roasted chicken and vegetables" />

        <Link to="/" className="back-button">
          ← Back
        </Link>
      </div>

      <div className="signup-form-section">
        <div className="signup-form-container">
          <h1>Signup</h1>

          <div className="social-signup">
            <button
              type="button"
              onClick={() => alert("Google signup is a demo.")}
            >
              <img src={googleIcon} alt="Google" />
              Sign up with Google
            </button>

            <button
              type="button"
              onClick={() => alert("Facebook signup is a demo.")}
            >
              <img src={facebookIcon} alt="Facebook" />
              Sign up with Facebook
            </button>
          </div>

          <div className="signup-divider">
            <span>Or Sign Up with Email</span>
          </div>

          <form onSubmit={handleSignup}>
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <label>Password</label>

            <div className="password-input">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <label className="terms-checkbox">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(event) => setAgreed(event.target.checked)}
              />
              <span>
                I agree to <a href="#terms">Terms of Service</a> and{" "}
                <a href="#privacy">Privacy Policy</a>
              </span>
            </label>

            {error && <p className="signup-error">{error}</p>}

            <button type="submit" className="signup-submit">
              SIGN UP
            </button>
          </form>

          <p className="signup-login-link">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
