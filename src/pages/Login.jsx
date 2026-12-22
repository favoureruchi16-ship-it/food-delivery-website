
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

import foodImage from "../assets/images/signup-food.png";
import googleIcon from "../assets/images/google.webp";
import facebookIcon from "../assets/images/facebook.webp";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (event) => {
    event.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    alert("Login successful! Welcome back.");
    navigate("/");
  };

  return (
    <div className="login-page">
      <div className="login-image">
        <img src={foodImage} alt="Delicious food" />

        <Link to="/" className="back-button">
          ← Back
        </Link>
      </div>

      <div className="login-form-section">
        <div className="login-form-container">
          <h1>Login</h1>

          <div className="social-login">
            <button type="button" onClick={() => alert("Google login is a demo.")}>
              <img src={googleIcon} alt="Google" />
              Login with Google
            </button>

            <button type="button" onClick={() => alert("Facebook login is a demo.")}>
              <img src={facebookIcon} alt="Facebook" />
              Login with Facebook
            </button>
          </div>

          <div className="login-divider">
            <span>Or Login with Email</span>
          </div>

          <form onSubmit={handleLogin}>
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <label>Password</label>

            <div className="login-password-input">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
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

            <div className="login-options">
              <label>
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) => setRememberMe(event.target.checked)}
                />
                Remember Me
              </label>

              <button
                type="button"
                onClick={() => alert("Password recovery is not available in this demo.")}
              >
                Forgot Password?
              </button>
            </div>

            {error && <p className="login-error">{error}</p>}

            <button type="submit" className="login-submit">
              LOGIN
            </button>
          </form>

          <p className="login-signup-link">
            Don't have an account? <Link to="/signup">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
