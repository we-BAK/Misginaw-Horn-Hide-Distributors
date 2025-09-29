import React from "react";
import "./Header.css";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";



  
const Header = () => {
   const navigate = useNavigate();
  const login = () => {
    navigate("/LoginPage");
  };
  
  return (
    <header>
      <div className="container">
        <div className="header-content">
          <div className="logo">
            Bull<span>Materials</span>
          </div>
          <nav>
            <ul>
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="/manager">Manger</a>
              </li>
              <li>
                <a href="/site">SiteManager</a>
              </li>

              {/* <Link to="/"> Manager</Link> */}
              {/* <Link to="/"> Site Manager</Link> */}
            </ul>
          </nav>
          <button onClick={login} className="login-btn">
            Login
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
