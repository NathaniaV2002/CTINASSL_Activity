import React, { useState } from "react";
import "./Login.css";
 
function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
 
  const handleLogin = (e) => {
    e.preventDefault();
 
    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }
 
    console.log("Email:", email);
    console.log("Password:", password);
 
    alert("Login form submitted!");
  };
 
  return (
    <div className="login-container">
      <div className="login-card">
 
        <h1 className="login-logo">ShopEase</h1>
        <h2>Welcome Back!</h2>
        <p className="login-subtitle">
          Sign in to continue shopping with us.
        </p>
 
        <form onSubmit={handleLogin}>
 
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
 
          <div className="form-group">
            <label>Password</label>
            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
 
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>
 
          <div className="login-options">
            <label className="remember-me">
              <input type="checkbox" />
              Remember me
            </label>
 
            <a href="#forgot-password">
              Forgot Password?
            </a>
          </div>
 
          <button type="submit" className="login-button">
            Login
          </button>
 
        </form>
 
        <p className="signup-text">
          Don't have an account?{" "}
          <a href="/register">Sign Up</a>
        </p>
 
      </div>
    </div>
  );
}
 
export default Login;