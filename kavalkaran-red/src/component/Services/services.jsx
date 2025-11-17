import React from "react";
import './index.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPeopleRoof, faFingerprint, faVideo } from '@fortawesome/free-solid-svg-icons';


function Services() {

    return (
        <>
            <div id="service">
                <div className="container about-us-header" id="contact">
                    <h4 className="card_second_head text-start"><span className="card_content_name">Service</span></h4>
                </div>
            </div>
            {/* <h4 className="card_second_head text-start"><span className="card_content_name">Services</span></h4> */}

            <div className="mt-4" id="services">


                <div className="row d-flex justify-content-center gap-3">

                    <div className="card col-md-3 service-cs-main p-5">

                        <FontAwesomeIcon icon={faPeopleRoof} className="service-card-icon" />

                        <h4 className="service-card-header mt-4">Smart Home Security</h4>
                        <p className="service-card-content mt-2">We will have human remotely monitoring incase of
                            any anamoly.
                        </p>
                    </div>

                    <div className="card col-md-3 service-cs-main p-5">

                        <FontAwesomeIcon icon={faFingerprint} className="service-card-icon" />

                        <h4 className="service-card-header mt-4">Finger Print Access</h4>
                        <p className="service-card-content mt-2">Mobile App for receiving alerts, Looking at thereports and Managing the devices.</p>
                    </div>

                    <div className="card col-md-3 service-cs-main p-5">

                        <FontAwesomeIcon icon={faVideo} className="service-card-icon" />

                        <h4 className="service-card-header mt-4">Commercial CCTV System</h4>
                        <p className="service-card-content mt-2">You buy our device which comes with a camera,
                            {/* configure with your network, It will start alerting */}
                            you.</p>
                    </div>



                </div>
            </div>
        </>

    );
}
export default Services;