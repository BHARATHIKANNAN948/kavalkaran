import React from "react";
// import Image1 from '../../Assets/Images/contact-bg.jpg';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClockRotateLeft, faEnvelopeCircleCheck, faLocationDot } from '@fortawesome/free-solid-svg-icons';
import './index.css';


function Contact_us() {

  return (
    <>
      <div className="container mt-4"id="contact-us">
        <h4 className="card_second_head text-start mb-4"><span className="card_content_name">Contact Us </span></h4>
      </div>

      <div class="container contact-section mb-4">
        <div class="container">
          <div class="row text-center">

            <div class="col-md-4">
              <div class="d-flex justify-content-center align-items-center mb-2">
                <FontAwesomeIcon icon={faClockRotateLeft} className="contact-icon-png" />
                <div className="text-start">
                  <div class="description">Customer Service</div>
                  <div class="info">+123 456 78 90 01</div>
                </div>
              </div>
            </div>

            <div class="col-md-4">
              <div class="d-flex justify-content-center align-items-center mb-2">
                <FontAwesomeIcon icon={faEnvelopeCircleCheck} className="contact-icon-png" />
                <div className="text-start">
                  <div class="description">Information and Complaint</div>
                  <div class="info">example@example.com</div>
                </div>
              </div>
            </div>

            <div class="col-md-4">
              <div class="d-flex justify-content-center align-items-center mb-2">
                <FontAwesomeIcon icon={faLocationDot} className="contact-icon-png" />
                <div className="text-start">
                  <div class="description">Visit Us</div>
                  <div class="info">New Jersey, USA</div>
                </div>
              </div>
            </div>
          </div>
          <div class="divider mx-auto w-100"></div>
        </div>
      </div>
    </>
  )
}

export default Contact_us;