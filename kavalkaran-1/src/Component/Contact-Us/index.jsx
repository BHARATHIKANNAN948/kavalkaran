import React from "react";
import Image1 from '../../Assets/Images/contact-bg.jpg';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeadset, faEnvelope,faLocationDot } from '@fortawesome/free-solid-svg-icons';
import './index.css';


function Contact_us() {

    return (
        <>
            <div className="mt-4" id="/contact">

                <h4 className="card_second_head text-start"><span className="card_content_name">Contact Us </span></h4>


                <div className="row d-flex justify-content-center gap-3 mt-4">

                    <div className="card col-md-3 p-5 contact-card-main">

                        <FontAwesomeIcon icon={faHeadset} bounce className="contact-icon-headset" />
                        <p className="contact-content-header-call">CALL US AT</p>
                        <p className="text-danger">+91  99999 00000</p>

                    </div>

                    <div className="card col-md-3 p-5 contact-card-main">

                        <FontAwesomeIcon icon={faEnvelope} beat className="contact-icon-headset" />
                        <p className="contact-content-header-call">MAIL US AT</p>
                        <p className="text-danger">Info@gmail.com</p>

                    </div>

                    <div className="card col-md-3 p-5 contact-card-main">

                        <FontAwesomeIcon icon={faLocationDot} flip className="contact-icon-headset" />
                        <p className="contact-content-header-call">LOCATION AT</p>
                        <p className="text-danger">10 , your street , your area , Chennai, Tamil Nadu 600033</p>

                    </div>

                </div>

            </div>
        </>
    )
}

export default Contact_us;