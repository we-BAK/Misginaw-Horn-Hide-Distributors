// // LoginPage.jsx
// import React from "react";
// import "./LoginPage.css";

// const LoginPage = () => {
//   return (
//     <div className="login-container">
//       <div className="login-card">
//         <header className="login-header">
//           <h1 className="logo">BSH</h1>
//           <h2 className="tagline">Bull Skin & Horn</h2>
//           <p className="subtitle">Premium Leather & Quality Craftsmanship</p>
//         </header>

//         <div className="login-content">
//           <h3 className="welcome-text">Welcome Back</h3>
//           <p className="signin-text">
//             Sign in to your Bull Skin & Horn account
//           </p>

//           <form className="login-form">
//             <div className="form-group">
//               <label htmlFor="email">Email Address</label>
//               <input
//                 type="email"
//                 id="email"
//                 placeholder="your@email.com"
//                 className="form-input"
//               />
//             </div>

//             <div className="form-group">
//               <label htmlFor="password">Password</label>
//               <input
//                 type="password"
//                 id="password"
//                 placeholder="Enter your password"
//                 className="form-input"
//               />
//             </div>

//             <div className="form-options">
//               <div className="remember-me">
//                 <input type="checkbox" id="remember" />
//                 <label htmlFor="remember">Remember me</label>
//               </div>
//               <a href="#" className="forgot-password">
//                 Forgot password?
//               </a>
//             </div>

//             <button type="submit" className="signin-button">
//               Sign In
//             </button>
//           </form>
//         </div>

//         <footer className="login-footer">
//           <p>
//             Don't have an account?{" "}
//             <a href="#" className="contact-link">
//               Contact us
//             </a>
//           </p>
//         </footer>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;


// LoginPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed");
        return;
      }

      // Save token in localStorage
      localStorage.setItem("token", data.token);

      // Redirect based on role
      switch (data.role) {
        case "customer":
          navigate("/customer-dashboard");
          break;
        case "site-manager":
          navigate("/site-manager-dashboard");
          break;
        case "admin":
          navigate("/admin-dashboard");
          break;
        case "general-manager":
          navigate("/general-manager-dashboard");
          break;
        default:
          navigate("/");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <header className="login-header">
          <h1 className="logo">BSH</h1>
          <h2 className="tagline">Bull Skin & Horn</h2>
          <p className="subtitle">Premium Leather & Quality Craftsmanship</p>
        </header>

        <div className="login-content">
          <h3 className="welcome-text">Welcome Back</h3>
          <p className="signin-text">
            Sign in to your Bull Skin & Horn account
          </p>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                placeholder="your@email.com"
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                placeholder="Enter your password"
                className="form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="form-options">
              <div className="remember-me">
                <input type="checkbox" id="remember" />
                <label htmlFor="remember">Remember me</label>
              </div>
              <a href="#" className="forgot-password">
                Forgot password?
              </a>
            </div>

            {error && <p className="error-message">{error}</p>}

            <button type="submit" className="signin-button">
              Sign In
            </button>
          </form>
        </div>

        <footer className="login-footer">
          <p>
            Don't have an account?{" "}
            <a href="#" className="contact-link">
              Contact us
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
};

export default LoginPage;
