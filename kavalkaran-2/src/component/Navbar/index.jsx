import React from "react";
import logo from "../../Assets/Images/Klogo-1.png";
import "./index.css";
function Navbarcomponent() {
  return (
    <>
      <nav className="navbar navbar-expand-lg sticky-top">
        <div className="container">
          {/* Logo */}  
          <a className="navbar-brand" href="#">
            <img src={logo} alt=" Logo" height="70px" />
           
          </a>

         
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

        
          <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link " href="#">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#about">
                  About
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#service">
                  Services
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#feature">
                  Features
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#testmonials">
                  Testimonials
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Call to Action Button */}
          <div className="get-nav-style">
            <a href="#" className="btn get1-now1-btn">
              Get It Now
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbarcomponent;