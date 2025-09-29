import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <img
            src="https://unsplash.com/photos/brown-water-buffalo-on-brown-wooden-log-J5ajZuPq_oM"
            alt=""
          />
          <h1>Premium Bull Skin & Horn Sublayers</h1>
          <p>
            Engineering excellence through nature's finest materials. Our
            advanced sublayer technology delivers unmatched durability,
            flexibility, and performance for industrial applications.
          </p>
          <div className="cta-buttons">
            <a href="#" className="cta-btn cta-primary">
              Explore Materials
            </a>
            <a href="#" className="cta-btn cta-secondary">
              Request Samples
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
