import React from "react";
import './index.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faPhone, faEnvelope, faAngleDown } from '@fortawesome/free-solid-svg-icons';
import logo from "../../Assets/Images/Klogo.jpg";
import { NavLink, useLocation } from "react-router-dom";
import { faFacebookF, faXTwitter, faInstagram, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';

function Navbar() {
    const location = useLocation();
    const isActive = ['/personal-loan', '/home-loan', '/business-loan', '/property-loan'
        , '/auto-loan', '/machinery-loan', '/education-loan', '/gold-loan'].includes(location.pathname);

    return (
        <>

            <nav className="navbar first-navbar">
                <div className="container">
                    <span className="me-3 first-nav-p"><FontAwesomeIcon icon={faLocationDot} className="navbar-location" /> 123 Street, Perungalathur ,chennai</span>
                    <form className="d-flex gap-2" role="search">
                        <FontAwesomeIcon icon={faPhone} className="navbar-location" /> +91  99999 00000
                        <FontAwesomeIcon icon={faEnvelope} className="navbar-location" />  info@example.com
                    </form>
                </div>
            </nav>

            <nav className="navbar navbar-expand-lg bg-white shadow-sm sticky-top">
                <div className="container">
                    <a className="navbar-brand" href="#">
                        <img src={logo} alt="Bk"  height={'60px'} width={'170px'} />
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

                    {/* <!-- Navbar Links --> */}
                    <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
                        <ul className="navbar-nav">
                            <li className="nav-item">
                                <a className="nav-link" href="#">Home</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#/about">About</a>
                            </li>
                           
                            <li className="nav-item">
                                <a className="nav-link" href="#/features">Features</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#services">Services</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#products">Products</a>
                            </li>
                           
                            <li className="nav-item">
                                <a className="nav-link" href="#/contact">Contact</a>
                            </li>
                        </ul>

                        {/* <!-- Social Media Icons (Now inside the collapsible section) --> */}
                        <div className="d-flex">
                            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="text-success">
                                <div className="rounded-circle bg-light p-2">
                                    <FontAwesomeIcon icon={faFacebookF} className="facebook-icon social-icon" />
                                </div>
                            </a>
                            <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer" className="text-success">
                                <div className="rounded-circle bg-light p-2">
                                    <FontAwesomeIcon icon={faXTwitter} className="twitter-icon social-icon" />
                                </div>
                            </a>
                            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="text-success">
                                <div className="rounded-circle bg-light p-2">
                                    <FontAwesomeIcon icon={faInstagram} className="instagram-icon social-icon" />
                                </div>
                            </a>
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-success">
                                <div className="rounded-circle bg-light p-2">
                                    <FontAwesomeIcon icon={faLinkedinIn} className="linked-in-icon social-icon" />
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            </nav>

        </>
    );
}

export default Navbar;
