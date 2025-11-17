import React from "react";
import './index.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhoneVolume, faEnvelope, faLocationDot } from '@fortawesome/free-solid-svg-icons';

function ContactUs() {

    return (
        <>
            <div className="container">
                <p className="aboutus-header" id="contact">CONTACT US</p>

                <p className="contactus-content-text">"Why wait? Let’s talk-call us now and get the answers you need!"</p>
                <p>We’re here to assist you! Whether you have questions, need support, or <br />
                    just want to connect, reach out anytime.</p>
                {/* <div className="mt-4 d-flex justify-content-center gap-5">

                    <div className="d-flex gap-2 mt-1">
                        <FontAwesomeIcon icon={faPhoneVolume} className="contactus-icon" />
                        <p className="contactus-text">+91 99999 00000</p>
                    </div>

                    <span className="boder-right-contact"></span>

                    <div className="d-flex gap-2 mt-1">
                        <FontAwesomeIcon icon={faEnvelope} className="contactus-icon" />
                        <p className="contactus-text">Info@gmail.com</p>
                    </div>
                    <span className="boder-right-contact"></span>

                    <div className="d-flex gap-2">
                        <FontAwesomeIcon icon={faLocationDot} className="contactus-icon p-1" />
                        <p className="contactus-text mt-1">10 , your street , your area , Chennai, Tamil Nadu 600033</p>
                    </div>

                </div> */}

                <div className="row mb-4 contact-box mt-4">
                    <div className="col-md-4 contact-main-side">
                        <FontAwesomeIcon icon={faPhoneVolume} className="contact-icon" />
                        <h4 className="contact_number mt-4">+91 99999 00000</h4>
                    </div>
                    <div className="col-md-4 contact-main1-side">
                        <FontAwesomeIcon icon={faEnvelope} className="contact-icon" />
                        <h4 className="contact_number mt-4">Info@gmail.com</h4>
                    </div>
                    <div className="col-md-4 contact-main2-side">
                        <FontAwesomeIcon icon={faLocationDot} className="contact-icon" />
                        <h4 className="contact_number mt-4">10 , your street , your area , Chennai, Tamil Nadu 600033</h4>
                    </div>
                </div>
            </div>
        </>
    );
}

export default ContactUs;
