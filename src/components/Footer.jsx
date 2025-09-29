import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>BullMaterials</h3>
            <p>
              Leading the industry in premium bull skin and horn sublayer
              technology. Crafting excellence through innovative materials
              engineering.
            </p>
            <span className="iso-badge">ISO 9001 Certified</span>
          </div>
          <div className="footer-section">
            <h3>Products</h3>
            <ul>
              <li>
                <a href="#">Bull Skin Sublayers</a>
              </li>
              <li>
                <a href="#">Horn Components</a>
              </li>
              <li>
                <a href="#">Custom Materials</a>
              </li>
              <li>
                <a href="#">Technical Sheets</a>
              </li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Company</h3>
            <ul>
              <li>
                <a href="#">About Us</a>
              </li>
              <li>
                <a href="#">Quality Standards</a>
              </li>
              <li>
                <a href="#">Sustainability</a>
              </li>
              <li>
                <a href="#">Careers</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 BullMaterials. All rights reserved.</p>
          <div>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
