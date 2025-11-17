import React from "react";
import './index.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faPhone, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import logo from "../../Asset/images/Klogo-1.png";
import { faFacebookF, faXTwitter, faInstagram, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';



function Navbar() {

    return (
        <>

            <nav className="navbar first-navbar">
                <div className="container">
                    <span className="me-3 first-nav-p"><FontAwesomeIcon icon={faLocationDot} className="navbar-location" /> 123 Street, Perungalathur ,chennai</span>
                    <form className="d-flex gap-2" role="search">
                        <FontAwesomeIcon icon={faPhone} className="navbar-location" /> +012 345 6789
                        <FontAwesomeIcon icon={faEnvelope} className="navbar-location" />  mailto:info@example.com
                    </form>
                </div>
            </nav>

            <nav class="navbar navbar-expand-lg bg-white shadow-sm sticky-top">
                <div class="container">
                    <a class="navbar-brand" href="#">
                        <img src={logo} alt="Bk"  height={'60px'} width={'170px'} />
                    </a>

                    <button
                        class="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav"
                        aria-controls="navbarNav"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span class="navbar-toggler-icon"></span>
                    </button>

                    
                    <div class="collapse navbar-collapse justify-content-end" id="navbarNav">
                        <ul class="navbar-nav">
                            <li class="nav-item">
                                <a class="nav-link" href="#">Home</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" href="#about" >About</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" href="#service">Services</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" href="#feature">Features</a>
                            </li>
                            {/* <li class="nav-item">
                                <a class="nav-link" href="#">Products</a>
                            </li> */}
                           
                            <li class="nav-item">
                                <a class="nav-link" href="#contact-us">Contact</a>
                            </li>
                        </ul>

                        
                        <div class="d-flex">
                            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" class="text-success">
                                <div class="rounded-circle bg-light p-2">
                                    <FontAwesomeIcon icon={faFacebookF} className="facebook-icon social-icon" />
                                </div>
                            </a>
                            <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer" class="text-success">
                                <div class="rounded-circle bg-light p-2">
                                    <FontAwesomeIcon icon={faXTwitter} className="twitter-icon social-icon" />
                                </div>
                            </a>
                            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" class="text-success">
                                <div class="rounded-circle bg-light p-2">
                                    <FontAwesomeIcon icon={faInstagram} className="instagram-icon social-icon" />
                                </div>
                            </a>
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" class="text-success">
                                <div class="rounded-circle bg-light p-2">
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
